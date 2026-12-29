// Teaching model of the checks a merchant runs on an agent request. No real cryptography:
// signatures are represented by the key identifier that produced them.
export interface Mandate {delegateKey:string;maxAmount:number;confirmAbove:number}
export interface AgentRequest {agentKey:string;amount:number;revoked:boolean}
export type Decision='auto'|'confirm'|'refused';
export interface Evaluation {checks:[boolean,boolean,boolean,boolean,boolean];decision:Decision}

export const AGENT_KEY='agent:travel#7f3a';
export const OTHER_KEY='agent:other#c09e';
export const mandate:Mandate={delegateKey:AGENT_KEY,maxAmount:900,confirmAbove:600};

/** Checks, in order: agent signature, person's signature, key binding, limits, status. */
export function evaluate(m:Mandate,r:AgentRequest):Evaluation{
 const checks:Evaluation['checks']=[true,true,r.agentKey===m.delegateKey,r.amount<=m.maxAmount,!r.revoked];
 return {checks,decision:checks.includes(false)?'refused':r.amount>m.confirmAbove?'confirm':'auto'};
}
