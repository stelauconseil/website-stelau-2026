import {AGENT_KEY,OTHER_KEY,evaluate,mandate} from '@/lib/delegation-demo/mandate';

const wait=(ms:number)=>new Promise(resolve=>setTimeout(resolve,ms));

export function initDelegationLabs(){document.querySelectorAll<HTMLElement>('[data-delegation-lab]').forEach(init);}

function init(root:HTMLElement){
 const q=<T extends HTMLElement>(selector:string)=>root.querySelector<T>(selector)!;
 const messages:Record<string,string>=JSON.parse(root.dataset.messages!);
 const amount=q<HTMLInputElement>('[data-amount]'),other=q<HTMLInputElement>('[data-other]'),revoked=q<HTMLInputElement>('[data-revoked]');
 const send=q<HTMLButtonElement>('[data-send]'),confirm=q('[data-confirm]'),verdict=q('[data-verdict]'),text=q('[data-verdict-text]'),runner=q('[data-runner]');
 const checks=[...root.querySelectorAll<HTMLElement>('[data-check]')],zones=[...root.querySelectorAll<HTMLElement>('[data-zone]')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const price=()=>root.dataset.lang==='fr'?`${amount.value} €`:`€${amount.value}`;
 // Any change starts a new run and makes the previous one stop where it is.
 let run=0;
 const say=(state:string,key:string)=>{verdict.dataset.verdict=state;text.textContent=messages[key].replace('{price}',price());};
 const reset=()=>{
  run++;send.disabled=false;confirm.hidden=true;runner.getAnimations().forEach(a=>a.cancel());
  checks.forEach(check=>{check.dataset.check='pending';check.querySelector('[data-check-status]')!.textContent='';});
  const value=Number(amount.value),zone=value<=mandate.confirmAbove?0:value<=mandate.maxAmount?1:2;
  zones.forEach((el,i)=>el.classList.toggle('is-active',i===zone));
  q('[data-price]').textContent=price();amount.setAttribute('aria-valuetext',price());
  q('[data-lab-mandate]').classList.toggle('is-revoked',revoked.checked);say('idle','ready');
 };
 send.addEventListener('click',async()=>{
  reset();const current=run;send.disabled=true;say('idle','running');
  const result=evaluate(mandate,{agentKey:other.checked?OTHER_KEY:AGENT_KEY,amount:Number(amount.value),revoked:revoked.checked});
  if(!reduced.matches){
   runner.animate([{left:'42px',opacity:0},{left:'42px',opacity:1,offset:.1},{left:'50%',opacity:1,offset:.45},{left:'50%',opacity:1,offset:.6},{left:'calc(100% - 42px)',opacity:1}],{duration:1700,easing:'ease-in-out',fill:'forwards'});
   await wait(1700);
  }
  for(const [i,ok] of result.checks.entries()){
   if(!reduced.matches)await wait(300);
   if(current!==run)return;
   checks[i].dataset.check=String(ok);checks[i].querySelector('[data-check-status]')!.textContent=` : ${ok?root.dataset.pass:root.dataset.fail}`;
  }
  const failed=result.checks.flatMap((ok,i)=>ok?[]:[i]);
  say(result.decision,result.decision!=='refused'?result.decision:failed.length>1?'many':({2:'key',3:'limit',4:'revoked'} as Record<number,string>)[failed[0]]);
  send.disabled=false;confirm.hidden=result.decision!=='confirm';
 });
 q('[data-accept]').addEventListener('click',()=>{confirm.hidden=true;say('auto','confirmed');send.focus();});
 q('[data-decline]').addEventListener('click',()=>{confirm.hidden=true;say('refused','declined');send.focus();});
 [amount,other,revoked].forEach(input=>input.addEventListener('input',reset));
 root.querySelectorAll<HTMLElement>('[data-lab-interactive]').forEach(el=>{el.hidden=false;});
 reset();
}
