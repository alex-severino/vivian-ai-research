// Run only after actual explicit decisions; a script flag is not a substitute for human consent.
import {readFileSync} from 'node:fs';
import {json,write,hash,fileHash,referenceContent} from './core.mjs';
const path=process.argv[2];if(!path)throw Error('Supply a JSON receipt containing the actual human decisions; never infer approval.');
const receipt=JSON.parse(readFileSync(path,'utf8'));
if(receipt.referenceApproval!==true||receipt.apiApproval!==true||!receipt.exactReferenceAnswer||!receipt.exactApiAnswer||!Number.isFinite(receipt.maximumUsd)||receipt.maximumUsd<=0||receipt.maximumUsd>4)throw Error('Explicit reference and new Project 3 API decisions required within proposed US$4 cap');
const approvedAt=new Date().toISOString();
const provenance={...receipt,reviewer:'Alex Severino',recordedAt:approvedAt,packetSha256:fileHash('REVIEW.md'),draftDatasetSha256:hash(json('data/benchmark.v1.json')),scope:'AI-proposed findings and selected evidence accepted by Alex; no independent exhaustive relevance/inter-rater claim'};
write('review/human-approval.v1.json',provenance);
const d=json('data/benchmark.v1.json');d.version=2;d.status='Explicitly human-approved reference proposals';d.parentSha256=hash(json('data/benchmark.v1.json'));d.reviewProvenance=provenance;
for(const q of d.questions)q.review={status:'approved',reviewer:'Alex Severino',approvedAt,hash:hash(referenceContent(q))};
write('data/benchmark.v2.json',d);
write('review/api-authorization.v1.json',{project:3,status:'approved',explicitUserApproval:true,maximumUsd:receipt.maximumUsd,approvedAt,source:'review/human-approval.v1.json',scope:'Frozen public studio/science/synthetic project passages, benchmark questions, actual generated answers, concise decisions and verification/judging fixtures; no secrets, artwork or private fixtures',includesHeldOut:true,condition:'Held-out references approved and configuration frozen before held-out inference'});
console.log('Recorded actual approvals; held-out still requires freeze.');
