const KEY='visicraft.v1';
export const DEF={settings:{theme:'system',font:'default',style:'glass',density:'comfortable',motion:'normal',contrast:false,focus:true,indicators:true,three:true,lowq:false,pause:false,light:false},tests:[],saved:[],improvements:[],experiments:[],rounds:[],badges:{},design:null,fg:'#386641',bg:'#F4F1E8'};
function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');return{...structuredClone(DEF),...d,settings:{...DEF.settings,...d.settings}}}catch{return structuredClone(DEF)}}
export const S=load();
export function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
export function reset(){Object.assign(S,structuredClone(DEF));save()}
export function applySettings(){const s=S.settings,d=document.documentElement.dataset;
 const dark=s.theme==='dark'||(s.theme==='system'&&matchMedia('(prefers-color-scheme:dark)').matches);
 d.theme=dark?'dark':'light';d.font=s.font;d.style=s.style;d.density=s.density;
 d.motion=(s.light||(s.motion==='normal'&&matchMedia('(prefers-reduced-motion:reduce)').matches))?'reduced':s.motion;
 d.contrast=s.contrast?'high':'normal';d.focus=s.focus?'on':'off';d.indicators=s.indicators?'on':'off';d.light=s.light?'on':'off';
 document.querySelector('meta[name=theme-color]').content=dark?'#10131F':'#E4E8F3'}
export const threeOn=()=>S.settings.three&&!S.settings.light;
export function recordTest(fg,bg,r){const l=S.tests[S.tests.length-1];if(l&&l.fg===fg&&l.bg===bg)return false;S.tests.push({t:Date.now(),fg,bg,r:+r.toFixed(2)});save();return true}
export function score(){const l=S.tests.slice(-20);return l.length?Math.round(100*l.filter(t=>t.r>=4.5).length/l.length):null}
export const BADGES=[
 {id:'first',n:'First Test',d:'Record a contrast test',ok:()=>S.tests.length>=1},
 {id:'ten',n:'Ten Tests',d:'Record 10 contrast tests',ok:()=>S.tests.length>=10},
 {id:'aaa',n:'Gold Standard',d:'Record a pair reaching AAA (7:1)',ok:()=>S.tests.some(t=>t.r>=7)},
 {id:'fix',n:'Fixer',d:'Apply an accessible suggestion',ok:()=>S.improvements.length>=1},
 {id:'pal',n:'Palette Keeper',d:'Save 3 accessible combinations',ok:()=>S.saved.filter(c=>c.r>=4.5).length>=3},
 {id:'lab',n:'Designer',d:'Save a playground design',ok:()=>S.experiments.length>=1},
 {id:'round',n:'Learner',d:'Finish a challenge round',ok:()=>S.rounds.length>=1},
 {id:'ace',n:'Sharp Eye',d:'Score 80%+ in a round',ok:()=>S.rounds.some(r=>r.s/r.n>=.8)},
 {id:'hard',n:'Edge Case Expert',d:'Score 70%+ in a Hard round',ok:()=>S.rounds.some(r=>r.lv==='hard'&&r.s/r.n>=.7)}];
export function checkBadges(){const n=[];for(const b of BADGES)if(!S.badges[b.id]&&b.ok()){S.badges[b.id]=new Date().toISOString();n.push(b)}if(n.length)save();return n}
