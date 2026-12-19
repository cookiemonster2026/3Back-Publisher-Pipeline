import { acceptanceSnapshots } from "../data/acceptance-snapshots.js";
import { createScrumDictionarySeoEntries } from "../data/scrum-dictionary.mjs";
import { publishedTalesStrips } from "../data/tales-of-the-grip.mjs";
// @ts-check

/** @typedef {import("./types").SeoMetadata} SeoMetadata */

export const SITE_ORIGIN = "https://3back.com";
export const PRODUCTION_SEO_ENVIRONMENT = "production";

const operationalGripPath = "/operational-grip";
const operationalGripUrl = `${SITE_ORIGIN}${operationalGripPath}`;
const organizationId = `${SITE_ORIGIN}/#organization`;
const douglasShimpPath = "/team/doug-shimp";
const douglasShimpUrl = `${SITE_ORIGIN}${douglasShimpPath}`;
const douglasShimpPersonId = `${douglasShimpUrl}#person`;
const douglasShimpLinkedInUrl = "https://www.linkedin.com/in/douglas-shimp/";
const douglasShimpSubstackUrl = "https://douglasshimp.substack.com/";
const douglasShimpAuthor = { "@type": "Person", "@id": douglasShimpPersonId, name: "Douglas Shimp", url: douglasShimpUrl };
const organizationSameAs = [
	"https://www.linkedin.com/company/3back-llc/",
	"https://www.facebook.com/3back",
	"https://x.com/3backhq",
	"https://www.youtube.com/user/scrumtv",
	"https://apps.dfi.wi.gov/apps/CorpSearch/Details.aspx?entityID=T051200&hash=587244409",
];
const websiteId = `${SITE_ORIGIN}/#website`;
const homepagePageId = `${SITE_ORIGIN}/#webpage`;
const operationalGripPageId = `${operationalGripUrl}#webpage`;
const operationalGripTermId = `${operationalGripUrl}#term`;
const operationalGripImagePath = "/social/operational-grip-wheelbarrow-mess.jpg";
const operationalGripImageAlt = "A worker pushing a wheelbarrow carrying a large tangled mass of rope while becoming entangled in it.";
const operationalGripDescription = "Understand Operational Grip: the ability to make bounded changes, observe their effects, and adapt without losing control.";
const aboutUsPath = "/about-us";
const aboutUsUrl = `${SITE_ORIGIN}${aboutUsPath}`;
const aboutUsImageId = `${aboutUsUrl}#origin-image`;
const aboutUsImagePath = "/social/about-3back.png";
const aboutUsImageAlt = "Editorial illustration of a painter stepping back from a house to inspect several paint inconsistencies from a wider perspective.";
const aboutUsDescription = "Meet the people behind 3Back and learn how experience across science, mathematics, engineering, the trades, and complex systems shaped Operational Grip.";
export const OPERATIONAL_GRIP_DEFINITION = "Operational Grip is the ability to apply intentional, local change with predictable effect without requiring global reasoning.";
export const OPERATIONAL_GRIP_ATTRIBUTION = "Operational Grip is 3Back’s proprietary operating lens for diagnosing execution and guiding bounded change.";
export const HOMEPAGE_OPERATIONAL_GRIP_EXPLANATION = "A team has Operational Grip when it can act within a useful boundary, see what changed, and correct course before local failure becomes systemic failure.";

export const STAFF_DOCS = [
  { slug: "homepage-testing-walkthrough", label: "Homepage testing walkthrough", source: "docs/publishing/packages/homepage-team-ai/release-testing-guide.md", path: "/docs/homepage-testing-walkthrough" },
  { slug: "publish-events-procedure", label: "Publish Events procedure", source: "docs/publishing/packages/publish-events/publication-procedure.md", path: "/docs/publish-events-procedure" },
  { slug: "accept-closeout-note", label: "Accept closeout note", source: "docs/publishing/packages/accept-closeout-hardening/closeout-note.md", path: "/docs/accept-closeout-note" },
  { slug: "approved-access-list", label: "Users of Docs", source: null, path: "/docs/approved-access-list" },
  { slug: "page-metadata", label: "Registry Metadata", source: null, path: "/docs/page-metadata" },
  { slug: "reviewer-agents", label: "Reviewer Agents", source: "Reviewer Agents.md", path: "/docs/reviewer-agents" },
	{
		"slug": "",
		"label": "Docs",
		"source": null,
		"path": "/docs"
	},
	{
		"slug": "site-intent-map",
		"label": "Site Intent Map",
		"source": "docs/publishing/Site-Intent-Map-v1.13.md",
		"path": "/docs/site-intent-map"
	},
	{
		"slug": "technical-manifest",
		"label": "Technical Manifest",
		"source": "docs/publishing/technical-manifest.md",
		"path": "/docs/technical-manifest"
	},
	{
		"slug": "redirect-map",
		"label": "Redirect Map",
		"source": null,
		"path": "/docs/redirect-map"
	},
	{
		"slug": "agents",
		"label": "Builder Agents",
		"source": "AGENTS.md",
		"path": "/docs/agents"
	},
	{
		"slug": "publisher-role",
		"label": "Publisher Role",
		"source": "docs/publishing/3Back-Publisher-Role-v0.3.md",
		"path": "/docs/publisher-role"
	},
	{
		"slug": "contact-form",
		"label": "Contact Form",
		"source": "docs/publishing/contact-form.md",
		"path": "/docs/contact-form"
	},
	{
		"slug": "brand",
		"label": "Brand brief",
		"source": "docs/brand/source/3Back-Minimum-Viable-Brand-and-Design-Brief-v0.1.md",
		"path": "/docs/brand"
	},
	{
		"slug": "visual-direction",
		"label": "Visual Direction",
		"source": null,
		"path": "/docs/visual-direction"
	},
	{
		"slug": "appendix-a",
		"label": "APP. A: SA Exception",
		"source": "docs/brand/source/3Back-Brand-Brief-Appendix-SA-Course-Ecosystem-v0.1.md",
		"path": "/docs/appendix-a"
	},
	{
		"slug": "acceptance-testing",
		"label": "Acceptance Testing",
		"source": "docs/website-acceptance-checklist.md",
		"path": "/docs/acceptance-testing"
	},
	{
		"slug": "acceptance-results", "label": "Acceptance Results", "path": "/docs/acceptance-results"
	},
	...acceptanceSnapshots.flatMap(snapshot => [
		{ slug: `acceptance-results/${snapshot.id}`, label: "Website Acceptance Increment", source: `src/data/acceptance-snapshots/${snapshot.id}.md`, path: snapshot.path.replace(/\/$/, "") },
		...(snapshot.brief ? [{ slug: `acceptance-results/${snapshot.id}/brief`, label: snapshot.brief.heading, title: "Working brief | 3Back", source: `src/data/acceptance-snapshots/${snapshot.id}.md`, path: snapshot.brief.path.replace(/\/$/, "") }] : []),
	]),
	{
		"slug": "backlog",
		"label": "Backlog",
		"source": "docs/publishing/Site-Backlog.md",
		"path": "/docs/backlog"
	},
	{
		"slug": "lms",
		"label": "LMS",
		"source": null,
		"path": "/docs/lms"
	},
	{
		"slug": "client-errors",
		"label": "JavaScript Errors",
		"source": null,
		"path": "/docs/client-errors"
	}
];

