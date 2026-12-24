/* 抓一把撒上去的：粉、糖珠、爆珠、坚果碎。手移到哪儿落到哪儿，一粒一粒落，能堆起来 */
import*as K from'./candy.js';import{soft}from'./engine.js';
const{THREE,V,M}=K,{sin,cos,abs,sqrt,max,min,PI}=Math,TAU=PI*2,UP=V(0,1,0),C=c=>new THREE.Color(c);
const flat=(pts,d)=>{const s=new THREE.Shape();pts(s);const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:d*.3,bevelThickness:d*.3,bevelSegments:2,curveSegments:10});g.translate(0,0,-d/2);g.rotateX(-PI/2);return g};
const poly=(n,f)=>s=>{for(let i=0;i<n;i++){const a=i/n*TAU+PI/2,r=f(i,a);s[i?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}s.closePath()};
const ball=r=>()=>new THREE.SphereGeometry(r,20,14),grit=(r,k)=>()=>{const g=new THREE.DodecahedronGeometry(r,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const q=1+k*(K.n3(p.getX(i)*90,p.getY(i)*90,p.getZ(i)*90)-.5);p.setXYZ(i,p.getX(i)*q,p.getY(i)*q*.75,p.getZ(i)*q)}g.computeVertexNormals();return g};
const heart=s=>{s.moveTo(0,-.05);s.bezierCurveTo(-.075,.005,-.05,.062,0,.026);s.bezierCurveTo(.05,.062,.075,.005,0,-.05)};
const sugar=o=>M({color:'#fff',roughness:.32,clearcoat:.5,...o}),powder=()=>M({color:'#fff',roughness:.95}),pop=(c,e)=>()=>soft(M({color:c,roughness:.03,clearcoat:1,clearcoatRoughness:.01}),[.6,.4,.35],[e,.42]);
const RAIN=['#ff7f8e','#ffd45c','#8fd08a','#7fc1ee','#fffaf2','#c79be8'];
/* n 名字；cap 最多几粒；rate 一秒几粒；r 半径，能堆；wide 撒多开 */
export const SPR=[
 {n:'糖粉',dust:1,c:['#ffffff'],glow:.2},{n:'肉桂粉',dust:1,c:['#9a5a2c','#b06d38','#7f4520']},{n:'可可粉',dust:1,c:['#4f2c1b','#63391f']},{n:'抹茶粉',dust:1,c:['#7fa03a','#93b54c']},
 {n:'彩针',c:RAIN,g:()=>{const g=new THREE.CapsuleGeometry(.0115,.075,4,8);g.rotateZ(PI/2);return g},m:sugar,cap:170,rate:46,h:.012},
 {n:'珍珠糖',c:['#fffaf4','#f6e2c4','#ffe3e6'],g:ball(.03),m:()=>M({color:'#fff',metalness:.35,roughness:.16,iridescence:.6,iridescenceIOR:1.4,clearcoat:.8}),cap:120,rate:26,r:.03},
 {n:'金珠',c:['#f0c04e','#ffdb82'],g:ball(.024),m:()=>M({color:'#fff',metalness:1,roughness:.16}),cap:120,rate:28,r:.024},
 {n:'红绿糖珠',c:['#d2162c','#1f8a3c','#fffaf4'],g:ball(.027),m:sugar,cap:140,rate:30,r:.027},
 {n:'星星糖',c:['#ffd45c','#ffb3c1','#bfe3ff'],g:()=>flat(poly(10,i=>i%2?.024:.05),.018),m:sugar,cap:80,rate:18,h:.014},
 {n:'爱心糖',c:['#f0506a','#ffb0bd','#fff3f0'],g:()=>flat(heart,.018),m:sugar,cap:80,rate:18,h:.014},
 {n:'雪花糖',c:['#ffffff','#dcefff'],g:()=>flat(poly(24,i=>i%4===0?.056:i%4===2?.026:.02),.012),m:sugar,cap:70,rate:15,h:.012},
 {n:'坚果碎',c:['#d9a765','#c68d4a','#9db45a','#efd2a0'],g:grit(.03,.9),m:()=>M({color:'#fff',roughness:.7}),cap:150,rate:32,r:.018},
 {n:'棉花糖',c:['#ffffff','#ffd9e0'],g:()=>{const g=new THREE.CapsuleGeometry(.036,.024,6,16);return g},m:()=>soft(M({color:'#fff',roughness:.85}),[.5,.45,.45],['#ffe3e6',.16]),cap:46,rate:9,r:.045},
 {n:'草莓爆珠',c:['#ee3350'],g:ball(.05),m:()=>pop('#fff','#d9102f')(),cap:60,rate:11,r:.05},
 {n:'芒果爆珠',c:['#ffae22'],g:ball(.05),m:()=>pop('#fff','#f08a00')(),cap:60,rate:11,r:.05},
 {n:'荔枝爆珠',c:['#f3ece2'],g:ball(.05),m:()=>pop('#fff','#ffd9cf')(),cap:60,rate:11,r:.05},
 {n:'黑糖珍珠',c:['#2a1510','#38201a'],g:ball(.056),m:()=>M({color:'#fff',roughness:.08,clearcoat:1,clearcoatRoughness:.03}),cap:50,rate:9,r:.056}];
const GE=[],MA=[],geo=i=>GE[i]||(GE[i]=SPR[i].dust?new THREE.DodecahedronGeometry(1,0):SPR[i].g()),mat=i=>MA[i]||(MA[i]=SPR[i].dust?Object.assign(powder(),SPR[i].glow?{emissive:C('#ffffff'),emissiveIntensity:SPR[i].glow}:{}):SPR[i].m({}));
/* 一堆。ground(x,z) 说那一处的面在哪儿、朝哪儿 */
export const heap=()=>{const g=new THREE.Group(),K_=[],fall=[],m4=new THREE.Matrix4(),q=new THREE.Quaternion(),q2=new THREE.Quaternion(),balls=[];
  const get=i=>{if(K_[i])return K_[i];const s=SPR[i],cap=s.dust?900:s.cap,im=new THREE.InstancedMesh(geo(i),mat(i),cap);im.count=0;im.frustumCulled=false;im.receiveShadow=true;im.castShadow=!s.dust;im.setColorAt(0,C('#fff'));g.add(im);return K_[i]={im,cap,n:0,acc:0}};
  const set=(k,f,y)=>{m4.compose(V(f.p.x,y,f.p.z),f.q,f.s);k.im.setMatrixAt(f.i,m4);k.im.instanceMatrix.needsUpdate=true};
  const H={g,used:new Set(),
  one(i,x,z,ground,now){const s=SPR[i],k=get(i);if(k.n>=k.cap)return false;const o=ground(x,z);if(!o)return false;let p=o.p.clone();/* 圆的会滚开，滚不开才叠上去 */if(s.r)for(let t=0;t<5;t++){let b=null,d=0;for(const q of balls){d=Math.hypot(q.p.x-p.x,q.p.y-p.y,q.p.z-p.z);if(d<(q.r+s.r)*.92){b=q;break}}if(!b)break;const a=Math.atan2(p.z-b.p.z,p.x-b.p.x)+(K.rnd()-.5),w=(b.r+s.r)*1.02,g=s.tree?null:ground(b.p.x+cos(a)*w,b.p.z+sin(a)*w);if(!g||o.flat)break;o.n=g.n;o.max=g.max;p=g.p.clone()}const n=o.n.clone();let sc;if(s.dust){const r=.006+K.rnd()**3*.011;sc=V(r,r*.6,r);p.addScaledVector(n,r*.3)}else{const r=.88+K.rnd()*.24;sc=V(r,r,r);p.addScaledVector(n,(s.r||s.h)*.62);if(s.r)for(const b of balls){const d=Math.hypot(b.p.x-p.x,b.p.z-p.z),w=(b.r+s.r)*.96;if(d<w){const y=b.p.y+sqrt(w*w-d*d);if(y>p.y){p.y=y;n.lerp(UP,.5)}}}if(o.max!=null&&p.y>o.max)return false;/* 最多叠两层，再高就站不住了 */if(s.r&&p.y-o.p.y>s.r*(s.r>.04?.9:2.3))return false;if(s.r)balls.push({p,r:s.r})}
    q.setFromUnitVectors(UP,n.normalize());q2.setFromAxisAngle(UP,K.rnd()*TAU);const f={i:k.n++,k,p,s:sc,q:q.clone().multiply(q2),y:p.y+(now?0:.75+K.rnd()*.35),v:0};if(!s.dust&&!s.r)f.q.multiply(q2.setFromEuler(new THREE.Euler((K.rnd()-.5)*.5,0,(K.rnd()-.5)*.5)));k.im.setColorAt(f.i,C(s.c[K.rnd()*s.c.length|0]).multiplyScalar(.94+K.rnd()*.1));k.im.instanceColor.needsUpdate=true;k.im.count=k.n;set(k,f,f.y);if(!now)fall.push(f);H.used.add(i);return true},
  /* 手在 (x,z)，撒 dt 秒 */
  pour(i,x,z,dt,ground){const s=SPR[i],k=get(i),w=s.wide||.19;k.acc+=dt*(s.dust?170:s.rate);let c=0;while(k.acc>1){k.acc--;const a=K.rnd()*TAU,r=sqrt(K.rnd())*w;if(H.one(i,x+cos(a)*r,z+sin(a)*r,ground))c++}return c},
  step(dt){if(!fall.length)return 0;let hit=0;for(let j=fall.length-1;j>=0;j--){const f=fall[j];f.v+=9*dt;f.y-=f.v*dt;if(f.y<=f.p.y){f.y=f.p.y;fall.splice(j,1);hit++}set(f.k,f,f.y)}return hit+1},
  /* 咬掉的那一块上，粉和珠子也跟着没 */
  cut(p,r){H.bk=H.bk||[];const q=V();for(const i in K_){const{im}=K_[i];for(let j=0;j<im.count;j++){im.getMatrixAt(j,m4);q.setFromMatrixPosition(m4);if(q.distanceTo(p)<r){H.bk.push([im,j,m4.clone()]);im.setMatrixAt(j,m4.makeScale(0,0,0).setPosition(q))}}im.instanceMatrix.needsUpdate=true}},
  heal(){for(const[im,j,m]of(H.bk||[]).reverse()){im.setMatrixAt(j,m);im.instanceMatrix.needsUpdate=true}H.bk=null},
  /* 找一粒离镜头最近的，拍照时牵线用 */
  find(i,to){const k=K_[i];if(!k||!k.n)return null;let b=null;for(let j=0;j<k.im.count;j++){k.im.getMatrixAt(j,m4);const q=g.localToWorld(V().setFromMatrixPosition(m4)),z=q.z+(to||0)*q.x;if(!b||z>b.z)b={z,q}}return b.q},
  /* 撒了几粒；记一份、放回去。还在半空的，记它落下来的样子 */
  count:()=>{let n=0;for(const j in K_)n+=K_[j].n;return n},
  save(){const k={};for(const j in K_){const e=K_[j];k[j]={n:e.n,m:e.im.instanceMatrix.array.slice(0,e.n*16),c:e.im.instanceColor.array.slice(0,e.n*3)}}for(const f of fall)for(const j in K_)if(K_[j]===f.k&&f.i<k[j].n)m4.compose(f.p,f.q,f.s).toArray(k[j].m,f.i*16);return{k,b:balls.slice(),u:[...H.used]}},
  load(q){fall.length=0;for(const j in K_){const e=K_[j],s=q.k[j];e.n=e.im.count=s?s.n:0;if(s){e.im.instanceMatrix.array.set(s.m);e.im.instanceColor.array.set(s.c);e.im.instanceMatrix.needsUpdate=e.im.instanceColor.needsUpdate=true}}balls.splice(0,balls.length,...q.b);H.used=new Set(q.u)},
  clear(i){for(const j in K_)if(i==null||+j===i){K_[j].n=0;K_[j].im.count=0}if(i==null)H.used.clear();else H.used.delete(i);balls.length=0;fall.length=0}};return H};
/* 图标用的一小撮 */
export const pinch=i=>{const s=SPR[i],g=new THREE.Group(),r=s.r||.034;K.seed(3+i);for(let k=0;k<(s.dust?260:9);k++){const m=new THREE.Mesh(geo(i),mat(i).clone());m.material.color.set(s.c[k%s.c.length]);if(s.dust){const a=K.rnd()*TAU,q=sqrt(K.rnd())*.12;m.scale.setScalar(.008+K.rnd()*.006);m.position.set(cos(a)*q,(1-q/.12)*.075*K.rnd(),sin(a)*q)}else{const a=k*2.4,q=sqrt(k)*r*1.15;m.position.set(cos(a)*q,k?r*.6:r*1.9,sin(a)*q);m.rotation.set(s.r?0:.5,a,0)}g.add(K.shadowy(m))}return g};
