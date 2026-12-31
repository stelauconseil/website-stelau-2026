// Token Status List (RFC 10100), sections 4.1 and 8.3, reduced to what the article demonstrates.
export type BitSize = 1 | 2 | 4 | 8;
export interface StatusExample { bits: BitSize; statuses: readonly number[]; zlibHex: string; }

// Both worked examples come from section 4.1. The unit tests repack them and compare the bytes.
export const oneBit: StatusExample = {bits:1,statuses:[1,0,0,1,1,1,0,1,1,1,0,0,0,1,0,1],zlibHex:'78dadbb918000217015d'};
export const twoBits: StatusExample = {bits:2,statuses:[1,2,0,3,0,1,0,1,1,2,3,3],zlibHex:'78da3be9f2130003df0207'};
export const LST = 'eNrbuRgAAhcBXQ';

export function pack(statuses: readonly number[], bits: BitSize): Uint8Array {
  const bytes = new Uint8Array(Math.ceil(statuses.length * bits / 8));
  statuses.forEach((status, index) => { bytes[Math.floor(index * bits / 8)] |= status << (index * bits % 8); });
  return bytes;
}
export function locate(index: number, bits: BitSize) {
  return {byte: Math.floor(index * bits / 8), shift: index * bits % 8, mask: (1 << bits) - 1};
}
export function readStatus(bytes: Uint8Array, index: number, bits: BitSize): number {
  const {byte, shift, mask} = locate(index, bits);
  if (!Number.isInteger(index) || index < 0 || byte >= bytes.length) throw new RangeError('Index outside the Status List');
  return (bytes[byte] >> shift) & mask;
}
export const hex = (value: number) => '0x' + value.toString(16).toUpperCase().padStart(2, '0');

// Steps 0 to 7: the Referenced Token itself, then the seven steps of section 8.3.
export const scenarios = ['valid', 'revoked', 'token-expired', 'other-list', 'list-expired', 'out-of-bounds'] as const;
export type Scenario = typeof scenarios[number];
export interface Verdict { failedAt: number | null; index: number; outcome: 'valid' | 'invalid' | 'rejected' | 'unknown'; }
export function validate(scenario: Scenario): Verdict {
  const index = scenario === 'revoked' ? 0 : scenario === 'out-of-bounds' ? 16 : 1;
  if (scenario === 'token-expired') return {failedAt: 0, index, outcome: 'rejected'};
  if (scenario === 'other-list' || scenario === 'list-expired') return {failedAt: 4, index, outcome: 'unknown'};
  try { return {failedAt: null, index, outcome: readStatus(pack(oneBit.statuses, 1), index, 1) === 0 ? 'valid' : 'invalid'}; }
  catch { return {failedAt: 6, index, outcome: 'unknown'}; }
}
