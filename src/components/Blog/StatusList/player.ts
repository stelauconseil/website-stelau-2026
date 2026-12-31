// One player for every stepped drawing: it plays once when the drawing is visible, then hands over to the reader.
const READING_TIME=5200;
const PLAY='M8 5v14l11-7z',PAUSE='M7 5h4v14H7zM13 5h4v14h-4z';

export function initStatusScenes(){
 document.querySelectorAll<HTMLElement>('[data-tsl-steps]:not([data-ready])').forEach(scene=>{
  scene.dataset.ready='';
  const buttons=[...scene.querySelectorAll<HTMLButtonElement>('[data-step-select]')];
  const captions=[...scene.querySelectorAll<HTMLElement>('[data-step-caption]')];
  const shown=[...scene.querySelectorAll<SVGGElement>('[data-show]')].map(el=>({el,steps:el.dataset.show!.split(' ').map(Number)}));
  const moved=[...scene.querySelectorAll<SVGGElement>('[data-at]')].map(el=>({el,places:JSON.parse(el.dataset.at!) as Record<string,string>}));
  const toggle=scene.querySelector<HTMLButtonElement>('[data-step-toggle]')!,icon=toggle.querySelector('path')!;
  let step=1,timer=0,visible=false,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const render=()=>{
   shown.forEach(({el,steps})=>el.classList.toggle('is-on',steps.includes(step)));
   // An object stays where the last step that mentions it left it.
   moved.forEach(({el,places})=>{const known=Object.keys(places).map(Number),past=known.filter(n=>n<=step);el.style.transform=places[past.length?Math.max(...past):Math.min(...known)];});
   buttons.forEach((b,i)=>i+1===step?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
   captions.forEach((c,i)=>c.classList.toggle('is-current',i+1===step));
  };
  const sync=()=>{
   clearTimeout(timer);
   if(playing&&visible)timer=window.setTimeout(()=>{if(step<buttons.length){step++;render();}if(step===buttons.length)playing=false;sync();},READING_TIME);
   const label=playing?toggle.dataset.pause!:toggle.dataset.play!;
   toggle.setAttribute('aria-label',label);toggle.title=label;icon.setAttribute('d',playing?PAUSE:PLAY);
  };
  buttons.forEach((b,i)=>b.addEventListener('click',()=>{playing=false;step=i+1;render();sync();}));
  toggle.addEventListener('click',()=>{playing=!playing;if(playing&&step===buttons.length){step=1;render();}sync();});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.4}).observe(scene.querySelector('.tsl-stage')!);
  scene.querySelectorAll<HTMLElement>('[data-tsl-interactive]').forEach(el=>{el.hidden=false;});
  scene.classList.add('is-interactive');render();sync();
 });
}
