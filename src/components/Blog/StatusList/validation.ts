import {validate,type Scenario} from '@/lib/status-list/status-list';

export function initValidation(){
 document.querySelectorAll<HTMLElement>('[data-tsl-check]:not([data-ready])').forEach(root=>{
  root.dataset.ready='';
  const messages=JSON.parse(root.dataset.messages!) as Record<string,string>;
  const [done,failed,skipped,passed]=JSON.parse(root.dataset.words!) as string[];
  const items=[...root.querySelectorAll<HTMLElement>('[data-check]')],views=[...root.querySelectorAll<SVGGElement>('[data-view]')];
  const cases=[...root.querySelectorAll<HTMLButtonElement>('[data-case]')];
  const fail=root.querySelector('[data-view-fail]')!,verdict=root.querySelector<HTMLElement>('.check-verdict')!,message=root.querySelector('[data-verdict-text]')!;
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  let timer=0,current:Scenario='valid',started=false;
  const mark=(i:number,state:string,word='')=>{items[i].dataset.check=state;items[i].querySelector('[data-check-word]')!.textContent=word;};
  const run=(scenario:Scenario)=>{
   clearTimeout(timer);current=scenario;started=true;
   const result=validate(scenario);
   cases.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.case===scenario)));
   items.forEach((_,i)=>mark(i,'pending'));fail.classList.remove('is-on');verdict.dataset.verdict='pending';message.textContent=messages.running;
   // The drawing follows the case: which slot is read, which field disagrees, which way the sign points.
   root.querySelector<SVGGElement>('[data-lens]')!.style.transform=`translate(${59+Math.min(result.index,8.4)*26}px,96px)`;
   root.querySelector('[data-fields]')!.textContent=scenario==='other-list'?'sub ≠ uri':scenario==='list-expired'?passed:'sub = uri';
   root.querySelectorAll<SVGGElement>('[data-sign]').forEach(s=>s.classList.toggle('is-off',s.dataset.sign!==result.outcome));
   const finish=()=>{verdict.dataset.verdict=result.outcome;message.textContent=messages[scenario];};
   const step=(i:number)=>{
    views.forEach((v,n)=>v.classList.toggle('is-on',n===i));mark(i,'current');
    const settle=()=>{
     if(i===result.failedAt){mark(i,'false',failed);for(let n=i+1;n<items.length;n++)mark(n,'skipped',skipped);fail.classList.add('is-on');finish();return;}
     mark(i,'true',done);
     if(i===items.length-1)finish();else if(still.matches)step(i+1);else timer=window.setTimeout(()=>step(i+1),250);
    };
    if(still.matches)settle();else timer=window.setTimeout(settle,850);
   };
   step(0);
  };
  root.querySelectorAll<HTMLElement>('[data-tsl-interactive]').forEach(el=>{el.hidden=false;});
  cases.forEach(b=>b.addEventListener('click',()=>run(b.dataset.case as Scenario)));
  root.querySelector('[data-replay]')!.addEventListener('click',()=>run(current));
  const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){observer.disconnect();if(!started)run('valid');}},{threshold:.4});
  observer.observe(root.querySelector('.check-layout')!);
 });
}
