// Vector pieces redrawn from Stelau's RFC 10100 study sheets. Colours are CSS variables,
// so that every drawing follows the light and dark themes (see StatusScene.astro).
const O='stroke="var(--o)" stroke-linejoin="round" stroke-linecap="round"';
const S=`${O} stroke-width="1.3"`;
const T=`${O} stroke-width="1.1"`;

export const at=(x:number,y:number,content:string,scale=1,rotate=0)=>`<g transform="translate(${x} ${y})${rotate?` rotate(${rotate})`:''}${scale!==1?` scale(${scale})`:''}">${content}</g>`;
export const flip=(x:number,y:number,content:string,scale=1)=>`<g transform="translate(${x} ${y}) scale(${-scale} ${scale})">${content}</g>`;
export const halo=(x:number,y:number,rx:number,ry:number)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#tsl-halo)"/>`;
export const defs=`<defs><radialGradient id="tsl-halo"><stop offset=".35" class="tsl-halo-a"/><stop offset="1" class="tsl-halo-b"/></radialGradient></defs>`;

// --- Steps -----------------------------------------------------------------
// The player toggles `is-on` for data-show and rewrites the transform of data-at.
const includes=(steps:number[],step:number)=>steps.includes(step);
export const show=(steps:number[],content:string,delay=0)=>`<g class="tsl-show${includes(steps,1)?' is-on':''}" data-show="${steps.join(' ')}"${delay?` style="--d:${delay}s"`:''}>${content}</g>`;
export type Place=[x:number,y:number,scale?:number];
export const move=(places:Record<number,Place>,content:string,delay=0)=>{
 const css=Object.fromEntries(Object.entries(places).map(([step,[x,y,s=1]])=>[step,`translate(${x}px,${y}px) scale(${s})`]));
 const first=css[Math.min(...Object.keys(css).map(Number))];
 return `<g class="tsl-move" data-at='${JSON.stringify(css)}' style="transform:${first}${delay?`;--d:${delay}s`:''}">${content}</g>`;
};

// --- Text and arrows ---------------------------------------------------------
export const text=(x:number,y:number,value:string,cls='tsl-label',anchor:'start'|'middle'|'end'='middle')=>`<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${value}</text>`;
export function arrow(d:string,tip:[x:number,y:number,angle:number],cls=''){
 return `<path d="${d}" class="tsl-flow ${cls}"/><path d="M0 0L-11 5.3L-11-5.3Z" class="tsl-tip ${cls}" transform="translate(${tip[0]} ${tip[1]}) rotate(${tip[2]})"/>`;
}

