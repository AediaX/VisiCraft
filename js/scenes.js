import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function mountScene(o){
 const{canvas,url,kind}=o,host=canvas.parentElement,fish=kind==='fish';let renderer;
 try{renderer=new THREE.WebGLRenderer({canvas,antialias:!o.lowq,alpha:true,powerPreference:'low-power'})}catch{o.onError('WebGL is not available on this device.');return{dispose(){}}}
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,100),group=new THREE.Group();scene.add(group);
 scene.add(new THREE.HemisphereLight(fish?0xa8e0d2:0xfff4dc,fish?0x16322b:0x3b4a36,1.1));
 const key=new THREE.DirectionalLight(fish?0xcfeee6:0xfff1d0,2.2);key.position.set(3,4,5);scene.add(key);
 const rim=new THREE.DirectionalLight(fish?0x4fa6a0:0xd99a32,1.2);rim.position.set(-4,2,-3);scene.add(rim);
 let ring,bub,mixer,disposed=false,vis=true,px=0,py=0,tx=0,ty=0,spin=0,raf=0;
 if(!fish){ring=new THREE.Mesh(new THREE.TorusGeometry(1.7,.01,8,120),new THREE.MeshBasicMaterial({color:0xd99a32,transparent:true,opacity:.45}));ring.rotation.x=Math.PI/2;ring.position.y=-1.5;scene.add(ring)}
 else{const n=o.lowq?20:45,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*4;p[i*3+1]=(Math.random()-.5)*3;p[i*3+2]=(Math.random()-.5)*2}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));bub=new THREE.Points(g,new THREE.PointsMaterial({color:0xcfeee6,size:.04,transparent:true,opacity:.6}));scene.add(bub)}
 const size=()=>{const w=Math.max(host.clientWidth,1),h=Math.max(host.clientHeight,1),mob=matchMedia('(max-width:767px)').matches;
  renderer.setPixelRatio(o.lowq?1:Math.min(devicePixelRatio,mob?1.5:2));renderer.setSize(w,h,false);cam.aspect=w/h;
  cam.position.set(0,.15,(1.5/Math.tan(cam.fov*Math.PI/360))/Math.min(1,cam.aspect)*1.1);cam.lookAt(0,0,0);cam.updateProjectionMatrix()};
 const ro=new ResizeObserver(size);ro.observe(host);size();
 const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(host);
 const mv=e=>{const r=host.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2},lv=()=>{tx=ty=0};
 host.addEventListener('pointermove',mv);host.addEventListener('pointerleave',lv);host.addEventListener('pointerdown',mv);
 const lost=e=>{e.preventDefault();o.onError('The 3D context was lost. Reload to try again.')};canvas.addEventListener('webglcontextlost',lost);
 new GLTFLoader().load(url,g=>{if(disposed)return;const m=g.scene,b=new THREE.Box3().setFromObject(m),s=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3()),k=2.6/Math.max(s.x,s.y,s.z);
  m.scale.setScalar(k);m.position.sub(c.multiplyScalar(k));group.add(m);
  if(g.animations.length){mixer=new THREE.AnimationMixer(m);g.animations.forEach(a=>mixer.clipAction(a).play())}
  o.onReady&&o.onReady()},e=>o.onProgress&&o.onProgress(e.total?e.loaded/e.total:0),()=>o.onError('The 3D model could not be loaded.'));
 const clock=new THREE.Clock();
 function tick(){if(disposed)return;raf=requestAnimationFrame(tick);const dt=Math.min(clock.getDelta(),.05);
  if(!vis||document.hidden||(o.paused&&o.paused()))return;
  const I=o.intensity?o.intensity():1,t=clock.elapsedTime;px+=(tx-px)*.08;py+=(ty-py)*.08;if(mixer)mixer.update(dt);
  if(fish){group.position.x=Math.sin(t*.6)*.45*I;group.position.y=Math.sin(t*1.3)*.12*I-py*.1;group.rotation.y=Math.cos(t*.6)*.5*I+px*.5;group.rotation.z=Math.sin(t*2.2)*.06*I;group.rotation.x=py*.2;
   const a=bub.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+dt*.25*I;if(y>1.6)y=-1.6;a.setY(i,y)}a.needsUpdate=true}
  else{spin+=dt*.18*I;group.position.y=Math.sin(t*.9)*.1*I;group.rotation.y=spin+px*.6;group.rotation.x=py*.2;ring.scale.setScalar(1+Math.sin(t*.9)*.03*I)}
  renderer.render(scene,cam);o.onFrame&&o.onFrame(canvas)}
 tick();
 return{dispose(){disposed=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();host.removeEventListener('pointermove',mv);host.removeEventListener('pointerleave',lv);host.removeEventListener('pointerdown',mv);canvas.removeEventListener('webglcontextlost',lost);
  scene.traverse(n=>{if(n.geometry)n.geometry.dispose();const m=n.material;(Array.isArray(m)?m:m?[m]:[]).forEach(x=>{for(const k in x)if(x[k]&&x[k].isTexture)x[k].dispose();x.dispose()})});
  renderer.dispose();renderer.forceContextLoss()}}}
