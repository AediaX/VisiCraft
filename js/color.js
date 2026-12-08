export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function hexToRgb(h){h=String(h).trim().replace('#','');if(h.length===3)h=[...h].map(c=>c+c).join('');if(!/^[0-9a-f]{6}$/i.test(h))return null;const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]}
export const rgbToHex=a=>'#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('').toUpperCase();
export function rgbToHsl([r,g,b]){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2;let h=0,s=0;if(M!==m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s*100,l*100]}
export function hslToRgb([h,s,l]){h=((h%360)+360)%360;s=clamp(s,0,100)/100;l=clamp(l,0,100)/100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return[f(0)*255,f(8)*255,f(4)*255]}
export function parseColor(s){s=String(s).trim();if(s[0]==='#'||/^[0-9a-f]{3}$|^[0-9a-f]{6}$/i.test(s))return hexToRgb(s);
 const n=(s.match(/-?\d+(\.\d+)?/g)||[]).map(Number);
 if(/^rgb/i.test(s)&&n.length>=3&&n.slice(0,3).every(v=>v>=0&&v<=255))return n.slice(0,3);
 if(/^hsl/i.test(s)&&n.length>=3&&n[1]<=100&&n[2]<=100)return hslToRgb(n.slice(0,3));return null}
const lin=c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4};
export const lum=([r,g,b])=>.2126*lin(r)+.7152*lin(g)+.0722*lin(b);
export const ratio=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
export function fix(fg,bg,t){const[h,s,l]=rgbToHsl(fg);let best=null;
 for(let L=0;L<=100;L+=.5){const c=hslToRgb([h,s,L]).map(Math.round);if(ratio(c,bg)>=t){const d=Math.abs(L-l);if(!best||d<best.d)best={d,c}}}
 if(best)return best.c.map(Math.round);
 return[[0,0,0],[255,255,255]].find(c=>ratio(c,bg)>=t)||null}
export const LEVELS=[['AA normal text',4.5],['AA large text',3],['AAA normal text',7],['AAA large text',4.5],['UI components (AA)',3]];
const M={protanopia:[.152286,1.052583,-.204868,.114503,.786281,.099216,-.003882,-.048116,1.051998],
 deuteranopia:[.367322,.860646,-.227968,.280085,.672501,.047413,-.01182,.04294,.968881],
 tritanopia:[1.255528,-.076749,-.178779,-.078411,.930809,.147602,.004733,.691367,.3039],
 achromatopsia:[.2126,.7152,.0722,.2126,.7152,.0722,.2126,.7152,.0722]};
export function cvdValues(type,k){const I=[1,0,0,0,1,0,0,0,1],m=(M[type]||I).map((v,i)=>I[i]+k*(v-I[i]));return`${m[0]} ${m[1]} ${m[2]} 0 0 ${m[3]} ${m[4]} ${m[5]} 0 0 ${m[6]} ${m[7]} ${m[8]} 0 0 0 0 0 1 0`}
