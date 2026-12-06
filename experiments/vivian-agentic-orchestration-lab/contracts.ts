// Standalone contracts; no production imports or framework dependency.
export type Collection='studio'|'science'|'project'|'calculation';
export type Citation={passageId:string;excerpt:string};
export type Passage={passageId:string;documentId:string;collection:Collection;title:string;text:string;sourceUrl?:string};
export type SearchInput={query:string};
export type CalculationInput={widthPx:number;heightPx:number;ppi:number};
export type ResearchCall={tool:string;arguments:SearchInput|CalculationInput};
export type ToolOutput={passages:Passage[];totalMatches:number};
export type ToolDefinition={name:string;description:string;inputSchema:object;execute:(input:SearchInput|CalculationInput,context:{signal:AbortSignal;collections:Collection[]})=>Promise<ToolOutput>};
export type Finding={text:string;citations:Citation[]};
export type ReferencedAnswer={status:'answer'|'abstain'|'clarify'|'conflict';summary:string;findings:Finding[];limitations:string[]};
export type ModelDecision={action:'research'|'answer'|'abstain'|'clarify';summary:string;subgoals:string[];gaps:string[];calls:ResearchCall[]};