/** @type {Readonly<Record<string, SeoMetadata>>} */
export const pageSeo = Object.freeze({
	...Object.fromEntries(STAFF_DOCS.map(({path,label,title}) => [path, {status: "complete", path, title: title ?? `${label} | 3Back`, description: `${label}. Staff reading copy for 3Back.`, indexability: "noindex, nofollow", social: {title: title ?? `${label} | 3Back`, description: `${label}. Staff reading copy for 3Back.`, type: "website"}}])),
	...createScrumDictionarySeoEntries(SITE_ORIGIN),
	"/papers/how-3back-approaches-learning": {
	  "status": "complete",
	  "path": "/papers/how-3back-approaches-learning",
	  "title": "How 3Back Approaches Learning | 3Back",
	  "description": "How 3Back connects learning objectives, structured inquiry, domain work, and evidence so understanding can develop into professional capability.",
	  "indexability": "index, follow",
	  "productionRobots": "index, follow, max-image-preview:large, max-snippet:-1",
	  "social": {
	    "title": "How 3Back Approaches Learning",
	    "description": "How 3Back connects learning objectives, structured inquiry, domain work, and evidence so understanding can develop into professional capability.",
	    "type": "article",
	    "image": {
	      "src": "/social/how-3back-approaches-learning.png",
	      "alt": "How 3Back Approaches Learning beside a five-step learning cycle from objective through calibration, with application in a domain of work at the center.",
	      "width": 1200,
	      "height": 630,
	      "type": "image/png"
	    }
	  },
	  "structuredData": {
	    "@context": "https://schema.org",
	    "@graph": [
	      {
	        "@type": "WebPage",
	        "@id": "https://3back.com/papers/how-3back-approaches-learning#webpage",
	        "url": "https://3back.com/papers/how-3back-approaches-learning",
	        "name": "How 3Back Approaches Learning",
	        "description": "How 3Back connects learning objectives, structured inquiry, domain work, and evidence so understanding can develop into professional capability.",
	        "inLanguage": "en-US",
	        "isPartOf": {
	          "@id": "https://3back.com/#website"
	        },
	        "publisher": {
	          "@id": "https://3back.com/#organization"
	        },
	        "primaryImageOfPage": {
	          "@id": "https://3back.com/papers/how-3back-approaches-learning#primaryimage"
	        },
	        "mainEntity": {
	          "@id": "https://3back.com/papers/how-3back-approaches-learning#article"
	        }
	      },
	      {
	        "@type": "Article",
	        "@id": "https://3back.com/papers/how-3back-approaches-learning#article",
	        "url": "https://3back.com/papers/how-3back-approaches-learning",
	        "headline": "How 3Back Approaches Learning",
	        "description": "How 3Back connects learning objectives, structured inquiry, domain work, and evidence so understanding can develop into professional capability.",
	        "inLanguage": "en-US",
	        "author": {
	          "@id": "https://3back.com/#organization"
	        },
	        "publisher": {
	          "@id": "https://3back.com/#organization"
	        },
	        "isPartOf": {
	          "@id": "https://3back.com/#website"
	        },
	        "mainEntityOfPage": {
	          "@id": "https://3back.com/papers/how-3back-approaches-learning#webpage"
	        },
	        "image": {
	          "@id": "https://3back.com/papers/how-3back-approaches-learning#primaryimage"
	        }
	      },
	      {
	        "@type": "ImageObject",
	        "@id": "https://3back.com/papers/how-3back-approaches-learning#primaryimage",
	        "url": "https://3back.com/social/how-3back-approaches-learning.png",
	        "contentUrl": "https://3back.com/social/how-3back-approaches-learning.png",
	        "caption": "How 3Back Approaches Learning beside a five-step learning cycle from objective through calibration, with application in a domain of work at the center.",
	        "width": 1200,
	        "height": 630,
	        "encodingFormat": "image/png",
	        "inLanguage": "en-US"
	      }
	    ]
	  }
	},
	"/training/scrum-mastering-2": {
		"status": "complete",
		"path": "/training/scrum-mastering-2",
		"title": "Scrum Mastering II Course | RSM2 Credential | 3Back",
		"description": "Study Scrum Mastering II at your own pace. Demonstrate the learning objectives and earn the RSM2 credential recognized by the Scrum Guide Organization.",
		"indexability": "index, follow",
		"productionRobots": "index, follow, max-image-preview:large, max-snippet:-1",
		"social": {
			"title": "Scrum Mastering II: Earn the RSM2 Credential",
			"description": "Build a Great Team. Study at your own pace, demonstrate the SM2 learning objectives, and earn recognition on ScrumGuide.org.",
			"type": "website",
			"image": {
				"src": "/social/scrum-mastering-2.png",
				"alt": "Scrum Mastering II course cover and Recognized Scrum Master 2 credential badge on a 3Back-branded background.",
				"width": 1200,
				"height": 630,
				"type": "image/png"
			}
		},
		"structuredData": {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "Organization",
					"@id": organizationId,
					sameAs: organizationSameAs,
					legalName: "3Back, LLC",
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC"],
					"name": "3Back",
					"url": "https://3back.com/"
				},
				{
					"@type": "WebSite",
					"@id": websiteId,
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC", "3back.com"],
					"name": "3Back",
					"url": "https://3back.com/",
					"publisher": {
						"@id": organizationId
					}
				},
				{
					"@type": "WebPage",
					"@id": "https://3back.com/training/scrum-mastering-2/#webpage",
					"name": "Scrum Mastering II: Building Great Teams",
					"url": "https://3back.com/training/scrum-mastering-2/",
					"description": "Study Scrum Mastering II at your own pace. Demonstrate the learning objectives and earn the RSM2 credential recognized by the Scrum Guide Organization.",
					"isPartOf": {
						"@id": websiteId
					},
					"publisher": {
						"@id": organizationId
					},
					"mainEntity": {
						"@id": "https://3back.com/training/scrum-mastering-2/#course"
					},
					"breadcrumb": {
						"@id": "https://3back.com/training/scrum-mastering-2/#breadcrumb"
					},
					"image": "https://3back.com/social/scrum-mastering-2.png"
				},
				{
					"@type": "BreadcrumbList",
					"@id": "https://3back.com/training/scrum-mastering-2/#breadcrumb",
					"itemListElement": [
						{
							"@type": "ListItem",
							"position": 1,
							"name": "3Back",
							"item": "https://3back.com/"
						},
						{
							"@type": "ListItem",
							"position": 2,
							"name": "Training",
							"item": "https://3back.com/training"
						},
						{
							"@type": "ListItem",
							"position": 3,
							"name": "Scrum Mastering II",
							"item": "https://3back.com/training/scrum-mastering-2/"
						}
					]
				},
				{
					"@type": "Course",
					"@id": "https://3back.com/training/scrum-mastering-2/#course",
					"name": "Scrum Mastering II: Building Great Teams",
					"courseCode": "RSM2",
					"description": "Study Scrum Mastering II at your own pace. Demonstrate the learning objectives and earn the RSM2 credential recognized by the Scrum Guide Organization.",
					"url": "https://3back.com/training/scrum-mastering-2/",
					"provider": {
						"@id": organizationId
					},
					"inLanguage": "en-US",
					"interactivityType": "mixed",
					"isAccessibleForFree": false,
					"assesses": "Demonstrated understanding of the official Scrum Mastering II learning objectives.",
					"educationalCredentialAwarded": {
						"@id": "https://3back.com/training/scrum-mastering-2/#credential"
					},
					"isBasedOn": {
						"@id": "https://3back.com/training/scrum-mastering-2/#book"
					},
					"hasCourseInstance": {
						"@id": "https://3back.com/training/scrum-mastering-2/#instance"
					},
					"syllabusSections": [
						{
							"@type": "Syllabus",
							"name": "Scrum Refresher",
							"position": 1
						},
						{
							"@type": "Syllabus",
							"name": "History, Values, and Principles",
							"position": 2
						},
						{
							"@type": "Syllabus",
							"name": "Great Scrum Teams",
							"position": 3
						},
						{
							"@type": "Syllabus",
							"name": "Basic Facilitation Techniques",
							"position": 4
						},
						{
							"@type": "Syllabus",
							"name": "Coaching Techniques",
							"position": 5
						},
						{
							"@type": "Syllabus",
							"name": "Facilitating Formal Meetings",
							"position": 6
						},
						{
							"@type": "Syllabus",
							"name": "Vision and Product Backlog",
							"position": 7
						},
						{
							"@type": "Syllabus",
							"name": "Refining the Product Backlog",
							"position": 8
						},
						{
							"@type": "Syllabus",
							"name": "Definition of Done",
							"position": 9
						},
						{
							"@type": "Syllabus",
							"name": "Team Impediments",
							"position": 10
						},
						{
							"@type": "Syllabus",
							"name": "Organizational Impediments",
							"position": 11
						},
						{
							"@type": "Syllabus",
							"name": "Scaling",
							"position": 12
						}
					],
					"image": "https://3back.com/social/scrum-mastering-2.png"
				},
				{
					"@type": "CourseInstance",
					"@id": "https://3back.com/training/scrum-mastering-2/#instance",
					"name": "Scrum Mastering II self-paced course",
					"courseMode": "online",
					"inLanguage": "en-US"
				},
				{
					"@type": "EducationalOccupationalCredential",
					"@id": "https://3back.com/training/scrum-mastering-2/#credential",
					"name": "Recognized Scrum Master 2 (RSM2)",
					"description": "Recognizes demonstrated understanding of the Scrum Mastering II learning objectives.",
					"competencyRequired": "Recognizes demonstrated understanding of the Scrum Mastering II learning objectives.",
					"credentialCategory": "Recognition credential",
					"recognizedBy": {
						"@type": "Organization",
						"name": "Scrum Guide Organization",
						"url": "https://scrumguide.org/"
					}
				},
				{
					"@type": "Book",
					"@id": "https://3back.com/training/scrum-mastering-2/#book",
					"name": "Scrum Mastering II: Building Great Teams",
					"author": [
						{
							"@type": "Person",
							"name": "Dan Rawsthorne"
						},
						{
							"@type": "Person",
							"name": "Doug Shimp"
						}
					]
				}
			]
		}
	},
	"/training/scrum-mastering-3": {
		"status": "complete",
		"path": "/training/scrum-mastering-3",
		"title": "Scrum Mastering III Course | RSM3 Credential | 3Back",
		"description": "Study Scrum Mastering III at your own pace. Demonstrate the learning objectives and earn the RSM3 credential recognized by the Scrum Guide Organization.",
		"indexability": "index, follow",
		"productionRobots": "index, follow, max-image-preview:large, max-snippet:-1",
		"social": {
			"title": "Scrum Mastering III: Earn the RSM3 Credential",
			"description": "Organizational Improvement. Study at your own pace, demonstrate the SM3 learning objectives, and earn recognition on ScrumGuide.org.",
			"type": "website",
			"image": {
				"src": "/social/scrum-mastering-3.png",
				"alt": "Scrum Mastering III course cover and Recognized Scrum Master 3 credential badge on a 3Back-branded background.",
				"width": 1200,
				"height": 630,
				"type": "image/png"
			}
		},
		"structuredData": {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "Organization",
					"@id": organizationId,
					sameAs: organizationSameAs,
					legalName: "3Back, LLC",
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC"],
					"name": "3Back",
					"url": "https://3back.com/"
				},
				{
					"@type": "WebSite",
					"@id": websiteId,
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC", "3back.com"],
					"name": "3Back",
					"url": "https://3back.com/",
					"publisher": {
						"@id": organizationId
					}
				},
				{
					"@type": "WebPage",
					"@id": "https://3back.com/training/scrum-mastering-3/#webpage",
					"name": "Scrum Mastering III: Organizational Improvement",
					"url": "https://3back.com/training/scrum-mastering-3/",
					"description": "Study Scrum Mastering III at your own pace. Demonstrate the learning objectives and earn the RSM3 credential recognized by the Scrum Guide Organization.",
					"isPartOf": {
						"@id": websiteId
					},
					"publisher": {
						"@id": organizationId
					},
					"mainEntity": {
						"@id": "https://3back.com/training/scrum-mastering-3/#course"
					},
					"breadcrumb": {
						"@id": "https://3back.com/training/scrum-mastering-3/#breadcrumb"
					},
					"image": "https://3back.com/social/scrum-mastering-3.png"
				},
				{
					"@type": "BreadcrumbList",
					"@id": "https://3back.com/training/scrum-mastering-3/#breadcrumb",
					"itemListElement": [
						{
							"@type": "ListItem",
							"position": 1,
							"name": "3Back",
							"item": "https://3back.com/"
						},
						{
							"@type": "ListItem",
							"position": 2,
							"name": "Training",
							"item": "https://3back.com/training"
						},
						{
							"@type": "ListItem",
							"position": 3,
							"name": "Scrum Mastering III",
							"item": "https://3back.com/training/scrum-mastering-3/"
						}
					]
				},
				{
					"@type": "Course",
					"@id": "https://3back.com/training/scrum-mastering-3/#course",
					"name": "Scrum Mastering III: Organizational Improvement",
					"courseCode": "RSM3",
					"description": "Study Scrum Mastering III at your own pace. Demonstrate the learning objectives and earn the RSM3 credential recognized by the Scrum Guide Organization.",
					"url": "https://3back.com/training/scrum-mastering-3/",
					"provider": {
						"@id": organizationId
					},
					"inLanguage": "en-US",
					"interactivityType": "mixed",
					"isAccessibleForFree": false,
					"assesses": "Demonstrated understanding of the official Scrum Mastering III learning objectives.",
					"educationalCredentialAwarded": {
						"@id": "https://3back.com/training/scrum-mastering-3/#credential"
					},
					"isBasedOn": {
						"@id": "https://3back.com/training/scrum-mastering-3/#book"
					},
					"hasCourseInstance": {
						"@id": "https://3back.com/training/scrum-mastering-3/#instance"
					},
					"syllabusSections": [
						{
							"@type": "Syllabus",
							"name": "It's the People, Stupid!",
							"position": 1
						},
						{
							"@type": "Syllabus",
							"name": "Cynefin and Scrum",
							"position": 2
						},
						{
							"@type": "Syllabus",
							"name": "Lean, Agile, and Scrum",
							"position": 3
						},
						{
							"@type": "Syllabus",
							"name": "Facilitating Decision-Making",
							"position": 4
						},
						{
							"@type": "Syllabus",
							"name": "Coaching",
							"position": 5
						},
						{
							"@type": "Syllabus",
							"name": "Team Effectiveness",
							"position": 6
						},
						{
							"@type": "Syllabus",
							"name": "Technical Skills and Capabilities",
							"position": 7
						},
						{
							"@type": "Syllabus",
							"name": "From Idea to Strategy to Product",
							"position": 8
						},
						{
							"@type": "Syllabus",
							"name": "Starting a New Scrum Team",
							"position": 9
						},
						{
							"@type": "Syllabus",
							"name": "Adopting Scrum",
							"position": 10
						},
						{
							"@type": "Syllabus",
							"name": "Scaling (Part 1)",
							"position": 11
						},
						{
							"@type": "Syllabus",
							"name": "Scaling (Part 2)",
							"position": 12
						},
						{
							"@type": "Syllabus",
							"name": "Leadership",
							"position": 13
						}
					],
					"image": "https://3back.com/social/scrum-mastering-3.png"
				},
				{
					"@type": "CourseInstance",
					"@id": "https://3back.com/training/scrum-mastering-3/#instance",
					"name": "Scrum Mastering III self-paced course",
					"courseMode": "online",
					"inLanguage": "en-US"
				},
				{
					"@type": "EducationalOccupationalCredential",
					"@id": "https://3back.com/training/scrum-mastering-3/#credential",
					"name": "Recognized Scrum Master 3 (RSM3)",
					"description": "Recognizes demonstrated understanding of the Scrum Mastering III learning objectives.",
					"competencyRequired": "Recognizes demonstrated understanding of the Scrum Mastering III learning objectives.",
					"credentialCategory": "Recognition credential",
					"recognizedBy": {
						"@type": "Organization",
						"name": "Scrum Guide Organization",
						"url": "https://scrumguide.org/"
					}
				},
				{
					"@type": "Book",
					"@id": "https://3back.com/training/scrum-mastering-3/#book",
					"name": "Scrum Mastering III: Organizational Improvement",
					"author": [
						{
							"@type": "Person",
							"name": "Dan Rawsthorne"
						},
						{
							"@type": "Person",
							"name": "Doug Shimp"
						}
					]
				}
			]
		}
	},
	"/training/scaling-scrum-with-scrum": {
		status: "complete",
		path: "/training/scaling-scrum-with-scrum",
		title: "Scaling Scrum with Scrum Course | SSwS | 3Back",
		description: "Scaling is a series of moves forced by demand. Scrum stays Scrum. Respond at the scale the work requires without installing a second system.",
		indexability: "index, follow",
		productionRobots: "index, follow, max-image-preview:large, max-snippet:-1",
		social: {
			title: "Scaling Scrum with Scrum",
			description: "Scaling is a series of moves forced by demand. Scrum stays Scrum. Respond at the scale the work requires without installing a second system.",
			type: "website",
			image: {
				src: "/social/scaling-scrum-with-scrum.png",
				alt: "Scaling Scrum with Scrum title and SSwS designation badge on a warm 3Back background.",
				width: 1200,
				height: 630,
				type: "image/png"
			}
		},
		structuredData: {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "Organization",
					"@id": organizationId,
					sameAs: organizationSameAs,
					legalName: "3Back, LLC",
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC"],
					name: "3Back",
					url: "https://3back.com/"
				},
				{
					"@type": "WebSite",
					"@id": websiteId,
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC", "3back.com"],
					name: "3Back",
					url: "https://3back.com/",
					publisher: { "@id": organizationId }
				},
				{
					"@type": "WebPage",
					"@id": "https://3back.com/training/scaling-scrum-with-scrum/#webpage",
					name: "Scaling Scrum with Scrum",
					url: "https://3back.com/training/scaling-scrum-with-scrum/",
					description: "Scaling is a series of moves forced by demand. Scrum stays Scrum. Respond at the scale the work requires without installing a second system.",
					isPartOf: { "@id": websiteId },
					publisher: { "@id": organizationId },
					mainEntity: { "@id": "https://3back.com/training/scaling-scrum-with-scrum/#course" },
					breadcrumb: { "@id": "https://3back.com/training/scaling-scrum-with-scrum/#breadcrumb" },
					image: "https://3back.com/social/scaling-scrum-with-scrum.png"
				},
				{
					"@type": "BreadcrumbList",
					"@id": "https://3back.com/training/scaling-scrum-with-scrum/#breadcrumb",
					itemListElement: [
						{ "@type": "ListItem", position: 1, name: "3Back", item: "https://3back.com/" },
						{ "@type": "ListItem", position: 2, name: "Training", item: "https://3back.com/training" },
						{ "@type": "ListItem", position: 3, name: "Scaling Scrum with Scrum", item: "https://3back.com/training/scaling-scrum-with-scrum/" }
					]
				},
				{
					"@type": "Course",
					"@id": "https://3back.com/training/scaling-scrum-with-scrum/#course",
					name: "Scaling Scrum with Scrum",
					courseCode: "SSwS",
					description: "Scaling is a series of moves forced by demand. Scrum stays Scrum. Respond at the scale the work requires without installing a second system.",
					url: "https://3back.com/training/scaling-scrum-with-scrum/",
					provider: { "@id": organizationId },
					inLanguage: "en-US",
					interactivityType: "mixed",
					isAccessibleForFree: false,
					assesses: "Demonstrated understanding of the official Scaling Scrum with Scrum learning objectives.",
					educationalCredentialAwarded: { "@id": "https://3back.com/training/scaling-scrum-with-scrum/#credential" },
					hasCourseInstance: { "@id": "https://3back.com/training/scaling-scrum-with-scrum/#instance" },
					syllabusSections: ["Pre-SSwS", "The claim", "Context-driven moves", "Five problems", "Teams of teams", "Leadership and flow", "Communication across teams", "Governance", "Reviews and planning at scale", "Transformation", "In this organization"].map((name, index) => ({ "@type": "Syllabus", name, position: index + 1 })),
					image: "https://3back.com/social/scaling-scrum-with-scrum.png"
				},
				{
					"@type": "CourseInstance",
					"@id": "https://3back.com/training/scaling-scrum-with-scrum/#instance",
					name: "Scaling Scrum with Scrum private live course",
					courseMode: ["onsite", "online"],
					inLanguage: "en-US"
				},
				{
					"@type": "EducationalOccupationalCredential",
					"@id": "https://3back.com/training/scaling-scrum-with-scrum/#credential",
					name: "Scaling Scrum with Scrum (SSwS)",
					description: "Recognizes demonstrated understanding of the Scaling Scrum with Scrum learning objectives.",
					competencyRequired: "Recognizes demonstrated understanding of the Scaling Scrum with Scrum learning objectives.",
					credentialCategory: "Recognition designation",
					recognizedBy: { "@type": "Organization", name: "Scrum Guide Organization", url: "https://scrumguide.org/" }
				}
			]
		}
	},
	"/training/scrum-mastering-1": {
		"status": "complete",
		"path": "/training/scrum-mastering-1",
		"title": "Scrum Mastering I Course | RSM1 Credential | 3Back",
		"description": "Study Scrum Mastering I at your own pace. Demonstrate the learning objectives and earn the RSM1 credential recognized by the Scrum Guide Organization.",
		"indexability": "index, follow",
		"productionRobots": "index, follow, max-image-preview:large, max-snippet:-1",
		"social": {
			"title": "Scrum Mastering I: Earn the RSM1 Credential",
			"description": "Learn to lead the improvement game. Study at your own pace, demonstrate the SM1 learning objectives, and earn recognition on ScrumGuide.org.",
			"type": "website",
			"image": {
				"src": "/social/scrum-mastering-1.png",
				"alt": "Scrum Mastering I course cover and Recognized Scrum Master 1 credential badge on a 3Back-branded background.",
				"width": 1200,
				"height": 630,
				"type": "image/png"
			}
		},
		"structuredData": {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "Organization",
					"@id": organizationId,
					sameAs: organizationSameAs,
					legalName: "3Back, LLC",
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC"],
					"name": "3Back",
					"url": "https://3back.com/"
				},
				{
					"@type": "WebSite",
					"@id": websiteId,
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC", "3back.com"],
					"name": "3Back",
					"url": "https://3back.com/",
					"publisher": {
						"@id": organizationId
					}
				},
				{
					"@type": "WebPage",
					"@id": "https://3back.com/training/scrum-mastering-1/#webpage",
					"name": "Scrum Mastering I: Facilitating Improvement",
					"url": "https://3back.com/training/scrum-mastering-1/",
					"description": "Study Scrum Mastering I at your own pace. Demonstrate the learning objectives and earn the RSM1 credential recognized by the Scrum Guide Organization.",
					"isPartOf": {
						"@id": websiteId
					},
					"publisher": {
						"@id": organizationId
					},
					"mainEntity": {
						"@id": "https://3back.com/training/scrum-mastering-1/#course"
					},
					"breadcrumb": {
						"@id": "https://3back.com/training/scrum-mastering-1/#breadcrumb"
					},
					"image": "https://3back.com/social/scrum-mastering-1.png"
				},
				{
					"@type": "BreadcrumbList",
					"@id": "https://3back.com/training/scrum-mastering-1/#breadcrumb",
					"itemListElement": [
						{
							"@type": "ListItem",
							"position": 1,
							"name": "3Back",
							"item": "https://3back.com/"
						},
						{
							"@type": "ListItem",
							"position": 2,
							"name": "Training",
							"item": "https://3back.com/training"
						},
						{
							"@type": "ListItem",
							"position": 3,
							"name": "Scrum Mastering I",
							"item": "https://3back.com/training/scrum-mastering-1/"
						}
					]
				},
				{
					"@type": "Course",
					"@id": "https://3back.com/training/scrum-mastering-1/#course",
					"name": "Scrum Mastering I: Facilitating Improvement",
					"courseCode": "RSM1",
					"description": "A self-paced course for practitioners serving or preparing to serve as the Scrum Master on a team. Learners demonstrate understanding of the official SM1 learning objectives chapter by chapter.",
					"url": "https://3back.com/training/scrum-mastering-1/",
					"provider": {
						"@id": organizationId
					},
					"inLanguage": "en-US",
					"interactivityType": "mixed",
					"isAccessibleForFree": false,
					"assesses": "Demonstrated understanding of the official Scrum Mastering I learning objectives.",
					"educationalCredentialAwarded": {
						"@id": "https://3back.com/training/scrum-mastering-1/#credential"
					},
					"isBasedOn": {
						"@id": "https://3back.com/training/scrum-mastering-1/#book"
					},
					"hasCourseInstance": {
						"@id": "https://3back.com/training/scrum-mastering-1/#instance"
					},
					"syllabusSections": [
						{
							"@type": "Syllabus",
							"name": "Scrum in a Nutshell",
							"position": 1
						},
						{
							"@type": "Syllabus",
							"name": "The Scrum Team",
							"position": 2
						},
						{
							"@type": "Syllabus",
							"name": "The Team's Scrum Master",
							"position": 3
						},
						{
							"@type": "Syllabus",
							"name": "Modes of the Scrum Master",
							"position": 4
						},
						{
							"@type": "Syllabus",
							"name": "People Outside the Team",
							"position": 5
						},
						{
							"@type": "Syllabus",
							"name": "The Team Swarm",
							"position": 6
						},
						{
							"@type": "Syllabus",
							"name": "Leadership",
							"position": 7
						},
						{
							"@type": "Syllabus",
							"name": "The Backlog",
							"position": 8
						},
						{
							"@type": "Syllabus",
							"name": "Technical Debt",
							"position": 9
						},
						{
							"@type": "Syllabus",
							"name": "The Story's Definition of Done",
							"position": 10
						},
						{
							"@type": "Syllabus",
							"name": "Velocity, Size, and Effort",
							"position": 11
						},
						{
							"@type": "Syllabus",
							"name": "Backlog Refinement",
							"position": 12
						},
						{
							"@type": "Syllabus",
							"name": "Planning Day",
							"position": 13
						},
						{
							"@type": "Syllabus",
							"name": "The Daily Scrum",
							"position": 14
						},
						{
							"@type": "Syllabus",
							"name": "Scaling an Organization",
							"position": 15
						}
					],
					"image": "https://3back.com/social/scrum-mastering-1.png"
				},
				{
					"@type": "CourseInstance",
					"@id": "https://3back.com/training/scrum-mastering-1/#instance",
					"name": "Scrum Mastering I self-paced course",
					"courseMode": "online",
					"inLanguage": "en-US"
				},
				{
					"@type": "EducationalOccupationalCredential",
					"@id": "https://3back.com/training/scrum-mastering-1/#credential",
					"name": "Recognized Scrum Master 1 (RSM1)",
					"description": "Recognizes demonstrated understanding of the Scrum Mastering I learning objectives.",
					"competencyRequired": "Recognizes demonstrated understanding of the Scrum Mastering I learning objectives.",
					"credentialCategory": "Recognition credential",
					"recognizedBy": {
						"@type": "Organization",
						"name": "Scrum Guide Organization",
						"url": "https://scrumguide.org/"
					}
				},
				{
					"@type": "Book",
					"@id": "https://3back.com/training/scrum-mastering-1/#book",
					"name": "Scrum Mastering I: Facilitating Improvement",
					"isbn": "9798465225151",
					"author": [
						{
							"@type": "Person",
							"name": "Dan Rawsthorne"
						},
						{
							"@type": "Person",
							"name": "Doug Shimp"
						}
					]
				}
			]
		}
	},
	"/training/product-ownership-1": {
		status: "complete",
		path: "/training/product-ownership-1",
		title: "Product Ownership I Course | RPO1 Credential | 3Back",
		description: "Study Product Ownership I at your own pace. Demonstrate the learning objectives and earn the RPO1 credential recognized by the Scrum Guide Organization.",
		indexability: "index, follow",
		productionRobots: "index, follow, max-image-preview:large, max-snippet:-1",
		social: {
			title: "Product Ownership I: Earn the RPO1 Credential",
			description: "Lead a Team. One owner. One backlog. Study at your own pace, demonstrate the PO1 learning objectives, and earn recognition on ScrumGuide.org.",
			type: "website",
			image: {
				src: "/social/product-ownership-1.png",
				alt: "Product Ownership I course cover and Recognized Product Owner 1 credential badge on a 3Back-branded background.",
				width: 1200,
				height: 630,
				type: "image/png",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "Organization",
					"@id": organizationId,
					sameAs: organizationSameAs,
					legalName: "3Back, LLC",
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC"],
					name: "3Back",
					url: "https://3back.com/",
				},
				{
					"@type": "WebSite",
					"@id": websiteId,
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC", "3back.com"],
					name: "3Back",
					url: "https://3back.com/",
					publisher: { "@id": organizationId },
				},
				{
					"@type": "WebPage",
					"@id": "https://3back.com/training/product-ownership-1/#webpage",
					name: "Product Ownership I: Leading a Team",
					url: "https://3back.com/training/product-ownership-1/",
					description: "Study Product Ownership I at your own pace. Demonstrate the learning objectives and earn the RPO1 credential recognized by the Scrum Guide Organization.",
					isPartOf: { "@id": websiteId },
					publisher: { "@id": organizationId },
					mainEntity: { "@id": "https://3back.com/training/product-ownership-1/#course" },
					breadcrumb: { "@id": "https://3back.com/training/product-ownership-1/#breadcrumb" },
					image: "https://3back.com/social/product-ownership-1.png",
				},
				{
					"@type": "BreadcrumbList",
					"@id": "https://3back.com/training/product-ownership-1/#breadcrumb",
					itemListElement: [
						{ "@type": "ListItem", position: 1, name: "3Back", item: "https://3back.com/" },
						{ "@type": "ListItem", position: 2, name: "Training", item: "https://3back.com/training" },
						{ "@type": "ListItem", position: 3, name: "Product Ownership I", item: "https://3back.com/training/product-ownership-1/" },
					],
				},
				{
					"@type": "Course",
					"@id": "https://3back.com/training/product-ownership-1/#course",
					name: "Product Ownership I: Leading a Team",
					courseCode: "RPO1",
					description: "Study Product Ownership I at your own pace. Demonstrate the learning objectives and earn the RPO1 credential recognized by the Scrum Guide Organization.",
					url: "https://3back.com/training/product-ownership-1/",
					provider: { "@id": organizationId },
					inLanguage: "en-US",
					interactivityType: "mixed",
					isAccessibleForFree: false,
					assesses: "Demonstrated understanding of the official Product Ownership I learning objectives.",
					educationalCredentialAwarded: { "@id": "https://3back.com/training/product-ownership-1/#credential" },
					isBasedOn: { "@id": "https://3back.com/training/product-ownership-1/#book" },
					hasCourseInstance: { "@id": "https://3back.com/training/product-ownership-1/#instance" },
					syllabusSections: ["Scrum in a Nutshell", "The Scrum Team", "The Team’s Product Owner", "People Outside The Team", "Leadership", "What is ‘Product’?", "The Backlog", "Capabilities and Chores", "Stories and Epics", "Technical Debt (short)", "The Story’s Definition of Done", "Velocity, Size, and Effort", "Backlog Refinement", "Planning Day", "Agreement-Based Planning", "The Daily Scrum", "Scaling An Organization"].map((name, index) => ({ "@type": "Syllabus", name, position: index + 1 })),
					image: "https://3back.com/social/product-ownership-1.png",
				},
				{
					"@type": "CourseInstance",
					"@id": "https://3back.com/training/product-ownership-1/#instance",
					name: "Product Ownership I self-paced course",
					courseMode: "online",
					inLanguage: "en-US",
				},
				{
					"@type": "EducationalOccupationalCredential",
					"@id": "https://3back.com/training/product-ownership-1/#credential",
					name: "Recognized Product Owner 1 (RPO1)",
					description: "Recognizes demonstrated understanding of the Product Ownership I learning objectives.",
					competencyRequired: "Recognizes demonstrated understanding of the Product Ownership I learning objectives.",
					credentialCategory: "Recognition credential",
					recognizedBy: { "@type": "Organization", name: "Scrum Guide Organization", url: "https://scrumguide.org/" },
				},
				{
					"@type": "Book",
					"@id": "https://3back.com/training/product-ownership-1/#book",
					name: "Product Ownership I: Leading a Team",
					author: [
						{ "@type": "Person", name: "Dan Rawsthorne" },
						{ "@type": "Person", name: "Doug Shimp" },
					],
				},
			],
		},
	},
	"/training/product-ownership-2": {
		status: "complete",
		path: "/training/product-ownership-2",
		title: "Product Ownership II Course | RPO2 Credential | 3Back",
		description: "Study Product Ownership II at your own pace. Demonstrate the learning objectives and earn the RPO2 credential recognized by the Scrum Guide Organization.",
		indexability: "index, follow",
		productionRobots: "index, follow, max-image-preview:large, max-snippet:-1",
		social: {
			title: "Product Ownership II: Earn the RPO2 Credential",
			description: "Making Hard Decisions. Study at your own pace, demonstrate the PO2 learning objectives, and earn recognition on ScrumGuide.org.",
			type: "website",
			image: {
				src: "/social/product-ownership-2.png",
				alt: "Product Ownership II course cover and Recognized Product Owner 2 credential badge on a 3Back-branded background.",
				width: 1200,
				height: 630,
				type: "image/png",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "Organization",
					"@id": organizationId,
					sameAs: organizationSameAs,
					legalName: "3Back, LLC",
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC"],
					name: "3Back",
					url: "https://3back.com/",
				},
				{
					"@type": "WebSite",
					"@id": websiteId,
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC", "3back.com"],
					name: "3Back",
					url: "https://3back.com/",
					publisher: { "@id": organizationId },
				},
				{
					"@type": "WebPage",
					"@id": "https://3back.com/training/product-ownership-2/#webpage",
					name: "Product Ownership II: Making Hard Decisions",
					url: "https://3back.com/training/product-ownership-2/",
					description: "Study Product Ownership II at your own pace. Demonstrate the learning objectives and earn the RPO2 credential recognized by the Scrum Guide Organization.",
					isPartOf: { "@id": websiteId },
					publisher: { "@id": organizationId },
					mainEntity: { "@id": "https://3back.com/training/product-ownership-2/#course" },
					breadcrumb: { "@id": "https://3back.com/training/product-ownership-2/#breadcrumb" },
					image: "https://3back.com/social/product-ownership-2.png",
				},
				{
					"@type": "BreadcrumbList",
					"@id": "https://3back.com/training/product-ownership-2/#breadcrumb",
					itemListElement: [
						{ "@type": "ListItem", position: 1, name: "3Back", item: "https://3back.com/" },
						{ "@type": "ListItem", position: 2, name: "Training", item: "https://3back.com/training" },
						{ "@type": "ListItem", position: 3, name: "Product Ownership II", item: "https://3back.com/training/product-ownership-2/" },
					],
				},
				{
					"@type": "Course",
					"@id": "https://3back.com/training/product-ownership-2/#course",
					name: "Product Ownership II: Making Hard Decisions",
					courseCode: "RPO2",
					description: "Study Product Ownership II at your own pace. Demonstrate the learning objectives and earn the RPO2 credential recognized by the Scrum Guide Organization.",
					url: "https://3back.com/training/product-ownership-2/",
					provider: { "@id": organizationId },
					inLanguage: "en-US",
					interactivityType: "mixed",
					isAccessibleForFree: false,
					assesses: "Demonstrated understanding of the official Product Ownership II learning objectives.",
					educationalCredentialAwarded: { "@id": "https://3back.com/training/product-ownership-2/#credential" },
					isBasedOn: { "@id": "https://3back.com/training/product-ownership-2/#book" },
					hasCourseInstance: { "@id": "https://3back.com/training/product-ownership-2/#instance" },
					syllabusSections: ["Scrum Refresher", "History, Values, and Principles", "Product Ownership", "Leadership", "Working With Stakeholders", "Being an Effective Team Captain", "Technical Debt and Done", "Right-Sizing Stories", "Making Hard Decisions", "From Idea to Strategy to Product", "Scaling", "Velocity, Size, and Effort"].map((name, index) => ({ "@type": "Syllabus", name, position: index + 1 })),
					image: "https://3back.com/social/product-ownership-2.png",
				},
				{
					"@type": "CourseInstance",
					"@id": "https://3back.com/training/product-ownership-2/#instance",
					name: "Product Ownership II self-paced course",
					courseMode: "online",
					inLanguage: "en-US",
				},
				{
					"@type": "EducationalOccupationalCredential",
					"@id": "https://3back.com/training/product-ownership-2/#credential",
					name: "Recognized Product Owner 2 (RPO2)",
					description: "Recognizes demonstrated understanding of the Product Ownership II learning objectives.",
					competencyRequired: "Recognizes demonstrated understanding of the Product Ownership II learning objectives.",
					credentialCategory: "Recognition credential",
					recognizedBy: { "@type": "Organization", name: "Scrum Guide Organization", url: "https://scrumguide.org/" },
				},
				{
					"@type": "Book",
					"@id": "https://3back.com/training/product-ownership-2/#book",
					name: "Product Ownership II: Making Hard Decisions",
					author: [
						{ "@type": "Person", name: "Dan Rawsthorne" },
						{ "@type": "Person", name: "Doug Shimp" },
					],
				},
			],
		},
	},
	"/training/product-ownership-3": {
		status: "complete",
		path: "/training/product-ownership-3",
		title: "Product Ownership III Course | RPO3 Credential | 3Back",
		description: "Study Product Ownership III at your own pace. Demonstrate the learning objectives and earn the RPO3 credential recognized by the Scrum Guide Organization.",
		indexability: "index, follow",
		productionRobots: "index, follow, max-image-preview:large, max-snippet:-1",
		social: {
			title: "Product Ownership III: Earn the RPO3 Credential",
			description: "Leading Agile Organizations. Study at your own pace, demonstrate the PO3 learning objectives, and earn recognition on ScrumGuide.org.",
			type: "website",
			image: {
				src: "/social/product-ownership-3.png",
				alt: "Product Ownership III course cover and Recognized Product Owner 3 credential badge on a 3Back-branded background.",
				width: 1200,
				height: 630,
				type: "image/png",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "Organization",
					"@id": organizationId,
					sameAs: organizationSameAs,
					legalName: "3Back, LLC",
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC"],
					name: "3Back",
					url: "https://3back.com/",
				},
				{
					"@type": "WebSite",
					"@id": websiteId,
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC", "3back.com"],
					name: "3Back",
					url: "https://3back.com/",
					publisher: { "@id": organizationId },
				},
				{
					"@type": "WebPage",
					"@id": "https://3back.com/training/product-ownership-3/#webpage",
					name: "Product Ownership III: Leading Agile Organizations",
					url: "https://3back.com/training/product-ownership-3/",
					description: "Study Product Ownership III at your own pace. Demonstrate the learning objectives and earn the RPO3 credential recognized by the Scrum Guide Organization.",
					isPartOf: { "@id": websiteId },
					publisher: { "@id": organizationId },
					mainEntity: { "@id": "https://3back.com/training/product-ownership-3/#course" },
					breadcrumb: { "@id": "https://3back.com/training/product-ownership-3/#breadcrumb" },
					image: "https://3back.com/social/product-ownership-3.png",
				},
				{
					"@type": "BreadcrumbList",
					"@id": "https://3back.com/training/product-ownership-3/#breadcrumb",
					itemListElement: [
						{ "@type": "ListItem", position: 1, name: "3Back", item: "https://3back.com/" },
						{ "@type": "ListItem", position: 2, name: "Training", item: "https://3back.com/training" },
						{ "@type": "ListItem", position: 3, name: "Product Ownership III", item: "https://3back.com/training/product-ownership-3/" },
					],
				},
				{
					"@type": "Course",
					"@id": "https://3back.com/training/product-ownership-3/#course",
					name: "Product Ownership III: Leading Agile Organizations",
					courseCode: "RPO3",
					description: "Study Product Ownership III at your own pace. Demonstrate the learning objectives and earn the RPO3 credential recognized by the Scrum Guide Organization.",
					url: "https://3back.com/training/product-ownership-3/",
					provider: { "@id": organizationId },
					inLanguage: "en-US",
					interactivityType: "mixed",
					isAccessibleForFree: false,
					assesses: "Demonstrated understanding of the official Product Ownership III learning objectives.",
					educationalCredentialAwarded: { "@id": "https://3back.com/training/product-ownership-3/#credential" },
					isBasedOn: { "@id": "https://3back.com/training/product-ownership-3/#book" },
					hasCourseInstance: { "@id": "https://3back.com/training/product-ownership-3/#instance" },
					syllabusSections: ["Scrum and Product Ownership", "Interacting with Stakeholders", "Backlog Management", "Refining the Work Backlog", "Business Modeling: The Big Idea", "Business Modeling: Revenue Projections", "Business Modeling: Budgeting for Development", "Business Analysis: Competitive Analysis", "From Idea to Strategy to Product", "Starting a New Scrum Team", "Introduction to Scaling", "Advanced Scaling", "Leadership"].map((name, index) => ({ "@type": "Syllabus", name, position: index + 1 })),
					image: "https://3back.com/social/product-ownership-3.png",
				},
				{
					"@type": "CourseInstance",
					"@id": "https://3back.com/training/product-ownership-3/#instance",
					name: "Product Ownership III self-paced course",
					courseMode: "online",
					inLanguage: "en-US",
				},
				{
					"@type": "EducationalOccupationalCredential",
					"@id": "https://3back.com/training/product-ownership-3/#credential",
					name: "Recognized Product Owner 3 (RPO3)",
					description: "Recognizes demonstrated understanding of the Product Ownership III learning objectives.",
					competencyRequired: "Recognizes demonstrated understanding of the Product Ownership III learning objectives.",
					credentialCategory: "Recognition credential",
					recognizedBy: { "@type": "Organization", name: "Scrum Guide Organization", url: "https://scrumguide.org/" },
				},
				{
					"@type": "Book",
					"@id": "https://3back.com/training/product-ownership-3/#book",
					name: "Product Ownership III: Leading Agile Organizations",
					author: [
						{ "@type": "Person", name: "Dan Rawsthorne" },
						{ "@type": "Person", name: "Doug Shimp" },
					],
				},
			],
		},
	},
	"/training": {
		status: "complete",
		path: "/training",
		title: "Training | 3Back",
		description: "Private training, hybrid instructor-led courses, and upcoming Expert Echo AI courses. Route to the format that fits.",
		indexability: "index, follow",
		social: {
			title: "Training | 3Back",
			description: "Private training, hybrid instructor-led courses, and upcoming Expert Echo AI courses. Route to the format that fits.",
			type: "website",
		},
	},
	"/scrum-alliance-path-images": {
		status: "complete",
		path: "/scrum-alliance-path-images",
		title: "Scrum Alliance Path Images | 3Back",
		description: "Collection of images referenced by Scrum Alliance course listings. Hosted for external use.",
		indexability: "noindex, nofollow",
		social: {
			title: "Scrum Alliance Path Images | 3Back",
			description: "Collection of images referenced by Scrum Alliance course listings. Hosted for external use.",
			type: "website",
		},
	},
	"/events": {
		status: "complete",
		path: "/events",
		title: "Events | 3Back",
		description: "Public live Certified ScrumMaster®, Advanced Certified ScrumMaster®, and Scrum Better with Kanban classes. Upcoming dates and enrollment.",
		indexability: "index, follow",
		social: {
			title: "Events | 3Back",
			description: "Public live Certified ScrumMaster®, Advanced Certified ScrumMaster®, and Scrum Better with Kanban classes. Upcoming dates and enrollment.",
			type: "website",
		},
		structuredData: {
			"@context": "https://schema.org",
			"@type": "ItemList",
			itemListElement: [
				["Certified Scrum Product Owner® (CSPO®)", "2026-09-22", "https://event.3back.com/certified-scrum-product-owner-september-22-23"],
				["Certified ScrumMaster® (CSM®)", "2026-09-26", "https://event.3back.com/certified-scrummaster-september-26-27"],
				["Certified ScrumMaster® (CSM®)", "2026-10-07", "https://event.3back.com/certified-scrummaster-october-7-8"],
				["Certified ScrumMaster® (CSM®)", "2026-10-17", "https://event.3back.com/certified-scrummaster-october-17-18"],
				["Scrum Better with Kanban", "2026-10-20", "https://event.3back.com/scrum-better-with-kanban-october-20"],
				["Advanced Certified ScrumMaster® (A-CSM®)", "2026-10-22", "https://event.3back.com/advanced-certified-scrummaster-october-22-23"],
			].map(([name, startDate, url], position) => ({
				"@type": "ListItem",
				position: position + 1,
				item: {
					"@type": "Event",
					name,
					startDate,
					url,
					eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
				},
			})),
		},
	},
	"/": {
		status: "complete",
		path: "/",
		title: "3Back | The Team Execution Company",
		description: "3Back helps leaders find where organizational execution has lost grip and make bounded changes that reveal what to do next.",
		indexability: "index, follow",
		social: {
			title: "3Back | The Team Execution Company",
			description: "3Back helps leaders find where organizational execution has lost grip and make bounded changes that reveal what to do next.",
			type: "website",
			image: {
				src: "/social/3back-featured-image-v2.jpg",
				alt: "3Back, The Team Execution Company. Organizations do not outgrow teams. Human expertise + AI capability.",
				width: 1200,
				height: 630,
				type: "image/jpeg",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "Organization",
					"@id": organizationId,
					sameAs: organizationSameAs,
					legalName: "3Back, LLC",
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC"],
					name: "3Back",
					url: `${SITE_ORIGIN}/`,
					slogan: "The Team Execution Company",
					description: "3Back helps leaders find where organizational execution has lost grip and make bounded changes that reveal what to do next.",
					logo: {
						"@type": "ImageObject",
						url: `${SITE_ORIGIN}/favicon.svg`,
						contentUrl: `${SITE_ORIGIN}/favicon.svg`,
					},
				},
				{
					"@type": "WebSite",
					"@id": websiteId,
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC", "3back.com"],
					url: `${SITE_ORIGIN}/`,
					name: "3Back",
					inLanguage: "en-US",
					publisher: { "@id": organizationId },
				},
				{
					"@type": "WebPage",
					"@id": homepagePageId,
					url: `${SITE_ORIGIN}/`,
					name: "3Back | The Team Execution Company",
					description: "3Back helps leaders find where organizational execution has lost grip and make bounded changes that reveal what to do next.",
					inLanguage: "en-US",
					isPartOf: { "@id": websiteId },
					publisher: { "@id": organizationId },
				},
			],
		},
	},
	"/operational-grip": {
		status: "complete",
		path: operationalGripPath,
		title: "Operational Grip | 3Back",
		description: operationalGripDescription,
		indexability: "index, follow",
		social: {
			title: "Operational Grip | 3Back",
			description: operationalGripDescription,
			type: "website",
			image: {
				src: operationalGripImagePath,
				alt: operationalGripImageAlt,
				width: 1200,
				height: 630,
				type: "image/jpeg",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "Organization",
					"@id": organizationId,
					sameAs: organizationSameAs,
					legalName: "3Back, LLC",
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC"],
					name: "3Back",
					url: `${SITE_ORIGIN}/`,
					slogan: "The Team Execution Company",
				},
				{
					"@type": "WebSite",
					"@id": websiteId,
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC", "3back.com"],
					url: `${SITE_ORIGIN}/`,
					name: "3Back",
					inLanguage: "en-US",
					publisher: { "@id": organizationId },
				},
				{
					"@type": "WebPage",
					"@id": operationalGripPageId,
					url: operationalGripUrl,
					name: "Operational Grip | 3Back",
					description: operationalGripDescription,
					inLanguage: "en-US",
					isPartOf: { "@id": websiteId },
					publisher: { "@id": organizationId },
					mainEntity: { "@id": operationalGripTermId },
				},
				{
					"@type": "DefinedTerm",
					"@id": operationalGripTermId,
					name: "Operational Grip",
					description: OPERATIONAL_GRIP_DEFINITION,
					url: operationalGripUrl,
					mainEntityOfPage: { "@id": operationalGripPageId },
				},
			],
		},
	},
	"/papers/borrowed-clarity": {
		status: "complete",
		path: "/papers/borrowed-clarity",
		title: "Borrowed Clarity | 3Back",
		description: "How can leaders gain credit for solving a problem while weakening their organization’s ability to solve it? Douglas Shimp examines the loss of operational grip.",
		indexability: "index, follow",
		social: {
			title: "Borrowed Clarity | 3Back",
			description: "How can leaders gain credit for solving a problem while weakening their organization’s ability to solve it? Douglas Shimp examines the loss of operational grip.",
			type: "article",
			image: {
				src: "/social/borrowed-clarity.webp",
				alt: "A spotlight shines through a tangle of metal and casts a straight arrow on the wall.",
				width: 2048,
				height: 1152,
				type: "image/webp",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@type": "Article",
			headline: "Borrowed Clarity",
			description: "How can leaders gain credit for solving a problem while weakening their organization’s ability to solve it? Douglas Shimp examines the loss of operational grip.",
			url: canonicalUrl("/papers/borrowed-clarity"),
			mainEntityOfPage: canonicalUrl("/papers/borrowed-clarity"),
			author: douglasShimpAuthor,
			publisher: { "@id": organizationId },
			isPartOf: { "@id": websiteId },
			image: `${SITE_ORIGIN}/social/borrowed-clarity.webp`,
		},
	},
	"/papers/the-erosion-of-accountability": {
		status: "complete",
		path: "/papers/the-erosion-of-accountability",
		title: "The Erosion of Accountability | 3Back",
		description: "When development outpaces understanding, accountability begins to erode. Examine how intellectual debt accumulates and weakens Operational Grip.",
		indexability: "index, follow",
		social: {
			title: "The Erosion of Accountability | 3Back",
			description: "When development outpaces understanding, accountability begins to erode. Examine how intellectual debt accumulates and weakens Operational Grip.",
			type: "article",
			image: {
				src: "/social/the-erosion-of-accountability.webp",
				alt: "Two colleagues face each other across a gap where the sea has eroded the walkway.",
				width: 1672,
				height: 941,
				type: "image/webp",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@type": "Article",
			headline: "The Erosion of Accountability",
			description: "When development outpaces understanding, accountability begins to erode. Examine how intellectual debt accumulates and weakens Operational Grip.",
			url: canonicalUrl("/papers/the-erosion-of-accountability"),
			mainEntityOfPage: canonicalUrl("/papers/the-erosion-of-accountability"),
			author: douglasShimpAuthor,
			publisher: { "@id": organizationId },
			isPartOf: { "@id": websiteId },
			image: `${SITE_ORIGIN}/social/the-erosion-of-accountability.webp`,
		},
	},
	"/papers/the-essence-of-operational-grip": {
		status: "complete",
		path: "/papers/the-essence-of-operational-grip",
		title: "The Essence of Operational Grip | 3Back",
		description: "An organization can become more productive while its human capability deteriorates. AI can extend and accelerate the momentum of past performance.",
		indexability: "index, follow",
		social: {
			title: "The Essence of Operational Grip | 3Back",
			description: "An organization can become more productive while its human capability deteriorates. AI can extend and accelerate the momentum of past performance.",
			type: "article",
			image: {
				src: "/social/the-essence-of-operational-grip.webp",
				alt: "Spectators or Doers? A group watches while others work together over drawings at a table.",
				width: 1672,
				height: 941,
				type: "image/webp",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@type": "Article",
			headline: "The Essence of Operational Grip",
			description: "An organization can become more productive while its human capability deteriorates. AI can extend and accelerate the momentum of past performance.",
			url: canonicalUrl("/papers/the-essence-of-operational-grip"),
			mainEntityOfPage: canonicalUrl("/papers/the-essence-of-operational-grip"),
			author: douglasShimpAuthor,
			publisher: { "@id": organizationId },
			isPartOf: { "@id": websiteId },
			image: `${SITE_ORIGIN}/social/the-essence-of-operational-grip.webp`,
		},
	},
	"/papers/be-brief-be-bright-begone": {
		status: "complete",
		path: "/papers/be-brief-be-bright-begone",
		title: "Be Brief. Be Bright. Begone. | 3Back",
		description: "Engaging executives in decision-making within complex product development without losing Operational Grip.",
		indexability: "index, follow",
		social: {
			title: "Be Brief. Be Bright. Begone. | 3Back",
			description: "Engaging executives in decision-making within complex product development without losing Operational Grip.",
			type: "article",
			image: {
				src: "/social/be-brief-be-bright-begone.webp",
				alt: "A London guild entrance bearing the inscription “Be Brief. Be Bright. Begone.” A reminder to Domain Guides of the importance of supporting effective decision-making.",
				width: 1600,
				height: 1200,
				type: "image/webp",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@type": "Article",
			headline: "Be Brief. Be Bright. Begone.",
			description: "Engaging executives in decision-making within complex product development without losing Operational Grip.",
			url: canonicalUrl("/papers/be-brief-be-bright-begone"),
			mainEntityOfPage: canonicalUrl("/papers/be-brief-be-bright-begone"),
			author: douglasShimpAuthor,
			publisher: { "@id": organizationId },
			isPartOf: { "@id": websiteId },
			image: `${SITE_ORIGIN}/social/be-brief-be-bright-begone.webp`,
		},
	},
	"/papers/the-new-new-product-bottleneck-is-control": {
		status: "complete",
		path: "/papers/the-new-new-product-bottleneck-is-control",
		title: "The New New Product Bottleneck Is Control | 3Back",
		description: "How AI shifts the constraint in product development from generating solutions to making decisions about them.",
		indexability: "index, follow",
		social: {
			title: "The New New Product Bottleneck Is Control | 3Back",
			description: "How AI shifts the constraint in product development from generating solutions to making decisions about them.",
			type: "article",
			image: {
				src: "/social/the-new-new-product-bottleneck-is-control.webp",
				alt: "A practitioner developing skilled judgment by observing water flow through interconnected glass vessels to understand constraints and system behavior.",
				width: 1536,
				height: 1024,
				type: "image/webp",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@type": "Article",
			headline: "The New New Product Bottleneck Is Control",
			description: "How AI shifts the constraint in product development from generating solutions to making decisions about them.",
			url: canonicalUrl("/papers/the-new-new-product-bottleneck-is-control"),
			mainEntityOfPage: canonicalUrl("/papers/the-new-new-product-bottleneck-is-control"),
			author: douglasShimpAuthor,
			publisher: { "@id": organizationId },
			isPartOf: { "@id": websiteId },
			image: `${SITE_ORIGIN}/social/the-new-new-product-bottleneck-is-control.webp`,
		},
	},
	"/papers/no-head-works-alone": {
		status: "complete",
		path: "/papers/no-head-works-alone",
		title: "No Head Works Alone | 3Back",
		description: "When judgment concentrates in one overloaded decision maker, the organization can look strong and still lose grip. The Bowtie Problem, and what restores bounded ownership.",
		indexability: "index, follow",
			social: {
				title: "No Head Works Alone | 3Back",
				description: "When judgment concentrates in one overloaded decision maker, the organization can look strong and still lose grip. The Bowtie Problem, and what restores bounded ownership.",
				type: "article",
				image: {
					src: "/social/3back-featured-image-v2.jpg",
					alt: "3Back, The Team Execution Company. Organizations do not outgrow teams. Human expertise + AI capability.",
					width: 1200,
					height: 630,
					type: "image/jpeg",
				},
			},
			structuredData: {
				"@context": "https://schema.org",
				"@graph": [
					{
						"@type": "Article",
						headline: "No Head Works Alone",
						description: "When judgment concentrates in one overloaded decision maker, the organization can look strong and still lose grip. The Bowtie Problem, and what restores bounded ownership.",
						url: `${SITE_ORIGIN}/papers/no-head-works-alone`,
						mainEntityOfPage: `${SITE_ORIGIN}/papers/no-head-works-alone`,
						isPartOf: { "@id": websiteId },
						publisher: { "@id": organizationId },
						image: `${SITE_ORIGIN}/social/3back-featured-image-v2.jpg`,
					},
					{
						"@type": "FAQPage",
						mainEntity: [
				{
					"@type": "Question",
					name: "What is this paper about?",
					acceptedAnswer: {
						"@type": "Answer",
						text: "How organizations lose grip when judgment concentrates in one overloaded decision maker, the Bowtie Problem, and what it means to restore bounded ownership.",
					},
				},
				{
					"@type": "Question",
					name: "What is the Bowtie Problem?",
					acceptedAnswer: {
						"@type": "Answer",
						text: "Work and pressure arrive from many directions, but decisions, direction, and coordination flow back through one person. That knot can look strong and still leave the organization dependent.",
					},
				},
				{
					"@type": "Question",
					name: "Who is it for?",
					acceptedAnswer: {
						"@type": "Answer",
						text: "Leaders and practitioners accountable for how work actually moves: executives, operational and transformation leaders, and people who sit near the knot.",
					},
				},
				{
					"@type": "Question",
					name: "What do I receive if I request the full paper?",
					acceptedAnswer: {
						"@type": "Answer",
						text: "A PDF of No Head Works Alone emailed from noreply@3back.com. Requesting it also adds you to the 3Back list for occasional future content; you can unsubscribe at any time.",
					},
				},
						],
					},
				],
			},
	},
	"/workshops": {
		status: "complete",
		path: "/workshops",
		title: "Workshops for Operational Grip | 3Back",
		description: "Diagnostic workshops that help leadership groups examine real work and surface where team execution has lost Operational Grip.",
		indexability: "index, follow",
		social: {
			title: "Workshops for Operational Grip",
			description: "Leadership working sessions that make the gap between intended and actual operating behavior visible and owned.",
			type: "website",
		},
	},
	"/domain-guides": {
		status: "complete",
		path: "/domain-guides",
		title: "Domain Guides | 3Back",
		description: "A multi-month program that leaves the company with its own guides. The workshop starts in the live work. The skill stays in the company.",
		indexability: "index, follow",
		social: {
			title: "Domain Guides | 3Back",
			description: "A multi-month program that leaves the company with its own guides. The workshop starts in the live work. The skill stays in the company.",
			type: "website",
		},
	},
	"/course-policy": {
		status: "complete",
		path: "/course-policy",
		title: "Course Policies | 3Back",
		description: "Course policies for 3Back On-Demand, In-Person, and Live Online Public Courses.",
		indexability: "index, follow",
		social: {
			title: "Course Policies | 3Back",
			description: "Course policies for 3Back On-Demand, In-Person, and Live Online Public Courses.",
			type: "website",
		},
	},
	"/privacy-policy": {
		status: "complete",
		path: "/privacy-policy",
		title: "Privacy Policy | 3Back",
		description: "Privacy Policy for 3Back, LLC.",
		indexability: "index, follow",
		social: {
			title: "Privacy Policy | 3Back",
			description: "Privacy Policy for 3Back, LLC.",
			type: "website",
		},
	},
	"/reviews": {
		status: "complete",
		path: "/reviews",
		title: "Reviews | 3Back",
		description: "This page is a sample of selected reviews. Scores are calculated from the reviews published in this collection. More than 25,000 people have coached and trained with 3Back.",
		indexability: "index, follow",
		social: {
			title: "3Back Reviews",
			description: "This page is a sample of selected reviews. Scores are calculated from the reviews published in this collection. More than 25,000 people have coached and trained with 3Back.",
			type: "website",
			image: {
				src: "/social/reviews.png",
				alt: "3Back Reviews with the words What people say about 3Back and a single amber star",
				width: 1200,
				height: 630,
				type: "image/png",
			},
		},
	},
	"/about-us": {
		status: "complete",
		path: aboutUsPath,
		title: "About 3Back | The Team Execution Company",
		description: aboutUsDescription,
		indexability: "index, follow",
		social: {
			title: "About 3Back: Perspective Built Through the Work",
			description: "For nearly three decades, 3Back has brought hands-on experience across science, mathematics, engineering, and the trades to the work of team execution.",
			type: "website",
			image: {
				src: aboutUsImagePath,
				alt: aboutUsImageAlt,
				width: 1200,
				height: 630,
				type: "image/png",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "Organization",
					"@id": organizationId,
					sameAs: organizationSameAs,
					legalName: "3Back, LLC",
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC"],
					name: "3Back",
					url: `${SITE_ORIGIN}/`,
					description: "3Back is the Team Execution Company. It helps organizations find where execution has lost grip and make bounded changes that reveal what to do next.",
				},
				{
					"@type": "WebSite",
					"@id": websiteId,
					alternateName: ["3 Back", "Three Back", "3Back LLC", "3 Back LLC", "Three Back LLC", "3back.com"],
					url: `${SITE_ORIGIN}/`,
					name: "3Back",
					publisher: { "@id": organizationId },
				},
				{
					"@type": "ImageObject",
					"@id": aboutUsImageId,
					contentUrl: `${SITE_ORIGIN}${aboutUsImagePath}`,
					width: 1200,
					height: 630,
					caption: "A painter steps back from a house to inspect several paint inconsistencies from a wider perspective.",
				},
				{
					"@type": "AboutPage",
					"@id": `${aboutUsUrl}#webpage`,
					url: aboutUsUrl,
					name: "About 3Back | The Team Execution Company",
					description: aboutUsDescription,
					isPartOf: { "@id": websiteId },
					mainEntity: { "@id": organizationId },
					primaryImageOfPage: { "@id": aboutUsImageId },
				},
			],
		},
	},
	"/team/doug-shimp": {
		status: "complete",
		path: douglasShimpPath,
		title: "Douglas Shimp | 3Back",
		description: "Douglas Shimp, founder of 3Back, writes and teaches about Operational Grip, leadership, organizational effectiveness and team execution.",
		indexability: "index, follow",
		social: {
			title: "Douglas Shimp | 3Back",
			description: "Douglas Shimp, founder of 3Back, writes and teaches about Operational Grip, leadership, organizational effectiveness and team execution.",
			type: "website",
		},
		structuredData: {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "ProfilePage",
					"@id": `${douglasShimpUrl}#webpage`,
					url: douglasShimpUrl,
					name: "Douglas Shimp | 3Back",
					description: "Douglas Shimp, founder of 3Back, writes and teaches about Operational Grip, leadership, organizational effectiveness and team execution.",
					isPartOf: { "@id": websiteId },
					mainEntity: { "@id": douglasShimpPersonId },
					relatedLink: [douglasShimpLinkedInUrl, douglasShimpSubstackUrl],
				},
				{
					"@type": "Person",
					"@id": douglasShimpPersonId,
					name: "Douglas Shimp",
					alternateName: "Doug Shimp",
					url: douglasShimpUrl,
					jobTitle: "Senior Agility Instructor",
					worksFor: { "@id": organizationId },
					sameAs: [douglasShimpLinkedInUrl],
				},
				{
					"@type": "Blog",
					"@id": `${douglasShimpSubstackUrl}#publication`,
					url: douglasShimpSubstackUrl,
					author: { "@id": douglasShimpPersonId },
				},
			],
		},
	},
	"/team/dan-rawsthorne": { status: "complete", path: "/team/dan-rawsthorne", title: "Dan Rawsthorne | 3Back", description: "Dan Rawsthorne, Chief Scientist at 3Back. Mathematics, military systems experience, and long practice helping organizations improve how work gets done.", indexability: "index, follow", social: { title: "Dan Rawsthorne | 3Back", description: "Dan Rawsthorne, Chief Scientist at 3Back. Mathematics, military systems experience, and long practice helping organizations improve how work gets done.", type: "website" } },
	"/team/marcelo-lopez-jr": { status: "complete", path: "/team/marcelo-lopez-jr", title: "Marcelo Lopez Jr. | 3Back", description: "Marcelo Lopez Jr., instructor at 3Back. Three decades in regulated product development and bilingual delivery of practical team methods.", indexability: "index, follow", social: { title: "Marcelo Lopez Jr. | 3Back", description: "Marcelo Lopez Jr., instructor at 3Back. Three decades in regulated product development and bilingual delivery of practical team methods.", type: "website" } },
	"/team/aj-biddles": { status: "complete", path: "/team/aj-biddles", title: "AJ Biddles | 3Back", description: "AJ Biddles, instructor at 3Back. Developer and craftsman focused on clean code, fast feedback, and how teams build software.", indexability: "index, follow", social: { title: "AJ Biddles | 3Back", description: "AJ Biddles, instructor at 3Back. Developer and craftsman focused on clean code, fast feedback, and how teams build software.", type: "website" } },
	"/team/jan-beaver": { status: "complete", path: "/team/jan-beaver", title: "Jan Beaver | 3Back", description: "Jan Beaver, PhD, instructor at 3Back. Twenty-five years across development, QA, and leadership helping teams become effective and self-sustaining.", indexability: "index, follow", social: { title: "Jan Beaver | 3Back", description: "Jan Beaver, PhD, instructor at 3Back. Twenty-five years across development, QA, and leadership helping teams become effective and self-sustaining.", type: "website" } },
	"/team/marc-applebaum": { status: "complete", path: "/team/marc-applebaum", title: "Marc Applebaum | 3Back", description: "Marc Applebaum, instructor at 3Back. Executive coaching and psychological research applied to leadership and the practical difficulties of change.", indexability: "index, follow", social: { title: "Marc Applebaum | 3Back", description: "Marc Applebaum, instructor at 3Back. Executive coaching and psychological research applied to leadership and the practical difficulties of change.", type: "website" } },
	"/contact": {
		status: "complete",
		path: "/contact",
		title: "Start a Conversation | 3Back",
		description: "Contact 3Back about an observable execution problem or a bounded place to begin.",
		indexability: "index, follow",
		social: {
			title: "Start a Conversation | 3Back",
			description: "Contact 3Back about an observable execution problem or a bounded place to begin.",
			type: "website",
		},
	},
	"/tales-of-the-grip": {
		status: "complete",
		path: "/tales-of-the-grip",
		title: "Tales of the Grip | 3Back",
		description: "Tales of the Grip. A recurring editorial cartoon about organizational execution.",
		indexability: "index, follow",
		social: {
			title: "Tales of the Grip | 3Back",
			description: "Tales of the Grip. A recurring editorial cartoon about organizational execution.",
			type: "website",
			image: {
				src: "/social/tales-of-the-grip/tales-of-the-grip.png",
				width: 1200,
				height: 630,
				type: "image/png",
				alt: "Tales of the Grip collection cover with an illustrated workplace cartoon and the 3Back series title.",
			},
		},
	},
	"/tales-of-the-grip/collection": {
		status: "complete",
		path: "/tales-of-the-grip/collection",
		title: "Collection | Tales of the Grip",
		description: "A quick reference to every published Tales of the Grip strip.",
		indexability: "noindex, nofollow",
		social: {
			title: "Collection | Tales of the Grip",
			description: "A quick reference to every published Tales of the Grip strip.",
			type: "website",
		},
	},
	...Object.fromEntries(publishedTalesStrips.map((strip) => [strip.path, {
		status: "complete",
		path: strip.path,
		title: `${strip.title} | Tales of the Grip`,
		description: strip.seoDescription,
		indexability: "index, follow",
		social: {
			title: `${strip.title} | Tales of the Grip`,
			description: strip.seoDescription,
			type: "website",
			image: { ...strip.socialImage, alt: strip.imageAlt },
		},
	}])),
	"/tales-of-the-grip/single-focus": {
		status: "complete",
		path: "/tales-of-the-grip/single-focus",
		title: "Single Focus | Tales of the Grip",
		description: "Single Focus. An early Tales of the Grip sample.",
		indexability: "noindex, nofollow",
		social: {
			title: "Single Focus | Tales of the Grip",
			description: "Single Focus. An early Tales of the Grip sample.",
			type: "website",
		},
	},
	"/grip-check": {
		status: "complete",
		path: "/grip-check",
		title: "Grip Check | 3Back",
		description: "7-minute directional screening of operating conditions. 20 questions. Immediate Grip Score.",
		indexability: "index, follow",
		social: {
			title: "Grip Check | 3Back",
			description: "7-minute directional screening of operating conditions. 20 questions. Immediate Grip Score.",
			type: "website",
			image: {
				src: "/social/grip-check.jpg",
				alt: "A clipboard with a short five-line checklist on a worktable.",
				width: 1200,
				height: 630,
				type: "image/jpeg",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: [
				["What is Grip Check?", "Grip Check is a short directional screening of how execution holds under changing demand. It takes about 7 minutes and covers five dimensions of operational grip."],
				["What do I get when I finish?", "You get a composite score and scores for each dimension, with a simple strong / moderate / weak reading. That is a starting snapshot, not a diagnosis. You can also request a 30-minute interpretation and debrief."],
				["Is this a diagnosis?", "No. Grip Check is a screening. It points to where grip may be present and where it may be under strain. It does not prescribe a program or guarantee an outcome."],
				["How should I answer?", "Answer from the organization you can observe. Not the official story. Not a team you do not work in."],
				["What happens if I ask for the 30-minute review?", "After you submit your results, 3Back receives your scores and context. We use that to prepare a short conversation focused on interpretation, not a pitch. If you only want the scores emailed, choose that option instead."],
			].map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
		},
	},
	"/grip-check/results": {
		status: "complete",
		path: "/grip-check/results",
		title: "Grip Check Results | 3Back",
		description: "Your Grip Check results.",
		indexability: "noindex, nofollow",
		social: { title: "Grip Check Results | 3Back", description: "Your Grip Check results.", type: "website" },
	},
	"/grip-check/take": {
		status: "complete",
		path: "/grip-check/take",
		title: "Grip Check | 3Back",
		description: "Grip Check questionnaire.",
		indexability: "noindex, nofollow",
		social: { title: "Grip Check | 3Back", description: "Grip Check questionnaire.", type: "website" },
	},
	"/ideas": {
		status: "complete",
		path: "/ideas",
		title: "Ideas | 3Back",
		description: "Articles and books on organizational execution, human judgment, and Operational Grip.",
		indexability: "index, follow",
		social: {
			title: "Ideas | 3Back",
			description: "Articles and books on organizational execution, human judgment, and Operational Grip.",
			type: "website",
			image: {
				src: "/social/ideas.jpg",
				alt: "Editorial still life showing paper, a charcoal book, and a video frame on a warm background.",
				width: 1168,
				height: 784,
				type: "image/jpeg",
			},
		},
	},
	"/ideas/certification-is-not-capability": {
		status: "complete",
		path: "/ideas/certification-is-not-capability",
		title: "Certification Is Not Capability | 3Back",
		description: "Certification is not evidence of professional capability. Training can start the work. The domain has to finish it.",
		indexability: "index, follow",
		social: {
			title: "Certification Is Not Capability | 3Back",
			description: "Certification is not evidence of professional capability. Training can start the work. The domain has to finish it.",
			type: "article",
			image: {
				src: "/social/certification-is-not-capability.jpg",
				alt: "A man in a lab coat labeled I AM CERTIFIED opens a gated enclosure of lions with a keycard.",
				width: 1200,
				height: 630,
				type: "image/jpeg",
			},
		},
	},
	"/ideas/the-shortage-that-cannot-hide": {
		status: "complete",
		path: "/ideas/the-shortage-that-cannot-hide",
		title: "The Shortage That Cannot Hide | 3Back",
		description: "The skilled-trades shortage makes missing capability visible. Knowledge work can hide the same deficit until it becomes infrastructure.",
		indexability: "index, follow",
		social: {
			title: "The Shortage That Cannot Hide | 3Back",
			description: "The skilled-trades shortage makes missing capability visible. Knowledge work can hide the same deficit until it becomes infrastructure.",
			type: "article",
			image: {
				src: "/social/the-shortage-that-cannot-hide.jpg",
				alt: "A technician kneels at a server rack and seats an orange cable under a dense overhead run of labeled cables, including a tag that reads DO NOT UNPLUG.",
				width: 1200,
				height: 630,
				type: "image/jpeg",
			},
		},
	},
	"/building-domain-expertise": {
		status: "stub",
		path: "/building-domain-expertise",
		title: "Building Domain Expertise | 3Back",
		description: "A post is coming.",
		indexability: "noindex, nofollow",
		social: {
			title: "Building Domain Expertise | 3Back",
			description: "A post is coming.",
			type: "website",
		},
		missingWork: ["Post content", "Approved complete-page metadata"],
	},
	"/why-domain-expertise-matters": {
		status: "complete",
		path: "/why-domain-expertise-matters",
		title: "Why Domain Expertise Matters | 3Back",
		description: "A credential does not transfer into the work. Expertise in the domain cannot be conferred by an outside body. ROI is measured in grip, not attendance.",
		indexability: "index, follow",
		social: {
			title: "Why Domain Expertise Matters | 3Back",
			description: "A credential does not transfer into the work. Expertise in the domain cannot be conferred by an outside body. ROI is measured in grip, not attendance.",
			type: "website",
		},
	},
	"/papers/scaling": {
		status: "stub",
		path: "/papers/scaling",
		title: "Scaling | 3Back",
		description: "Scaling paper from 3Back. In preparation.",
		indexability: "noindex, nofollow",
		social: {
			title: "Scaling | 3Back",
			description: "Scaling paper from 3Back. In preparation.",
			type: "website",
		},
		missingWork: ["Full paper excerpt and body", "Optional gate/form", "Complete-page metadata and indexability when ready"],
	},
	"/scrum-alliance-courses-faq": {
		status: "complete",
		path: "/scrum-alliance-courses-faq",
		title: "Scrum Alliance Courses FAQ | 3Back",
		description: "Frequently asked questions about 3Back’s Scrum Alliance® courses, including logistics, payment, and certification.",
		indexability: "index, follow",
		social: {
			title: "Scrum Alliance Courses FAQ | 3Back",
			description: "Frequently asked questions about 3Back’s Scrum Alliance® courses, including logistics, payment, and certification.",
			type: "website",
		},
	},
	"/scrum-101": {
		status: "complete",
		path: "/scrum-101",
		title: "Scrum 101: A Pocket Guide | 3Back",
		description: "How 3Back taught Scrum prior to 2024. Download the pocket guide. This is historical reference, not current operating doctrine.",
		indexability: "index, follow",
		social: {
			title: "Scrum 101: A Pocket Guide | 3Back",
			description: "How 3Back taught Scrum prior to 2024. Download the pocket guide. This is historical reference, not current operating doctrine.",
			type: "website",
		},
	},
	"/courses": {
		status: "complete",
		path: "/courses",
		title: "Courses | 3Back",
		description: "Private and hybrid credential courses. Request private delivery or choose hybrid options.",
		indexability: "index, follow",
		social: {
			title: "Courses | 3Back",
			description: "Private and hybrid credential courses. Request private delivery or choose hybrid options.",
			type: "website",
		},
	},
	"/certified-scrummaster-training": {
		status: "complete",
		path: "/certified-scrummaster-training",
		title: "Certified ScrumMaster® Training | 3Back",
		description: "Official Certified ScrumMaster® course from trainers who have delivered this work from the days of inception. Private and open options. Study Guide, practice exams, and LMS included. 25,000+ students.",
		indexability: "index, follow",
		social: {
			title: "Certified ScrumMaster® Training | 3Back",
			description: "Official Certified ScrumMaster® course from trainers who have delivered this work from the days of inception. Private and open options. Study Guide, practice exams, and LMS included. 25,000+ students.",
			type: "website",
		},
		structuredData: {
			"@context": "https://schema.org",
			"@type": "Course",
			name: "Certified ScrumMaster® Training",
			description: "Official Certified ScrumMaster® course from trainers who have delivered this work from the days of inception. Private and open options. Study Guide, practice exams, and LMS included.",
			provider: { "@type": "Organization", name: "3Back", url: `${SITE_ORIGIN}/` },
			offers: [
				{ "@type": "Offer", name: "Private training", url: `${SITE_ORIGIN}/contact/`, description: "Private onsite or virtual Certified ScrumMaster® training." },
				{ "@type": "Offer", name: "Open enrollment", url: `${SITE_ORIGIN}/events`, description: "Open enrollment seats are available through scheduled events." },
			],
		},
	},
"/certified-scrum-product-owner-training": {
		status: "complete",
		path: "/certified-scrum-product-owner-training",
		title: "Certified Scrum Product Owner® Training | 3Back",
		description: "Official Certified Scrum Product Owner® course from trainers who have delivered this work from the founding era of the Scrum Alliance®. Private and open options. Materials and membership included. 25,000+ students.",
		indexability: "index, follow",
		social: {
			title: "Certified Scrum Product Owner® Training | 3Back",
			description: "Official Certified Scrum Product Owner® course from trainers who have delivered this work from the founding era of the Scrum Alliance®. Private and open options. Materials and membership included. 25,000+ students.",
			type: "website",
		},
		structuredData: {
			"@context": "https://schema.org",
			"@type": "Course",
			name: "Certified Scrum Product Owner® Training",
			description: "Official Certified Scrum Product Owner® course from trainers who have delivered this work from the founding era of the Scrum Alliance®. Private and open options. Materials and membership included.",
			provider: { "@type": "Organization", name: "3Back", url: `${SITE_ORIGIN}/` },
			offers: [
				{ "@type": "Offer", name: "Private training", url: `${SITE_ORIGIN}/contact/`, description: "Private onsite or virtual Certified Scrum Product Owner® training." },
				{ "@type": "Offer", name: "Open enrollment", url: `${SITE_ORIGIN}/events`, description: "Open enrollment seats are available through scheduled events." },
			],
		},
	},
	"/courses/rsm-1": courseStub("/courses/rsm-1", "Recognized Scrum Master 1"),
	"/courses/rpo-3": courseStub("/courses/rpo-3", "Recognized Product Owner 3"),
	"/training/recognized-scrum-guide": {
		status: "complete",
		path: "/training/recognized-scrum-guide",
		title: "Recognized Scrum Guide | 3Back",
		description: "A 3Back program that attests depth in one domain and leads to the Recognized Scrum Guide mark. Courses plus interviews through time. Not an empty credential.",
		indexability: "index, follow",
		productionRobots: "index, follow, max-image-preview:large, max-snippet:-1",
		social: {
			title: "Recognized Scrum Guide | 3Back",
			description: "A 3Back program that attests depth in one domain and leads to the Recognized Scrum Guide mark. Courses plus interviews through time. Not an empty credential.",
			type: "website",
		},
	},
	"/courses/kmp-1": courseStub("/courses/kmp-1", "KMP I: Kanban Systems Design"),
	"/courses/kmp-2": courseStub("/courses/kmp-2", "KMP II: Kanban Management Professional"),
	"/courses/scrum-better-with-kanban": {
		status: "complete",
		path: "/courses/scrum-better-with-kanban",
		title: "Scrum Better with Kanban Training | 3Back",
		description: "Live 8-hour course. Improve Scrum with Kanban practices and evolutionary change. Earn Scrum Kanban Practitioner from Kanban University and the Scrum Better with Kanban microcredential from Scrum Alliance.",
		indexability: "index, follow",
		social: {
			title: "Scrum Better with Kanban Training",
			description: "Live 8-hour course. Improve Scrum with Kanban practices and evolutionary change. Earn Scrum Kanban Practitioner from Kanban University and the Scrum Better with Kanban microcredential from Scrum Alliance.",
			type: "website",
			image: {
				src: "/social/scrum-better-with-kanban.png",
				alt: "Scrum Kanban Practitioner and Scrum Better with Kanban microcredential badges stacked on a warm paper background.",
				width: 1200,
				height: 630,
				type: "image/png",
			},
		},
		structuredData: {
			"@context": "https://schema.org",
			"@type": "Course",
			name: "Scrum Better with Kanban Training",
			description: "Live 8-hour course. Improve Scrum with Kanban practices and evolutionary change. Earn Scrum Kanban Practitioner from Kanban University and the Scrum Better with Kanban microcredential from Scrum Alliance.",
			url: `${SITE_ORIGIN}/courses/scrum-better-with-kanban`,
			provider: { "@type": "Organization", name: "3Back", url: `${SITE_ORIGIN}/` },
			timeRequired: "PT8H",
			offers: [
				{ "@type": "Offer", name: "Private training", url: `${SITE_ORIGIN}/courses/scrum-better-with-kanban#private-course-request`, description: "Private onsite or virtual Scrum Better with Kanban training." },
				{ "@type": "Offer", name: "Open enrollment", url: `${SITE_ORIGIN}/events`, description: "Open enrollment is available through scheduled events." },
			],
		},
	},
	"/courses/scrum-for-teams": {
		status: "complete",
		path: "/courses/scrum-for-teams",
		title: "Scrum for Teams | 3Back",
		description: "3Back’s original private course, taught since 2004. Fitted to this organization and this application. Grounded in Exploring Scrum: The Fundamentals.",
		indexability: "index, follow",
		social: {
			title: "Scrum for Teams | 3Back",
			description: "3Back’s original private course, taught since 2004. Fitted to this organization and this application. Grounded in Exploring Scrum: The Fundamentals.",
			type: "website",
		},
		structuredData: {
			"@context": "https://schema.org",
			"@type": "Course",
			name: "Scrum for Teams",
			description: "3Back’s original private course, taught since 2004. Fitted to this organization and this application. Grounded in Exploring Scrum: The Fundamentals.",
			url: `${SITE_ORIGIN}/courses/scrum-for-teams`,
			provider: { "@type": "Organization", name: "3Back", url: `${SITE_ORIGIN}/` },
		},
	},
	"/live-events": {
		status: "stub",
		path: "/live-events",
		title: "Live Events | 3Back",
		description: "Live Events information will be available here.",
		indexability: "noindex, nofollow",
		social: {
			title: "Live Events | 3Back",
			description: "Live Events information will be available here.",
			type: "website",
		},
		missingWork: ["Current event details", "Event schedule", "Appropriate event structured data", "Approved complete-page metadata"],
	},
});

/** @param {`/courses/${string}`} path @param {string} name @returns {SeoMetadata} */
function courseStub(path, name) {
	return {
		status: "stub",
		path,
		title: `STUB: ${name} | 3Back`,
		description: `${name}. Full page coming next.`,
		indexability: "noindex, nofollow",
		social: { title: `STUB: ${name} | 3Back`, description: `${name}. Full page coming next.`, type: "website" },
		missingWork: ["Complete course page content", "Approved complete-page metadata"],
	};
}

/** @param {string | undefined} environment */
export function isProductionSeoEnvironment(environment) {
	return environment === PRODUCTION_SEO_ENVIRONMENT;
}

/** @param {string} pathname */
export function normalizePath(pathname) {
	if (pathname === "/") return "/";
	return pathname.replace(/\/+$/, "");
}

/** @param {string} pathname */
export function canonicalUrl(pathname) {
	const normalizedPath = normalizePath(pathname);
	if (normalizedPath === "/scrum-dictionary" || normalizedPath.startsWith("/scrum-dictionary/")) return `${SITE_ORIGIN}${normalizedPath}/`;
	if (normalizedPath === "/training/scaling-scrum-with-scrum" || normalizedPath === "/training/recognized-scrum-guide" || normalizedPath === "/training/scrum-mastering-1" || normalizedPath === "/training/scrum-mastering-2" || normalizedPath === "/training/scrum-mastering-3" || normalizedPath === "/training/product-ownership-1" || normalizedPath === "/training/product-ownership-2" || normalizedPath === "/training/product-ownership-3") return `${SITE_ORIGIN}${normalizedPath}/`;
	return pathname === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${pathname}`;
}
