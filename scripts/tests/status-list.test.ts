import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';
import {LST,hex,oneBit,pack,readStatus,twoBits,validate} from '../../src/lib/status-list/status-list.ts';

test('both examples of RFC 10100, section 4.1, give the published bytes',()=>{
 assert.deepEqual([...pack(oneBit.statuses,1)].map(hex),['0xB9','0xA3']);
 assert.deepEqual([...pack(twoBits.statuses,2)].map(hex),['0xC9','0x44','0xF9']);
});
test('the published compressed lists decompress to the same bytes',()=>{
 for(const example of [oneBit,twoBits])assert.deepEqual([...inflateSync(Buffer.from(example.zlibHex,'hex'))],[...pack(example.statuses,example.bits)]);
 assert.equal(Buffer.from(LST,'base64url').toString('hex'),oneBit.zlibHex);
});
test('every index reads back its own status, and nothing beyond the list',()=>{
 for(const {statuses,bits} of [oneBit,twoBits]){const bytes=pack(statuses,bits);statuses.forEach((s,i)=>assert.equal(readStatus(bytes,i,bits),s));assert.throws(()=>readStatus(bytes,statuses.length,bits),RangeError);}
});
test('validation stops at the first failed step',()=>{
 assert.deepEqual(validate('valid'),{failedAt:null,index:1,outcome:'valid'});
 assert.deepEqual(validate('revoked'),{failedAt:null,index:0,outcome:'invalid'});
 assert.deepEqual(validate('token-expired'),{failedAt:0,index:1,outcome:'rejected'});
 for(const s of ['other-list','list-expired'] as const)assert.deepEqual(validate(s),{failedAt:4,index:1,outcome:'unknown'});
 assert.deepEqual(validate('out-of-bounds'),{failedAt:6,index:16,outcome:'unknown'});
});
