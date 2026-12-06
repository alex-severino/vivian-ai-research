// Hypothetical downstream consumers of one engine result; no production UI.
export function studioResponse(result){return {status:result.state.answer.status,text:result.state.answer.summary,findings:result.state.answer.findings,limitations:result.state.answer.limitations};}
export function literatureBrief(result){
 const byId=new Map(result.state.evidence.map(p=>[p.passageId,p]));
 return {...studioResponse(result),sources:[...new Set(result.state.answer.findings.flatMap(f=>f.citations.map(c=>c.passageId)))].map(id=>{const p=byId.get(id);return {passageId:id,title:p?.title,url:p?.sourceUrl,section:p?.section,evidenceType:p?.evidenceType,license:p?.license,licenseUrl:p?.licenseUrl};}),researchState:{gaps:result.state.gaps,stop:result.state.terminationReason}};
}
