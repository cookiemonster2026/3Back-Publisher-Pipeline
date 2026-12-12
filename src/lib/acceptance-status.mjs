import { normalizeAcceptanceCondition } from "./acceptance-condition.mjs";

const labels = { passed: "Passed", failed: "Failed", unverified: "Needs a live look", judgment: "Human judgment needed" };
const symbols = { passed: "P", failed: "F", unverified: "R", judgment: "J" };
const reasons = { changed: "Surface changed.", "never-checked": "Never checked.", blocked: "Live check blocked.", "condition-changed": "Condition text changed.", "awaiting-human": "Awaiting Douglas's live review." };
const range = (first, last) => Array.from({ length: last - first + 1 }, (_, index) => String(first + index));
export const PROCESS_ITEMS = Object.freeze(["001", "002", "003", "004", "005", "006", "007", "602", "606"]);
export const RETIRED_ITEMS = Object.freeze(["304", "704", "705", "706", "707", "716", "828", "836", "837", "838", "839", "840"]);
export const LIVE_ITEMS = Object.freeze([...range(101, 109), ...range(201, 205), ...range(301, 303), ...range(305, 310), ...range(321, 324), ...range(401, 405), ...range(501, 508), "601", ...range(603, 605), ...range(607, 608), ...range(701, 703), ...range(708, 715), "717", ...range(801, 827), ...range(829, 835), ...range(841, 848), ...range(901, 905)]);
const processItems = new Set(PROCESS_ITEMS);
const liveItems = new Set(LIVE_ITEMS);
const retiredItems = new Set(RETIRED_ITEMS);
const incrementItems = new Set(Array.from({ length: 10 }, (_, index) => String(index + 1).padStart(3, "0")));
const humanItems = new Set(range(901, 905));
const isVerdict = (status) => status === "passed" || status === "failed";
const htmlEntities = { "&": "&" + "amp;", "<": "&" + "lt;", ">": "&" + "gt;", '"': "&" + "quot;", "'": "&#39;" };
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => htmlEntities[character]);
const plain = normalizeAcceptanceCondition;
const dateFormat = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/Chicago", timeZoneName: "short" });

