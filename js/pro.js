import {I,confetti} from './fx.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export function pro(){
 const nav=$('#nav'),body=document.body,links=()=>$$('a',nav);
 const sp=$('#splash');if(sp){setTimeout(()=>{sp.classList.add('done');setTimeout(()=>sp.remove(),700)},sessionStorage.vc?150:1000);sessionStorage.vc=1}
 setTimeout(()=>body.classList.remove('nav-go'),1500);
 /* sliding active indicator */
 const ind=document.createElement('span');ind.className='ind';ind.setAttribute('aria-hidden','true');nav.prepend(ind);
 const place=()=>{const a=$('a[aria-current=page]',nav);if(!a){ind.style.opacity=0;return}const n=nav.getBoundingClientRect(),r=a.getBoundingClientRect();ind.style.cssText=`opacity:1;width:${r.width}px;height:${r.height}px;transform:translate(${r.left-n.left-nav.clientLeft}px,${r.top-n.top-nav.clientTop}px)`};
 new ResizeObserver(place).observe(nav);addEventListener('resize',place);links().forEach(a=>a.title=$('.lb',a)?.textContent||'');
 /* route progress bar + page entrance */
 const tb=document.createElement('div');tb.id='topbar';body.append(tb);
 addEventListener('hashchange',()=>{body.classList.add('nav-go');tb.classList.remove('go');void tb.offsetWidth;tb.classList.add('go');navigator.vibrate?.(8);setTimeout(()=>{place();body.classList.remove('nav-go')},900);setTimeout(place,30)});
 requestAnimationFrame(place);setTimeout(place,400);
 /* scroll polish + back to top */
 const fab=document.createElement('button');fab.className='fab glass';fab.type='button';fab.setAttribute('aria-label','Back to top');fab.innerHTML=I('arrow');fab.onclick=()=>scrollTo({top:0,behavior:'smooth'});body.append(fab);
 addEventListener('scroll',()=>{body.classList.toggle('scrolled',scrollY>8);fab.classList.toggle('show',scrollY>500)},{passive:true});
 /* swipe between pages on phones */
 let sx,sy,st;addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=e.target},{passive:true});
 addEventListener('touchend',e=>{if(!matchMedia('(max-width:767px)').matches||!st||st.closest?.('input,select,textarea,.stage,canvas,table,dialog,#cmd'))return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)<80||Math.abs(dy)>50)return;
  const L=links(),i=L.findIndex(a=>a.hasAttribute('aria-current')),n=L[i+(dx<0?1:-1)];if(n)location.hash=n.getAttribute('href')},{passive:true});
 /* command palette */
 const box=document.createElement('div');box.id='cmd';box.hidden=true;
 box.innerHTML=`<div class="cmdbox glass" role="dialog" aria-modal="true" aria-label="Command palette"><div class="cmdin">${I('search')}<input id="cmdq" placeholder="Search pages and actions" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="cmdl"><kbd>Esc</kbd></div><ul id="cmdl" role="listbox"></ul><p class="cmdft"><kbd>↑</kbd> <kbd>↓</kbd> move &nbsp; <kbd>Enter</kbd> open</p></div>`;body.append(box);
 const q=$('#cmdq',box),ul=$('#cmdl',box);let items=[],act=0,back=null;
 const all=()=>[...links().map((a,i)=>({t:'Go to '+($('.lb',a)?.textContent||''),ic:a.querySelector('svg')?.outerHTML||'',k:i+1,run:()=>location.hash=a.getAttribute('href')})),
  ...[['Switch theme','sun',()=>$('#btnTheme').click()],['Toggle 3D scenes','cube',()=>$('#btn3d').click()],['Collapse or expand sidebar','chevrons',()=>$('#col')?.click()],['Open help and shortcuts','help',()=>$('#btnHelp').click()],['Celebrate','sparkles',()=>confetti({n:140})]].map(([t,i,run])=>({t,ic:I(i),run}))];
 const draw=()=>{const w=q.value.toLowerCase().split(/\s+/).filter(Boolean);items=all().filter(x=>w.every(s=>x.t.toLowerCase().includes(s)));act=Math.min(act,Math.max(0,items.length-1));
  ul.innerHTML=items.length?items.map((x,i)=>`<li role="option" id="co${i}" aria-selected="${i===act}" data-i="${i}">${x.ic}<span>${x.t}</span>${x.k?`<kbd>${x.k}</kbd>`:''}</li>`).join(''):'<li class="mut" role="presentation">Nothing matches. Try “theme” or “contrast”.</li>';q.setAttribute('aria-activedescendant','co'+act);$('[aria-selected=true]',ul)?.scrollIntoView({block:'nearest'})};
 const open=()=>{back=document.activeElement;box.hidden=false;q.value='';act=0;draw();q.focus()},close=()=>{box.hidden=true;back?.focus?.()},run=i=>{const x=items[i];if(!x)return;close();x.run()};
 q.oninput=()=>{act=0;draw()};ul.onclick=e=>{const l=e.target.closest('li[data-i]');if(l)run(+l.dataset.i)};ul.onpointermove=e=>{const l=e.target.closest('li[data-i]');if(l&&+l.dataset.i!==act){act=+l.dataset.i;draw()}};
 box.onclick=e=>{if(e.target===box)close()};
 q.onkeydown=e=>{if(e.key==='ArrowDown'){act=(act+1)%items.length;draw();e.preventDefault()}else if(e.key==='ArrowUp'){act=(act-1+items.length)%items.length;draw();e.preventDefault()}else if(e.key==='Enter')run(act);else if(e.key==='Escape')close()};
 $('#btnCmd')?.addEventListener('click',open);
 addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();box.hidden?open():close();return}
  if(e.ctrlKey||e.metaKey||e.altKey||!box.hidden||e.target.closest?.('input,select,textarea,[contenteditable]')||document.querySelector('dialog[open]'))return;
  if(e.key==='/'){e.preventDefault();open()}else if(e.key==='?')$('#btnHelp').click();else if(/^[1-9]$/.test(e.key))links()[+e.key-1]?.click()})}
