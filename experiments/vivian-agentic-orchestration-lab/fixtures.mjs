// Scripted providers exercise engine mechanics. They are never described as LLM results.
export const fixturePassage={passageId:'fixture#one',documentId:'fixture',collection:'studio',title:'Authored public test fixture',aliases:[],text:'Photo Rag is 308 gsm and made from 100% cotton.'};
export const call=(tool,query)=>({tool,arguments:{query}});
export const decision=(action,calls=[],gaps=[])=>({action,summary:'Scripted fixture decision.',subgoals:['Exercise the declared control.'],gaps,calls});
export const findingAnswer=(p=fixturePassage)=>({status:'answer',summary:p.text,findings:[{text:p.text,citations:[{passageId:p.passageId,excerpt:p.text}]}],limitations:['Scripted fixture; no model quality inference.']});
export function scriptedProvider(script={}){
 let index=0;return {quote:()=>({maximumUsd:0,maximumTokens:0}),async complete(kind,input){
  const value=script[kind];let output;
  if(typeof value==='function')output=await value(input);
  else if(Array.isArray(value))output=value[Math.min(index++,value.length-1)];
  else if(value)output=value;
  else if(kind==='plan')output=input.evidence.length?decision('answer'):input.toolsCalled.length?decision('abstain'):decision('research',[call('search_all',input.question)]);
  else if(kind==='answer')output=findingAnswer(input.evidence[0]);
  else output={units:input.findings.map((f,i)=>({findingIndex:i,claim:f.text,passageIds:f.citations.map(c=>c.passageId),label:'supported',reason:'Scripted fixture, not semantic inference.'}))};
  if(kind==='plan'&&output?.calls)output={...output,calls:output.calls.map(c=>({...c,arguments:{query:'',widthPx:0,heightPx:0,ppi:0,...c.arguments}}))};
  return {output,model:'offline-scripted-fixture',costUsd:0,usage:{input_tokens:0,output_tokens:0}};
 }};
}
