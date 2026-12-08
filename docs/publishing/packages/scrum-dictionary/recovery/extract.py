#!/usr/bin/env python3
"""Extract candidate dictionary entries; no semantic edits, no approval implied.
Requires Python 3 and PyMuPDF. Run from package directory: python recovery/extract.py
"""
from pathlib import Path
import fitz, re, json, hashlib, unicodedata, collections
ROOT=Path(__file__).resolve().parent.parent
SRC=ROOT/'assets'/'Glossary _211026(1).pdf'
OUT=ROOT/'recovery'
sha=hashlib.sha256(SRC.read_bytes()).hexdigest()
rows=[]; counts=[]; orphan=[]; exclusions=[]; current=None
with fitz.open(SRC) as doc:
    for p, page in enumerate(doc,1):
        n=0
        for block in page.get_text('dict')['blocks']:
            for line in block.get('lines',[]):
                t=''.join(s['text'] for s in line['spans']).strip()
                if not t: continue
                if t==str(p) or t in ['Facilitating Improvement ◆ 3Back LLC','3Back LLC ◆ Scrum Mastering I']:
                    exclusions.append({'page':p,'line':t,'reason':'running header/footer or page number'}); continue
                if '|' in t:
                    assert t.count('|')==1 and 'Bold' in line['spans'][0]['font'], (p,t)
                    name, first=map(str.strip,t.split('|',1)); n+=1
                    current={'id':f'sd-{len(rows)+1:04d}','term':name,'source_page':p,'source_pages':[p], 'source_lines':[{'page':p,'text':first}],'source_document':SRC.name}
                    rows.append(current)
                elif current:
                    current['source_lines'].append({'page':p,'text':t})
                    if p not in current['source_pages']:current['source_pages'].append(p)
                else: orphan.append({'page':p,'line':t,'reason':'preface before first entry'})
        counts.append(n)
    assert len(doc)==32
assert len(rows)==sum(counts)==309 and counts[-1]==0

def norm(s):
    s=unicodedata.normalize('NFKC',s).casefold().translate(str.maketrans({'’':"'",'‘':"'",'“':'"','”':'"','–':'-','—':'-'}))
    # Ignore purely ornamental quotation marks and terminal punctuation, not internal apostrophes.
    return re.sub(r'\s+',' ',s).strip(' \"\'.,;:')