// --- Objects -----------------------------------------------------------------
export const card=(color='var(--teal)')=>`<rect width="78" height="50" rx="5" fill="var(--sheet)" ${S}/><path d="M0 12V5Q0 0 5 0H73Q78 0 78 5V12Z" fill="${color}" ${S}/><rect x="6" y="17" width="18" height="23" fill="var(--tint)" ${T}/><circle cx="15" cy="25.5" r="4.2" fill="var(--navy)"/><path d="M8 39.6C8 32 11 31 15 31S22 32 22 39.6Z" fill="var(--navy)"/><path d="M31 21H67M31 28H59M31 35H71" stroke="var(--ink2)" stroke-width="2" stroke-linecap="round"/><rect x="60" y="38" width="11" height="7" rx="1.5" fill="var(--cream)" ${T}/>`;
export const tag=(label:string,width=16+label.length*8.2)=>`<path d="M0 0L8-11H${width+4}V11H8Z" fill="var(--cream)" ${S}/><circle cx="8.5" r="2.4" fill="var(--sheet)" ${T}/><text x="${(width+16)/2}" y="4.8" class="tsl-tag" text-anchor="middle">${label}</text>`;
export const cell=(value:string,on:boolean,w=36,h=42,cls='tsl-bit')=>`<rect width="${w}" height="${h}" fill="var(--${on?'orange':'sheet'})" ${T}/>${value?`<text x="${w/2}" y="${h/2+7}" class="${cls}" text-anchor="middle">${value}</text>`:''}`;
export const seal=(scale=1)=>at(0,0,`<path d="M-5.4 7.2L-9.6 21L-3 17.4L0 21.6L3 17.4L9.6 21L5.4 7.2Z" fill="var(--rust)" ${S}/><path d="M12 0L10.1 2.3L10.8 5.2L8.1 6.4L7.5 9.4L4.5 9.3L2.7 11.7L0 10.3L-2.7 11.7L-4.5 9.3L-7.5 9.4L-8.1 6.4L-10.8 5.2L-10.1 2.3L-12 0L-10.1-2.3L-10.8-5.2L-8.1-6.4L-7.5-9.4L-4.5-9.3L-2.7-11.7L0-10.3L2.7-11.7L4.5-9.3L7.5-9.4L8.1-6.4L10.8-5.2L10.1-2.3Z" fill="var(--orange)" ${S}/><circle r="7.9" fill="none" stroke="#fff" stroke-width="1.1"/><path d="M-3.8 0L-.7 3.4L4.3-3.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,scale);
export const sheet=(w:number,h:number,fold=15)=>`<path d="M0 0H${w-fold}L${w} ${fold}V${h}H0Z" fill="var(--sheet)" ${S}/><path d="M${w-fold} 0V${fold}H${w}Z" fill="var(--tint)" ${S}/>`;
/** The signed Status List Token: a grid of statuses under a seal. */
export function list(w=68,h=84,rows=5){
 const c=(w-16)/8,on=new Set([0,4,13,18,30,33,38]);
 const cells=Array.from({length:rows*8},(_,i)=>`<rect x="${8+i%8*c}" y="${24+Math.floor(i/8)*c}" width="${c}" height="${c}" fill="var(--${on.has(i)?'orange':'sheet'})" stroke="var(--o)" stroke-width=".7"/>`).join('');
 return `${sheet(w,h)}<rect x="8" y="9" width="${w-29}" height="8" fill="var(--teal)"/>${cells}<path d="M8 ${h-11}H${w/2}" stroke="var(--ink2)" stroke-width="1.6" stroke-linecap="round"/>${at(w-17,h-17,seal())}`;
}
export const server=()=>[0,1,2,3].map(i=>`<rect x="-31" y="${-24-24*i}" width="62" height="21" rx="2.5" fill="var(--${i%2?'tint':'sheet'})" ${S}/><circle cx="-22" cy="${-13.5-24*i}" r="2.6" fill="var(--teal)" ${T}/><circle cx="-13" cy="${-13.5-24*i}" r="2.6" fill="var(--orange)" ${T}/><path d="M7 ${-18-24*i}v9m5-9v9m5-9v9m5-9v9" stroke="var(--ink2)" stroke-width="1.6" stroke-linecap="round"/>`).join('')+'<rect x="-35" y="-3" width="70" height="4" fill="var(--navy)"/>';
export const building=()=>`<path d="M-50-6H50V0H-50ZM-45-12H45V-6H-45Z" fill="var(--tint)" ${S}/><rect x="-41" y="-58" width="82" height="46" fill="var(--mint)" ${S}/>${[-35,-15.4,4.2,23.8].map(x=>`<rect x="${x}" y="-56" width="8" height="44" fill="var(--sheet)" ${T}/>`).join('')}<rect x="-7" y="-38" width="14" height="26" fill="var(--navy)" ${T}/><rect x="-45" y="-64" width="90" height="6" fill="var(--sheet)" ${S}/><path d="M-50-64L0-88L50-64Z" fill="var(--sheet)" ${S}/><circle cy="-73" r="5" fill="var(--orange)" ${T}/><path d="M0-88V-108" stroke="var(--flow)" stroke-width="1.5"/><path d="M0-108L20-103L0-97Z" fill="var(--orange)" ${S}/>`;
export const lens=(r=18)=>`<path d="M${r*.79} ${r*.79}L${r*1.48} ${r*1.48}" stroke="var(--o)" stroke-width="8.4" stroke-linecap="round"/><path d="M${r*.79} ${r*.79}L${r*1.48} ${r*1.48}" stroke="var(--orange)" stroke-width="6" stroke-linecap="round"/><circle r="${r}" fill="var(--tint)" fill-opacity=".16" stroke="var(--o)" stroke-width="3.4"/><circle r="${r}" fill="none" stroke="var(--sky)" stroke-width="1.3"/>`;
export const key=()=>`<path d="M9-3H34V5H30V1H26V6H22V3H9" fill="var(--orange)" ${S}/><circle r="10" fill="var(--orange)" ${S}/><circle cx="-2" r="3.6" fill="var(--sheet)" ${S}/>`;
export const clock=(hour:number,minute:number)=>`<circle r="19" fill="var(--sheet)" stroke="var(--o)" stroke-width="1.8"/>${Array.from({length:12},(_,i)=>`<path d="M13.7 0H17" stroke="var(--o)" transform="rotate(${i*30})"/>`).join('')}<path d="M0 0V-9" stroke="var(--o)" stroke-width="2.2" stroke-linecap="round" transform="rotate(${hour})"/><path d="M0 0V-13" stroke="var(--rust)" stroke-width="1.7" stroke-linecap="round" transform="rotate(${minute})"/><circle r="1.8" fill="var(--o)"/>`;
export const desk=(w=62)=>`<rect width="${w}" height="7" fill="var(--wood)" ${S}/><rect x="5" y="7" width="${w-10}" height="33" fill="var(--wood2)" ${S}/>`;
export const screen=()=>`<rect width="28" height="19" rx="2" fill="var(--sheet)" ${S}/><rect x="3" y="3" width="22" height="13" fill="var(--mint)"/><path d="M14 19V24" stroke="var(--o)" stroke-width="2"/>`;
export const stamp=()=>`<rect x="-5" y="-16" width="10" height="9" rx="2" fill="var(--cream)" ${S}/><path d="M-4-7H4L7 0H-7Z" fill="var(--orange)" ${S}/>`;
export const press=()=>`<path d="M-42-86H-34V0H-42ZM34-86H42V0H34Z" fill="var(--tint)" ${S}/><rect x="-50" y="-96" width="100" height="13" fill="var(--teal)" ${S}/><path d="M-5-83H5V-56H-5Z" fill="var(--sheet)" ${S}/><path d="M-5-76L5-80M-5-69L5-73M-5-62L5-66" ${T}/><rect x="-32" y="-56" width="64" height="9" fill="var(--teal)" ${S}/><rect x="-32" y="-19" width="64" height="9" fill="var(--teal)" ${S}/><rect x="-24" y="-10" width="48" height="10" fill="var(--sheet)" ${S}/>`;
export const tick=(cls='tsl-yes')=>`<path d="M-8 0L-2 6L8-6.5" class="${cls}"/>`;
export const cross=(cls='tsl-no')=>`<path d="M-7-7L7 7M7-7L-7 7" class="${cls}"/>`;

// --- People -------------------------------------------------------------------
const hair={
 short:'M-9-92C-11-104-5-107 1-106.5C8-106 11-101 9.2-94.5C7-99 3-100-2-99.5C-5.5-99-6-96-6.3-91Z',
 bun:'M-9-91C-10.5-103-5-106.5 1-106.5C8-106 11-101 9.2-95C6-99.5 2-100-2-99.5C-5-98.5-6-95.5-6-90.5ZM-8-101C-14-103-14-109-9-109C-5.5-109-4.5-106-5-104Z',
 long:'M-8-82C-13-90-12-105 0-106.5C10-106.5 11-99 9.4-95C7-99 3-100.5-1-99.5C-4-98.5-5-95-4.5-90C-4.5-86-4.5-83-8-82Z',
 cap:'M-9.4-96C-9.5-106-4-108 1-108C7-108 10-104 9.8-98L16-96.8L15.5-94.8L-9-94.6Z',
};
export type Hair=keyof typeof hair;
interface Person {skin:string;shirt:string;hair:Hair;tone:string;pose?:'give'|'desk'|'phone'|'look';}
const limb=(d:string,color:string,w:number)=>`<path d="${d}" fill="none" stroke="var(--o)" stroke-width="${w+2.4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export function person({skin,shirt,hair:style,tone,pose='give'}:Person){
 const back={give:['M-11-76L-14-62L-11-50',-11,-50],desk:['M-9-76L-2-60L14-56',14,-56],phone:['M-9-76L3-65L15-74',15,-74],look:['M-9-76L4-74L15-90',15,-90]}[pose] as [string,number,number];
 const front={give:['M10-76L16-63L29-66',29,-66],desk:['M10-76L16-61L25-56',25,-56],phone:['M10-76L17-67L17-78',17,-78],look:['M10-76L19-76L17-91',17,-91]}[pose] as [string,number,number];
 const hand=([,x,y]:[string,number,number])=>`<circle cx="${x}" cy="${y}" r="3.7" fill="${skin}" ${S}/>`;
 const phone=pose==='phone'?at(9,-94,`<rect width="17" height="30" rx="2.6" fill="var(--navy)" ${T}/><rect x="1.5" y="2.5" width="14" height="25" rx="1" fill="var(--sheet)"/>${at(3,5,card(),.14)}`):'';
 const scope=pose==='look'?`<rect x="10" y="-101" width="15" height="5" rx="1.5" fill="var(--navy)" ${T}/><rect x="10" y="-95.5" width="15" height="5" rx="1.5" fill="var(--navy)" ${T}/>`:'';
 return `${limb(back[0],shirt,6.4)}${hand(back)}<path d="M-9-6H-1L.5-1H-9.5ZM2-6H10L13-1H1.5Z" fill="var(--shoe)" ${S}/>${limb('M-4.6-46L-5-8','var(--jeans)',8)}${limb('M4.8-46L6-8','var(--jeans)',8)}<rect x="-3.4" y="-87" width="6.8" height="8" fill="${skin}" ${T}/><path d="M-12.5-78Q-11-82-4-83Q0-80 4-83Q11-82 12.5-78L10.6-44.5Q0-41.5-10.6-44.5Z" fill="${shirt}" ${S}/><ellipse cx=".5" cy="-94.5" rx="8.6" ry="9.6" fill="${skin}" ${S}/><path d="M9-95.5L11-92L8.8-91.4" fill="${skin}" ${T}/><circle cx="5.2" cy="-95.5" r="1.05" fill="var(--o)"/><path d="M4-88.8Q6-87.8 7.6-89" fill="none" ${T}/><path d="${hair[style]}" fill="${tone}" ${T}/>${phone}${scope}${limb(front[0],shirt,6.4)}${hand(front)}`;
}
export const issuer=(pose:Person['pose']='give')=>person({skin:'#F3CFAE',shirt:'var(--aqua)',hair:'bun',tone:'#3A2A20',pose});
export const holder=()=>person({skin:'#F3CFAE',shirt:'var(--orange)',hair:'short',tone:'#5A3A25',pose:'phone'});
export const verifier=()=>person({skin:'#D9A074',shirt:'var(--navy)',hair:'cap',tone:'var(--navy)',pose:'desk'});
export const statusIssuer=()=>person({skin:'#F3CFAE',shirt:'var(--teal)',hair:'short',tone:'#777777',pose:'desk'});
export const otherVerifier=()=>person({skin:'#8E5A3A',shirt:'var(--blue)',hair:'long',tone:'#3A2A20',pose:'desk'});

const skins=['#F3CFAE','#F0C39B','#8E5A3A','#D9A074'];
const shirts=['var(--aqua)','#C9D5DF','var(--wood)','var(--orange)','var(--blue)','var(--teal)','var(--sky)'];
const tones=['#5A3A25','#2B2B2B','#777777','#A86B3C','#3A2A20','#C9A46A'];
const styles:Hair[]=['short','bun','long'];
export const bust=(i:number)=>`<path d="M-15 0C-15-14-9-17-4-18Q0-15 4-18C9-17 15-14 15 0Z" fill="${shirts[i*3%7]}" ${S}/><rect x="-3.2" y="-24" width="6.4" height="7" fill="${skins[(i*7+(i>>2))%4]}"/><ellipse cy="-30" rx="8.4" ry="9.4" fill="${skins[(i*7+(i>>2))%4]}" ${S}/><path d="${hair[styles[i%3]]}" fill="${tones[(i*5+(i>>1))%6]}" ${T} transform="translate(0 64.5)"/>`;