export function acceptanceStatus(html, records) {
  const latest = new Map();
  const latestVerdicts = new Map();
  for (const record of records) {
    if (record.environment !== "production" || !["agent", "human"].includes(record.reviewerType)) throw new Error("Acceptance results require live production verification or a human decision about the live site");
    if (!/^\d{3}$/.test(record.item) || !Object.hasOwn(labels, record.status) || !Number.isFinite(Date.parse(record.checkedAt)) || Date.parse(record.checkedAt) > Date.now()) throw new Error("Invalid acceptance status record");
    if (!record.evidence?.trim() || !record.reviewer?.trim()) throw new Error(`Acceptance item ${record.item} needs evidence and a reviewer`);
    const url = new URL(record.url);
    if (url.protocol !== "https:" || url.hostname !== "3back.com" || url.username || url.password) throw new Error(`Acceptance item ${record.item} needs a live 3back.com URL`);
    if (!record.condition?.trim()) throw new Error(`Acceptance item ${record.item} needs its verified condition`);
    if (record.reason !== undefined && !Object.hasOwn(reasons, record.reason)) throw new Error(`Invalid acceptance reason for ${record.item}`);
    if (record.releaseSha !== undefined && (typeof record.releaseSha !== "string" || !/^[0-9a-f]{7,40}$/i.test(record.releaseSha))) throw new Error(`Invalid release SHA for ${record.item}`);
    const previous = latest.get(record.item);
    if (!previous || Date.parse(record.checkedAt) >= Date.parse(previous.checkedAt)) latest.set(record.item, record);
    if ((liveItems.has(record.item) || retiredItems.has(record.item)) && isVerdict(record.status) && (!humanItems.has(record.item) || record.reviewerType === "human")) {
      const previousVerdict = latestVerdicts.get(record.item);
      if (!previousVerdict || Date.parse(record.checkedAt) >= Date.parse(previousVerdict.checkedAt)) latestVerdicts.set(record.item, record);
    }
  }

  const counts = { passed: 0, failed: 0, unverified: 0, judgment: 0, total: 0 };
  let processCount = 0;
  let retiredCount = 0;
  const seen = new Set();
  let lastCheckedAt = null;
  const annotated = html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/g, (table) => {
    if (!/<th>Item<\/th>/.test(table)) return table;
    return table.replace("<th>Item</th>", '<th scope="col" class="acceptance-status-heading">Current Status</th><th>Item</th>')
      .replace("<th>Class</th>", "")
      .replace(/<tr>\s*<td>(\d{3})<\/td>([\s\S]*?)<\/tr>/g, (_row, item, rest) => {
        if (seen.has(item)) throw new Error(`Duplicate acceptance item ${item}`);
        seen.add(item);
        if (!processItems.has(item) && !liveItems.has(item) && !retiredItems.has(item)) throw new Error(`Unclassified acceptance item ${item}`);
        const cells = [...rest.matchAll(/<td>([\s\S]*?)<\/td>/g)].map((match) => plain(match[1]));
        const visibleRest = rest.replace(/^\s*<td>[\s\S]*?<\/td>/, "");
        // Only explicitly retired rows leave the current denominator. Archived
        // checklists with their original class retain their historical verdicts.
        if (retiredItems.has(item) && cells[0] === "Retired") {
          retiredCount++;
          return ""; // Omit retired rows from current output, not source or historical evidence.
        }
        if (processItems.has(item)) {
          processCount++;
          return `<tr><td class="acceptance-current-status" aria-label="Process item: reported in the task report" title="Process item: reported in the task report"></td><td>${item}</td>${visibleRest}</tr>`;
        }
        const record = latest.get(item);
        const conditionMatches = normalizeAcceptanceCondition(record?.condition) === normalizeAcceptanceCondition(cells[2]);
        const humanApproved = !isVerdict(record?.status) || cells[1] !== "Human" || record?.reviewerType === "human";
        const status = conditionMatches && humanApproved ? record.status : "unverified";
        counts[status]++;
        counts.total++;
        const lastVerdict = latestVerdicts.get(item);
        if (lastVerdict && (!lastCheckedAt || Date.parse(lastVerdict.checkedAt) > Date.parse(lastCheckedAt))) lastCheckedAt = lastVerdict.checkedAt;
        let note = `Never checked.${cells[1] === "Human" ? " Awaiting Douglas's live review." : ""}`;
        if (record) note = !conditionMatches ? "Condition text changed. Recheck required." : !humanApproved ? "Awaiting Douglas's live review." : `${record.reason ? `${reasons[record.reason]} ` : ""}${status === "judgment" ? "Human decision needed: " : ""}${record.evidence}`;
        const detail = `${labels[status]}. ${note}${record ? ` ${isVerdict(status) ? "Checked" : "Recorded"} ${dateFormat.format(new Date(record.checkedAt))} by ${record.reviewer} on ${record.url}.${record.releaseSha ? ` Release SHA: ${record.releaseSha}.` : ""}` : ""}`;
        return `<tr id="${item}" data-acceptance-row="${status}"><td class="acceptance-current-status" data-acceptance-status="${status}" title="${escapeHtml(detail)}"><span class="acceptance-status acceptance-status--${status}" role="img" aria-label="${escapeHtml(detail)}" title="${escapeHtml(detail)}">${symbols[status]}</span></td><td>${item}</td>${visibleRest}</tr>`;
      });
  });
  for (const [item, record] of latest) {
    // Numbered increment verdicts belong to their suite, not the standing board.
    const suiteIncrement = record.suiteId && /^0(?!00)\d{2}$/.test(item);
    if (!seen.has(item) && !incrementItems.has(item) && !suiteIncrement) throw new Error(`Unknown acceptance item ${item}`);
  }
  if (!seen.size) throw new Error("No acceptance checklist items found");
  return { html: annotated, counts, applicable: counts.total, processCount, retiredCount, lastCheckedAt };
}
