import {test} from 'node:test';
import assert from 'node:assert/strict';
import {evaluate,mandate,AGENT_KEY,OTHER_KEY} from '../../src/lib/delegation-demo/mandate.ts';

const request={agentKey:AGENT_KEY,amount:540,revoked:false};
test('the agent buys alone up to the confirmation threshold, included',()=>{
 assert.equal(evaluate(mandate,request).decision,'auto');
 assert.equal(evaluate(mandate,{...request,amount:600}).decision,'auto');
});
test('above the threshold, the person confirms, up to the ceiling included',()=>{
 for(const amount of [601,872,900])assert.equal(evaluate(mandate,{...request,amount}).decision,'confirm');
});
test('one failed check is enough to refuse, and only that check fails',()=>{
 assert.deepEqual(evaluate(mandate,{...request,amount:901}),{checks:[true,true,true,false,true],decision:'refused'});
 assert.deepEqual(evaluate(mandate,{...request,agentKey:OTHER_KEY}),{checks:[true,true,false,true,true],decision:'refused'});
 assert.deepEqual(evaluate(mandate,{...request,revoked:true}),{checks:[true,true,true,true,false],decision:'refused'});
});
