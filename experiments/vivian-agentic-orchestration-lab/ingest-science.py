"""Download five CC-BY articles using Europe's permitted REST API, never HTML crawling."""
import argparse, hashlib, json, pathlib, re, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone
ROOT = pathlib.Path(__file__).resolve().parent
IDS = ['PMC3812051','PMC3886731','PMC5480810','PMC6657818','PMC4792175']
def text(node):
    return re.sub(r'\s+', ' ', ''.join(node.itertext())).strip() if node is not None else ''
def sha(data): return hashlib.sha256(data).hexdigest()
def main():
    args=argparse.ArgumentParser();args.add_argument('--download',action='store_true');a=args.parse_args()
    articles=[];passages=[]
    for pmcid in IDS:
        url=f'https://www.ebi.ac.uk/europepmc/webservices/rest/{pmcid}/fullTextXML'
        cache=ROOT/'.cache'/f'{pmcid}.xml'
        if not cache.exists():
            if not a.download: raise RuntimeError('Missing cache; explicitly use --download: '+pmcid)
            with urllib.request.urlopen(url,timeout=30) as response: cache.write_bytes(response.read())
        raw=cache.read_bytes();r=ET.fromstring(raw);meta=r.find('./front/article-meta')
        license_node=meta.find('./permissions/license');license_text=text(license_node)
        # Fail closed: OA access alone is insufficient; exclude NC, ND and unlicensed material.
        if not ('Creative Commons Attribution' in license_text or 'creativecommons.org/licenses/by/' in ET.tostring(license_node,encoding='unicode')): raise RuntimeError('No explicit CC-BY '+pmcid)
        if re.search(r'NonCommercial|NoDerivatives|by-nc|by-nd',ET.tostring(license_node,encoding='unicode'),re.I): raise RuntimeError('Restricted licence '+pmcid)
        links=[v for n in license_node.iter() for k,v in n.attrib.items() if k.endswith('href')]
        licence_url=next((v for v in links if 'creativecommons.org/licenses/by/' in v),None)
        title=text(meta.find('./title-group/article-title'))
        identifiers={e.get('pub-id-type'):text(e) for e in meta.findall('./article-id')}
        dates=[{'type':d.get('pub-type') or d.get('publication-format'),'year':text(d.find('year')),'month':text(d.find('month')),'day':text(d.find('day'))} for d in meta.findall('./pub-date')]
        authors=[text(n.find('given-names'))+' '+text(n.find('surname')) for n in meta.findall('./contrib-group/contrib/name')]
        article={'pmcid':pmcid,'title':title,'identifiers':identifiers,'publicationDates':dates,'authors':authors,'url':f'https://pmc.ncbi.nlm.nih.gov/articles/{pmcid}/','retrievalUrl':url,'xmlSha256':sha(raw),'copyright':text(meta.find('./permissions/copyright-statement')),'license':'CC-BY (version as linked; unspecified when absent)','licenseUrl':licence_url,'licenseText':license_text,'retrievedAt':datetime.now(timezone.utc).isoformat(),'evidenceScope':'selected abstract and full-text paragraphs, not exhaustive article content'}
        articles.append(article)
        candidates=[]
        abstract=meta.find('./abstract')
        if abstract is not None:
            for i,p in enumerate(abstract.findall('.//p')): candidates.append(('abstract',f'abstract/p[{i+1}]',text(p)))
        body=r.find('./body')
        if body is not None:
            for i,sec in enumerate(body.iter('sec')):
                heading=text(sec.find('title')) or 'Untitled section'
                # Direct paragraphs only: avoid nested duplication, references, figures and tables.
                for j,p in enumerate(sec.findall('./p')):
                    if len(text(p))>=100:candidates.append((heading,f'body/sec[{i+1}]/p[{j+1}]',text(p)))
        # At most 18 paragraphs/article, selected evenly to cover more than the opening sections.
        selected=list(range(len(candidates))) if len(candidates)<=18 else sorted(set(round(i*(len(candidates)-1)/17) for i in range(18)))
        for i in selected:
            section,location,full=candidates[i]
            # Sentence-boundary excerpts, explicitly retaining extraction/truncation provenance.
            short=full
            if len(full)>1300:
                boundary=max(full.rfind('. ',0,1300),full.rfind('; ',0,1300))
                short=full[:boundary+1] if boundary>350 else full[:1300]
            passages.append({'passageId':f'{pmcid}#p{i+1:03d}','documentId':pmcid,'collection':'science','title':title+' — '+section,'aliases':[pmcid,identifiers.get('doi',''),section],'text':short,'sourceUrl':article['url'],'section':section,'sourceLocation':location,'evidenceType':'abstract' if section=='abstract' else 'full_text','license':article['license'],'licenseUrl':licence_url,'authors':authors,'publicationDates':dates,'extraction':{'whitespaceNormalized':True,'excerpted':short!=full,'originalParagraphSha256':sha(full.encode()),'figuresAndTablesExcluded':True}})
        print(pmcid,title,len(selected),'passages',licence_url or 'explicit CC-BY text; version unspecified')
    out={'version':1,'domain':'Computational research reproducibility and data stewardship','source':'Europe PMC Open Access REST fullTextXML','termsCheckedOn':'2026-12-05','termsUrls':['https://europepmc.org/Copyright','https://europepmc.org/downloads/openaccess','https://creativecommons.org/licenses/by/4.0/'],'changes':'Selected prose excerpts; XML inline formatting removed, whitespace normalized, long paragraphs excerpted. No images/tables. No endorsement implied.','articles':articles,'passages':passages}
    target=ROOT/'data/science-corpus.v1.json'
    with target.open('x') as f:json.dump(out,f,ensure_ascii=False,indent=2);f.write('\n')
if __name__=='__main__':main()
