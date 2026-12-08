#!/usr/bin/env python3
"""Deterministic publication disposition from the approved source and batch policy.
Run from package root. No semantic rewriting. Output is a technical baseline;
Codex verifies extraction fidelity and reports any source-supported corrections.
"""
import json, re, csv, hashlib, pathlib, collections
ROOT=pathlib.Path(__file__).resolve().parent.parent
R=ROOT/'recovery'
source=json.loads((R/'dictionary-candidates.json').read_text())
E=source['entries']; ids={e['id']:e for e in E}
assert len(E)==len(ids)==309
assert hashlib.sha256((ROOT/'assets'/source['metadata']['source']).read_bytes()).hexdigest()==source['metadata']['sha256']
assert len({e['slug'] for e in E})==len(E) and all(e['slug'] and e['slug']!='index' for e in E)
# Accept only exact matches and these source-verifiable title/acronym and word-wrap variants.
# This mapping is deliberately explicit, not a semantic similarity algorithm.
variants={'Story Agree- ment':'Story Agreement','Team Represent- ative':'Team Representative','People with Power':'People with Power (PwP)','Definition of Done':'Definition of Done (DoD)','eXtreme Programming':'eXtreme Programming (XP)'}
def target(q):
    t=q.get('target_id')
    if not t or t not in ids:return None
    if q['status']=='exact_candidate':return t
    if variants.get(q['raw'])==ids[t]['term']:return t
    return None
alias={}
for e in E:
    a=e.get('alias_candidate')
    if not a:continue
    t=target(a)
    # A redirect cannot discard an additional or ambiguous explicit relationship.
    if t and t!=e['id'] and len(e['see_also'])==1 and not e['compare_to'] and target(e['see_also'][0])==t and not ids[t].get('alias_candidate'):
        alias[e['id']]=t
assert all(v not in alias for v in alias.values())
base='https://3back.com/scrum-dictionary/'
meta=[]; unresolved=[]; dispositions=[]
for e in E:
    eid=e['id']; e['status']='alias' if eid in alias else 'canonical'; e['is_synonym_of']=alias.get(eid)
    e['aliases']=[ids[a]['term'] for a,t in alias.items() if t==eid]
    e['alias_ids']=[a for a,t in alias.items() if t==eid]
    # Preserve source words; initial extraction joins lines. Codex may repair verified layout artifacts only.
    e['published_definition']=e['original_definition']
    for k in ('see_also','compare_to'):
        for q in e[k]:
            t=target(q); t=alias.get(t,t)
            if t and t!=eid:
                q['target_id']=t; q['status']='resolved'
            else:
                unresolved.append({'entry_id':eid,'term':e['term'],'source_page':e['source_page'],'kind':k,'reference':q['raw'],'disposition':'retain original text without hyperlink','status':'open for improvement'})
                q['target_id']=None; q['status']='unlinked'
    if e.get('alias_candidate') and eid not in alias:
        dispositions.append({'entry_id':eid,'term':e['term'],'source_page':e['source_page'],'reason':'Keep independent source entry: additional or unresolved explicit relationship, or ambiguous target.'})
    body=e['original_definition'].split(e.get('source_reference_clause','\0'))[0].strip()
    # Safe exact-source short description; no speculative paraphrase or clipped sentences.
    summary=body if 45<=len(body)<=180 and body.endswith(('.', '!', '?')) and not re.search(r'\w+-\s+\w+',body) else f"Definition of {e['term']} in the 3Back Scrum Dictionary, with source attribution and related terms."
    e['summary']=summary
    e['canonical_path']='/scrum-dictionary/'+ids[alias.get(eid,eid)]['slug']+'/'
    if eid in alias:continue
    url=base+e['slug']+'/'
    title=e['term']+' | 3Back Scrum Dictionary'
    meta.append({'id':eid,'path':'/scrum-dictionary/'+e['slug']+'/','canonical':url,'title':title,'description':summary,'indexability':'index, follow','social':{'type':'website','title':title,'description':summary},'webpage_id':url+'#webpage','term_id':url+'#term','termset_id':base+'#termset','source_page':e['source_page'],'source_pages':e['source_pages']})
for e in E:
    e['referenced_in']=sorted({r['id'] for r in E if r['status']=='canonical' and r['id']!=e['id'] and any(q['target_id']==e['id'] for k in ('see_also','compare_to') for q in r[k])})
# Header and index metadata use approved exact strings.
for path,title,description,kind in [('','Scrum Dictionary | 3Back',"Explore 3Back's Scrum Dictionary, its history and the distinctions collected through decades of professional practice.",'WebPage'),('index/','Scrum Dictionary Index | 3Back',"Browse 3Back's Scrum Dictionary alphabetically, with direct links to definitions, related terms and synonyms.",'CollectionPage')]:
    meta.insert(0 if not path else 1,{'path':'/scrum-dictionary/'+path,'canonical':base+path,'title':title,'description':description,'indexability':'index, follow','social':{'type':'website','title':title,'description':description},'webpage_id':base+path+'#webpage','termset_id':base+'#termset','schema_type':kind})
assert len(meta)==309-len(alias)+2
assert len({m['canonical'] for m in meta})==len(meta)
assert all(q['target_id'] is None or (q['target_id'] in ids and q['target_id'] not in alias) for e in E for k in ('see_also','compare_to') for q in e[k])
redirects=[{'from':'/scrum-dictionary/'+ids[a]['slug']+'/','to':'/scrum-dictionary/'+ids[t]['slug']+'/','source_id':a,'target_id':t,'status':301} for a,t in sorted(alias.items())]
assert len({r['from'] for r in redirects})==len(redirects)
counts={'source_entries':309,'canonical_term_pages':309-len(alias),'pure_alias_redirects':len(alias),'html_routes_including_home_index':len(meta),'unlinked_reference_occurrences':len(unresolved),'retained_alias_candidates':len(dispositions)}
def write(name,data): (R/name).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
write('publication-data.json',{'metadata':dict(source['metadata'],status='approved source; technical fidelity validation pending',publication_baseline=counts),'entries':E})
write('route-metadata-manifest.json',{'counts':counts,'pages':meta,'alias_redirects':redirects,'legacy_hub_redirects':[{'from':'/scrumdictionary/','to':'/scrum-dictionary/','status':301},{'from':'/the-scrum-dictionary/','to':'/scrum-dictionary/','status':301,'condition':'verify no route conflict'}],'retained_alias_candidates':dispositions})
with (R/'unresolved-cross-references.tsv').open('w',encoding='utf-8',newline='') as f:
    w=csv.DictWriter(f,fieldnames=['entry_id','term','source_page','kind','reference','disposition','status'],delimiter='\t');w.writeheader();w.writerows(unresolved)
write('publication-counts.json',counts)
print(json.dumps(counts,indent=2))