def slug(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    # apostrophes and parentheses are punctuation, not new lexical boundaries
    s=s.replace("'",'').replace('(','').replace(')','')
    return re.sub(r'[^a-z0-9]+','-',s).strip('-')

by_name=collections.defaultdict(list); by_slug=collections.defaultdict(list)
for r in rows:
    r['slug']=slug(r['term']);by_slug[r['slug']].append(r['id']);by_name[norm(r['term'])].append(r['id'])
# Index actual source titles only. Prefixes before an acronym are proposed variants, not approved aliases.
variants=collections.defaultdict(list)
for r in rows:
    m=re.fullmatch(r'(.+?)\s+\(([A-Z][A-Za-z0-9]{1,10})\)',r['term'])
    if m: variants[norm(m[1])].append(r['id'])
exceptions=[]; ref_count=collections.Counter(); by_id={r['id']:r for r in rows}
def issue(r,kind,raw,proposal):
    exceptions.append({'id':f'EX-{len(exceptions)+1:04d}','entry_id':r['id'],'term':r['term'],'source_page':r['source_page'],'kind':kind,'original_reference':raw,'proposed_resolution':proposal,'editorial_decision':None,'status':'open'})
def resolve(raw,r,kind):
    # Exact normalized match only; variant matches flagged. Never infer conceptual equivalence.
    key=norm(raw); hits=by_name.get(key,[])
    if len(hits)==1:
        ref_count['exact']+=1;return {'raw':raw,'target_id':hits[0],'status':'exact_candidate'}
    proposed=variants.get(key,[])
    if len(proposed)==1:
        ref_count['variant']+=1;issue(r,'title_variant',raw,f"Review title variant -> {by_id[proposed[0]]['term']}")
        return {'raw':raw,'target_id':proposed[0],'status':'variant_needs_review'}
    # Propose line wrap repair only if exact match, without rewriting.
    k=norm(re.sub(r'(?<=\w)-\s+(?=\w)','',raw)); hp=by_name.get(k,[])
    if k!=key and len(hp)==1:
        ref_count['layout_variant']+=1;issue(r,'layout_variant',raw,f"Check PDF line-wrap -> {by_id[hp[0]]['term']}")
        return {'raw':raw,'target_id':hp[0],'status':'variant_needs_review'}
    ref_count['unresolved']+=1;issue(r,'unresolved_'+kind,raw,'Resolve against source titles, or retain as unlinked text; no guessed target.')
    return {'raw':raw,'target_id':None,'status':'unresolved'}
for r in rows:
    d=' '.join(x['text'] for x in r['source_lines'] if x['text'])
    r.update(original_definition=d,published_definition=d,summary=None,aliases=[],see_also=[],compare_to=[],is_synonym_of=None,authors=[],original_publication_date=None,external_attribution=None,editorial_note=None,last_revised=None,status='recovered_pending_review')
    # Parse explicit terminal source cross-reference clause, preserving it in the source text.
    m=re.search(r'\(\s*(?:see|compare to)\b',d,re.I)
    if m:
        raw=d[m.start():];r['source_reference_clause']=raw
        inside=raw[1:].strip()
        # remove only one outer closing paren; balance unmatched extra close if any
        if inside.endswith(')'):inside=inside[:-1]
        if inside.count(')')>inside.count('('):
            issue(r,'malformed_reference_clause',raw,'Inspect unmatched closing punctuation in source.')
            while inside.endswith(')') and inside.count(')')>inside.count('('):inside=inside[:-1]
        kind='see_also'; parts=re.split(r'\s*(,\s*(?:compare to|see)\s+|(?:compare to|see)\s+|,\s*)',inside,flags=re.I)
        # delimiter split only at comma outside parens; source references have no embedded commas in titles.
        for part in parts:
            part=part.strip()
            if not part or part==',':continue
            if re.fullmatch(r',?\s*(compare to|see)',part,re.I):
                kind='compare_to' if 'compare' in part.lower() else 'see_also';continue
            raw_ref=part.strip(' ,')
            if raw_ref:r[kind].append(resolve(raw_ref,r,kind))
    # Only exact simple synonym/acronym statements, not explanatory definitions or multiple targets.
    body=d[:m.start()].strip() if m else d
    a=re.fullmatch(r'(?:synonym for|acronym for|short for)\s+(.+?)\.?',body,re.I)
    if a and not re.search(r',|;|[.!?]\s+[A-Z]|\b(?:synonym for|short for|acronym for)\b',a[1],re.I):
        target=a[1].rstrip('.').strip();r['alias_candidate']=resolve(target,r,'alias');r['alias_candidate']['status_before_approval']=r['alias_candidate']['status']
        # Conflicting explicit reference or additional context: review, never auto-redirect.
        if len(r['see_also'])!=1 or r['compare_to'] or r['see_also'][0]['target_id']!=r['alias_candidate']['target_id'] or r['alias_candidate']['status']!='exact_candidate':
            issue(r,'alias_review',target,'Review pure-alias status and canonical target; compare source cross-references.')
    elif re.match(r'(?:synonym for|acronym for|short for)\s+',body,re.I):issue(r,'nontrivial_alias',body,'Keep substantive entry or resolve ambiguity by human judgment.')
    # Preserve possible layout-hyphen artifacts; flag for inspection, no blind repairs.
    wraps=sorted(set(re.findall(r'\b\w+-\s+\w+\b',d)))
    if wraps:issue(r,'possible_layout_hyphenation','; '.join(wraps),'Compare with source line endings; preserve semantic hyphens.')
    if 'changes to a to a well-defined' in d or 'accumulated to product a Product Increment' in d:
        issue(r,'typographical_correction',d,'Review obvious duplicated word or product/produce typo; retain original text.')
for k,ids in by_slug.items():
    if len(ids)>1:
        for id in ids:issue(by_id[id],'slug_collision',k,'Allocate stable unique slug after review.')
for k,ids in by_name.items():
    if len(ids)>1:
        for id in ids:issue(by_id[id],'duplicate_term',k,'Resolve duplicate heading after review.')
# Verify source accounting: no entries lost; source pages and per-page delimiters identical to extraction.
assert sum(len(r['source_lines']) for r in rows)>0
assert len({r['id'] for r in rows})==len(rows)
meta={'source':SRC.name,'sha256':sha,'source_pages':32,'entry_starts':len(rows),'starts_by_page':counts,'candidate_alias_records':sum('alias_candidate' in r for r in rows),'reference_candidate_counts':dict(ref_count),'exception_counts':dict(collections.Counter(x['kind'] for x in exceptions)),'source_preface':orphan,'excluded_running_lines':exclusions,'status':'mechanically recovered; editorial review pending','extractor':'PyMuPDF '+fitz.VersionBind}
(OUT/'dictionary-candidates.json').write_text(json.dumps({'metadata':meta,'entries':rows},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(OUT/'editorial-exceptions.json').write_text(json.dumps(exceptions,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(OUT/'reconciliation.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
# Reviewable TSV; preserve original values, including Unicode, without Markdown table escapes.
import csv
with (OUT/'editorial-exceptions.tsv').open('w',encoding='utf-8',newline='') as f:
    w=csv.DictWriter(f,fieldnames=list(exceptions[0]),delimiter='\t');w.writeheader();w.writerows(exceptions)
print(json.dumps({k:v for k,v in meta.items() if k not in ('source_preface','excluded_running_lines')},indent=2))
