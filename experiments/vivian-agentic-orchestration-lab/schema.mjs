export const object=properties=>({type:'object',additionalProperties:false,properties,required:Object.keys(properties)});
export const string={type:'string'};
export const array=items=>({type:'array',items});
export const citationSchema=object({passageId:string,excerpt:string});
export const answerSchema=object({status:{type:'string',enum:['answer','abstain','clarify','conflict']},summary:string,findings:array(object({text:string,citations:array(citationSchema)})),limitations:array(string)});
export const decisionSchema=object({action:{type:'string',enum:['research','answer','abstain','clarify']},summary:string,subgoals:array(string),gaps:array(string),calls:array(object({tool:string,arguments:object({query:string,widthPx:{type:'number'},heightPx:{type:'number'},ppi:{type:'number'}})}))});
export const verifySchema=object({units:array(object({findingIndex:{type:'integer'},claim:string,passageIds:array(string),label:{type:'string',enum:['supported','contradicted','insufficient_evidence']},reason:string}))});
export function assertSchema(value,schema,path='$'){
 if(schema.enum&&!schema.enum.includes(value))throw Error('Schema enum '+path);
 if(schema.type==='object'){
  if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Schema object '+path);
  for(const k of schema.required??[])if(!(k in value))throw Error('Schema missing '+path+'.'+k);
  if(schema.additionalProperties===false)for(const k of Object.keys(value))if(!(k in schema.properties))throw Error('Schema unknown '+path+'.'+k);
  for(const [k,s]of Object.entries(schema.properties))if(k in value)assertSchema(value[k],s,path+'.'+k);
 }else if(schema.type==='array'){
  if(!Array.isArray(value))throw Error('Schema array '+path);for(const [i,x]of value.entries())assertSchema(x,schema.items,path+'['+i+']');
 }else if(schema.type==='string'&&typeof value!=='string')throw Error('Schema string '+path);
 else if(schema.type==='number'&&(!Number.isFinite(value)))throw Error('Schema number '+path);
 else if(schema.type==='integer'&&!Number.isInteger(value))throw Error('Schema integer '+path);
 else if(schema.type==='boolean'&&typeof value!=='boolean')throw Error('Schema boolean '+path);
}
