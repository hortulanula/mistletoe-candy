/* 酱：一张会长高的面。S 是底下东西的顶（苹果块、果子），H 是酱有多厚。
   挤、抹、流，都是在改 H，所以每一下都会留下印子 */
import*as K from'./candy.js';import{soft}from'./engine.js';
const{THREE,V,M}=K,{sin,cos,abs,sqrt,max,min,floor,hypot,asin,atan2,exp}=Math,TAU=6.28318531,N=150,cl=(v,a=0,b=1)=>max(a,min(b,v));
/* 每种酱：颜色、亮不亮、稀不稀。最后一个是原味奶油 */
export const SAUCE=[['#d98a3d',.9,.8],['#5a2a1e',.88,.55],['#f08fa6',.8,.4],['#f5c65a',.92,.6],['#5c5157',.4,.02],['#fbc4cb',.25,0],['#bccf8a',.2,0],['#9e1f3f',.95,.9],['#ddcfe2',.2,0],['#fbf1e4',.45,.05],['#cfd9a0',.4,.1],['#633a7c',.92,.5],['#fff4e3',.22,0],['#ff8fa8',.7,.35],['#fbebcb',.8,.5],['#7a3f17',.95,.8],['#cf9a5b',.45,.12],['#fff3d6',.95,.75],['#d62f43',.93,.5],['#ffb23e',.9,.5],['#e4dcd8',.2,0],['#ffe9b8',.45,.22]];
/* 磨得多粗：芋泥、花生、黑芝麻摸得出颗粒 */
export const GRIT=[];GRIT[8]=.5;GRIT[4]=.9;GRIT[16]=.7;GRIT[20]=.5;GRIT[6]=.45;GRIT[10]=.25;
export const GRITGL=`
float gh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float gn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gritH(vec3 p){return .7*smoothstep(.45,.9,gn(p*34.))+.22*gn(p*56.);}
vec3 gritC(vec3 c,vec3 p,float g){float a=smoothstep(.72,.86,gn(p*46.+7.)),b=smoothstep(.76,.9,gn(p*58.+31.));return mix(mix(c,c*vec3(.86,.80,.88),a*g*.9),mix(c,vec3(1.),.3),b*g*.45);}
`;
/* 酱里带的料。奥利奥奶油的饼干碎也在这儿 */
const GK=[],tame=(s,b)=>{if(s===8)for(const k of b)k.mat.color.set('#d9cddb');return b};export const grains=s=>GK[s]||(GK[s]=s===20?[{geo:new THREE.DodecahedronGeometry(.03,0),mat:M({color:'#2a1c1a',roughness:.8}),n:120}]:K.FILL3[s]?tame(s,K.FILL3[s]().bits||[]):[]);
export const sauceMat=()=>MT||(MT=mat());
const mat=()=>{const m=soft(M({color:'#fff',vertexColors:true,roughness:1,clearcoat:1,clearcoatRoughness:.08,side:2}),[.4,.36,.34],['#fff0e4',.03]),o=m.onBeforeCompile;m.onBeforeCompile=s=>{o(s);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aG;varying vec2 vG;varying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=aG;vO=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vG;varying vec3 vO;float gg;'+GRITGL).replace('#include <color_fragment>','#include <color_fragment>\ngg=clamp(vG.y-1.,0.,1.);if(gg>.01)diffuseColor.rgb=gritC(diffuseColor.rgb,vO,gg);').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n{vec3 vv=normalize(vViewPosition);normal=normalize(vNormal);float dd=dot(normal,vv);if(dd<0.)normal=normalize(normal-2.*dd*vv);nonPerturbedNormal=normal;}').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(gg>.01){float h=gritH(vO);vec3 dx=dFdx(vO),dy=dFdy(vO);vec2 dh=vec2(dFdx(h),dFdy(h))*.0062*gg;vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2));}').replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(vG.y<.006)discard;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.72,.1,vG.x);').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat=vG.x*.9;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.2;')
   /* 从缝里看进奶油肚子里，也还是奶油 */
   .replace('#include <opaque_fragment>','if(!gl_FrontFacing)outgoingLight=max(outgoingLight,diffuseColor.rgb*.9);\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'sauce';return m};let MT=null;
export const field=(R,lo,lv=null)=>{const CUP=lv!=null,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};const n=N*N,d=2*R/(N-1),S=new Float32Array(n).fill(lo),H=new Float32Array(n),c=[0,1,2].map(()=>new Float32Array(n)),G=new Float32Array(n),L=new Float32Array(n),IN=new Uint8Array(n),HB=new Float32Array(n),YB=new Float32Array(n),YT=new Float32Array(n),TS=new Float32Array(n),TA_=new Uint16Array(n),HS=new Float32Array(n),vol=new Float32Array(SAUCE.length),bits=[];let pid=0;MT=MT||mat();
  const X=i=>-R+i*d,id=(x,z)=>{const i=Math.round((x+R)/d),j=Math.round((z+R)/d);return i<0||j<0||i>=N||j>=N?-1:j*N+i},at=(A,x,z)=>{const u=cl((x+R)/d,0,N-1.001),v=cl((z+R)/d,0,N-1.001),i=floor(u),j=floor(v),a=u-i,b=v-j,k=j*N+i;return(A[k]*(1-a)+A[k+1]*a)*(1-b)+(A[k+N]*(1-a)+A[k+N+1]*a)*b};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++)IN[j*N+i]=hypot(X(i),X(j))<R-d?1:0;
  const geo=new THREE.BufferGeometry(),P=new Float32Array(n*3),Q=new Float32Array(n*3),CO=new Float32Array(n*3),AG=new Float32Array(n*2),ix=[];for(let j=0;j<N-1;j++)for(let i=0;i<N-1;i++){const k=j*N+i;if(IN[k]&&IN[k+1]&&IN[k+N]&&IN[k+N+1])ix.push(k,k+N,k+1,k+1,k+N,k+N+1)}
  geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('normal',new THREE.BufferAttribute(Q,3));geo.setAttribute('color',new THREE.BufferAttribute(CO,3));geo.setAttribute('aG',new THREE.BufferAttribute(AG,2));geo.setIndex(ix);geo.boundingSphere=new THREE.Sphere(V(0,lo+.4,0),R+1);
  const g=new THREE.Group(),top=K.shadowy(new THREE.Mesh(geo,MT));top.frustumCulled=false;g.add(top);
  /* 贴着杯壁的那一圈侧面 */
  const WN=360,WM=14,wg=new THREE.BufferGeometry(),wp=new Float32Array((WN+1)*(WM+1)*3),wn=new Float32Array((WN+1)*(WM+1)*3),wc=new Float32Array((WN+1)*(WM+1)*3),wa=new Float32Array((WN+1)*(WM+1)*2),wi=[];for(let j=0;j<WM;j++)for(let i=0;i<WN;i++){const a=j*(WN+1)+i;wi.push(a,a+1,a+WN+1,a+1,a+WN+2,a+WN+1)}wg.setAttribute('position',new THREE.BufferAttribute(wp,3));wg.setAttribute('normal',new THREE.BufferAttribute(wn,3));wg.setAttribute('color',new THREE.BufferAttribute(wc,3));wg.setAttribute('aG',new THREE.BufferAttribute(wa,2));wg.setIndex(wi);const wall=K.shadowy(new THREE.Mesh(wg,MT));wall.frustumCulled=false;g.add(wall);
  const F={g,R,S,H,vol,dirty:true,flow:0,cream:top,y:(x,z)=>at(S,x,z)+at(H,x,z),h:(x,z)=>at(H,x,z),
  wall,
  /* 稀的从缝里漏下去，上面只剩一层膜 */
  thin(){let mv=0;for(let k=0;k<n;k++)if(L[k]>.25&&H[k]>.016){const v=(H[k]-.014)*.035*L[k];H[k]-=v;mv+=v}if(mv>.02){F.dirty=true;return true}return false},
  gr:null,lim:null,OUT:new Uint8Array(n),
  /* 奶油底下是什么：苹果堆多高先记下来，酱淋出去就落在苹果上，不停在半空 */
  ground(objs){F.gr=null;S.fill(lo);F.sit(objs);F.gr=F.raw;F.out()},out(){if(F.lim)for(let k=0;k<n;k++)F.OUT[k]=hypot(X(k%N),X(k/N|0))>F.lim(F.raw[k])||F.raw[k]<lo+.01?1:0},
  /* 杯子里那一汪：面是平缓的，苹果从里头冒出来 */
  soften(){for(let r=0;r<40;r++){const T=S.slice();for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const k=j*N+i;if(!IN[k])continue;let a=0,w=0;for(const o of[-1,1,-N,N])if(IN[k+o]){a+=T[k+o];w++}S[k]=(T[k]+a/w)/2}}F.dirty=true},top:(x,z)=>max(at(F.raw,x,z),at(S,x,z)+at(H,x,z)),
  solid(x,z){const k=id(x,z);return k<0?lo:H[k]>.01||!F.raw?F.y(x,z):F.OUT[k]?lo:F.raw[k]},
  re(objs){if(F.gr)S.set(F.gr);else S.fill(lo);F.sit(objs);for(let k=0;k<n;k++)S[k]=max(S[k],F.raw[k]-.004);F.out();F.dirty=true},
  /* 从尖上往下淋：一道一道往外甩，绕一整圈 */
  petal(t){const a=t*TAU+.4,q=(.4+.33*cos(a*7))*min(1,.12+t*9)*(R/1.03);return[cos(a)*q,sin(a)*q]},
  /* 把底下的东西从上往下照一遍，记下每一格的顶 */
  sit(objs){const m=new THREE.Matrix4(),inv=g.matrixWorld.clone().invert(),a=V(),b=V(),e=V();for(const o of objs){const p=o.geometry.attributes.position,q=o.geometry.index;m.multiplyMatrices(inv,o.matrixWorld);const w=[];for(let i=0;i<p.count;i++)w.push(V().fromBufferAttribute(p,i).applyMatrix4(m));const cnt=q?q.count:p.count,I=i=>q?q.getX(i):i;
     for(let t=0;t<cnt;t+=3){a.copy(w[I(t)]);b.copy(w[I(t+1)]);e.copy(w[I(t+2)]);const D=(b.x-a.x)*(e.z-a.z)-(e.x-a.x)*(b.z-a.z);if(abs(D)<1e-9)continue;const x0=max(0,floor((min(a.x,b.x,e.x)+R)/d)),x1=min(N-1,Math.ceil((max(a.x,b.x,e.x)+R)/d)),z0=max(0,floor((min(a.z,b.z,e.z)+R)/d)),z1=min(N-1,Math.ceil((max(a.z,b.z,e.z)+R)/d));for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){const x=X(i)-a.x,z=X(j)-a.z,u=(x*(e.z-a.z)-(e.x-a.x)*z)/D,v=((b.x-a.x)*z-x*(b.z-a.z))/D;if(u<-.01||v<-.01||u+v>1.01)continue;const y=a.y+u*(b.y-a.y)+v*(e.y-a.y);if(y>S[j*N+i])S[j*N+i]=y}}}
    F.raw=S.slice();
    /* 酱会架在缝上，不会顺着缝掉到底：先把窄缝和陡边铺平一点 */
    if(CUP){const K1=1.25*d,K2=K1*1.414,go=(k,o)=>{for(const[q,w]of o)if(IN[k+q]&&S[k+q]-w>S[k])S[k]=S[k+q]-w};for(let r=0;r<3;r++){for(let k=N+1;k<n-N-1;k++)if(IN[k])go(k,[[-1,K1],[-N,K1],[-N-1,K2],[-N+1,K2]]);for(let k=n-N-2;k>N;k--)if(IN[k])go(k,[[1,K1],[N,K1],[N+1,K2],[N-1,K2]])}
      for(let k=0;k<n;k++)if(IN[k]){const x=X(k%N),z=X(k/N|0),w=.88*ss(.68,1,hypot(x,z)/R);S[k]+=(lv+.07*(K.n3(x*2.4,5,z*2.4)-.5)-S[k])*w}}
    const B=S.slice();for(let r=0;r<(CUP?0:34);r++){const T=B.slice();for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const k=j*N+i;if(!IN[k])continue;let a=0,w=0;for(const o of[-1,1,-N,N])if(IN[k+o]){a+=T[k+o];w++}B[k]=max(S[k]-.012,(a/w+T[k])/2)}}for(let k=0;k<n;k++)if(IN[k])S[k]=max(S[k]-.02,B[k]);
    for(let r=0;r<3;r++){const T=S.slice();for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const k=j*N+i;S[k]=(T[k]*2+T[k-1]+T[k+1]+T[k-N]+T[k+N])/6}}F.dirty=true},
  put(k,h,s,mixc=1){if(h<=0||!IN[k]||F.OUT[k])return;const q=SAUCE[s],o=H[k],w=mixc*h/(o*.03+h);for(let t=0;t<3;t++)c[t][k]=c[t][k]*(1-w)+q[3][t]*w;G[k]=G[k]*(1-w)+q[1]*w;L[k]=L[k]*(1-w)+q[2]*w;H[k]=o+h;vol[s]+=h},
  /* 花嘴走一步：先看前面有多高，搭上去，再压出八瓣的棱 */
  st:null,begin(){F.st=null;pid++;F.under()},
  /* 底下那层先在心里抹平一遍：奶油是有筋骨的，不会把每个坑都印出来 */
  under(){let A=YB,B=YT;for(let k=0;k<n;k++)A[k]=S[k]+H[k];for(let q=0;q<7;q++){for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const k=j*N+i;if(IN[k])B[k]=(A[k]*2+A[k-1]+A[k+1]+A[k-N]+A[k+N])/6;else B[k]=A[k]}[A,B]=[B,A]}if(A!==YB)YB.set(A);F.ua=F.st?.a||0},
  squeeze(x,z,s,r=.125,dt=.016){const l=R-r*.75,q=hypot(x,z);if(q>l){x*=l/q;z*=l/q}const t=F.st;if(!t){F.st={x,z,b:F.y(x,z),dx:1,dz:0,a:0,t:0};F.dot(x,z,s,r*.7,.05);return}
    const dx=x-t.x,dz=z-t.z,D=hypot(dx,dz);if(D<.006){t.t+=dt;F.dot(x,z,s,r*min(1.5,1+t.t*.5),dt*.42);t.b=F.y(x,z)-r*.5;return}t.t=0;const st=max(1,Math.ceil(D/.014)),ux=dx/D,uz=dz/D;t.dx=ux;t.dz=uz;
    for(let i=1;i<=st;i++){const px=t.x+dx*i/st,pz=t.z+dz*i/st;t.a+=D/st;let f=0;for(const o of[-.45,0,.45])f+=F.y(cl(px+ux*r*1.15-uz*o*r,-R,R),cl(pz+uz*r*1.15+ux*o*r,-R,R))/3;t.b+=(f-t.b)*.16;if(t.a-F.ua>.22)F.under();const wob=1+.05*sin(t.a*38)+.04*sin(t.a*91),rr=r*wob,b0=t.b;
      F.each(px,pz,rr,(k,ex,ez,q)=>{const u=(ex*-uz+ez*ux)/rr,al=abs(ex*ux+ez*uz);if(al>.03)return;
        /* 这一趟第一次碰到这一格，记下它原来多厚：只往上添一条，不反复叠 */
        if(TA_[k]!==pid||t.a-TS[k]>r*2.6){HB[k]=max(0,YB[k]-S[k]);TA_[k]=pid}TS[k]=t.a;
        const pf=rr*(1-u*u)**.5*(1+.24*cos(u*3.1416*3.5)+.05*sin(t.a*46+abs(u)*5)),y=min(b0+pf*1.15-rr*.12-S[k],HB[k]+pf*1.1),h=y-max(H[k],0);F.put(k,h*cl(1-(HB[k]-.3)/.24),s)})}
    t.x=x;t.z=z;F.grain(s,x,z,r,D*7);F.dirty=true;F.wake(s)},
  /* 停着不动，就鼓成一朵 */
  dot(x,z,s,r,h){F.each(x,z,r,(k,ex,ez,q)=>{const a=atan2(ez,ex);F.put(k,h*cl(1-(H[k]-.34)/.22)*(1-q*q)**.6*(1+.28*cos(a*8+q*2.2)),s)});F.dirty=true;F.wake(s)},
  tip(s){const t=F.st;if(t&&SAUCE[s][2]<.2)F.dot(t.x,t.z,s,.05,.07);F.st=null},
  each(x,z,r,f){const i0=max(0,floor((x-r+R)/d)),i1=min(N-1,Math.ceil((x+r+R)/d)),j0=max(0,floor((z-r+R)/d)),j1=min(N-1,Math.ceil((z+r+R)/d));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const ex=X(i)-x,ez=X(j)-z,q=hypot(ex,ez)/r;if(q<1)f(j*N+i,ex,ez,q)}},
  /* 刮刀走一步：高的削下来，低的填上，刀口留细纹，两头推出一道边 */
  scrape(x,z){const t=F.sc,W=.27;if(!t){F.sc={x,z,y:null,car:0,cc:[0,0,0,0,0],id:K.rnd()*99,ux:0,uz:1};return}const dx=x-t.x,dz=z-t.z,D=hypot(dx,dz);if(D<.012)return;const ux=t.ux+=(dx/D-t.ux)*.4,uz=t.uz+=(dz/D-t.uz)*.4,l=hypot(ux,uz)||1,ax=ux/l,az=uz/l,st=Math.ceil(D/.012);
    for(let i=1;i<=st;i++){const px=t.x+dx*i/st,pz=t.z+dz*i/st;let m=0,w=0;for(let u=-1;u<=1;u+=.125){const X0=px-az*u*W,Z0=pz+ax*u*W;if(hypot(X0,Z0)<R&&F.h(X0,Z0)>.004){m+=F.y(X0,Z0);w++}}if(!w)continue;m/=w;t.y=t.y==null?m:t.y+(m-t.y)*.12;const y0=t.y-.012;
      F.each(px,pz,W*1.12,(k,ex,ez)=>{if(!IN[k])return;const al=ex*ax+ez*az;if(abs(al)>.02)return;const u=(-ex*az+ez*ax)/W;if(abs(u)<1){const y=y0+.03*(K.n3(u*7,t.id,1)-.5)+.009*sin(u*21+t.id),h=y-S[k],o=H[k];if(o>h){const cut=o-max(h,min(o,.012));if(cut>0){const a=cut/(t.car+cut);for(let q=0;q<3;q++)t.cc[q]+=(c[q][k]-t.cc[q])*a;t.cc[3]+=(G[k]-t.cc[3])*a;t.cc[4]+=(L[k]-t.cc[4])*a;t.car+=cut;H[k]=o-cut}}else if(t.car>0&&h-o<.2){const ad=min((h-o)*.75,t.car*.06);H[k]+=ad;t.car-=ad}const mx=.22*min(1,t.car*2);if(H[k]>.006){for(let q=0;q<3;q++)c[q][k]+=(t.cc[q]-c[q][k])*mx;G[k]+=(t.cc[3]-G[k])*mx}}
        else if(t.car>.4&&H[k]<.5){const ad=min(.012,t.car*.02)*(1-abs(abs(u)-1.05)/.08);if(ad>0){H[k]+=ad;t.car-=ad;for(let q=0;q<3;q++)c[q][k]+=(t.cc[q]-c[q][k])*.4}}})}
    t.x=x;t.z=z;t.ax=ax;t.az=az;F.dirty=true;F.flow=40},
  /* 提刀：刀上剩的留在收手的地方 */
  scEnd(){const t=F.sc;F.sc=null;if(!t||!t.car||t.ax==null)return;const cells=[];F.each(t.x,t.z,.27,(k,ex,ez)=>{const al=ex*t.ax+ez*t.az;if(IN[k]&&al>-.01&&al<.09)cells.push([k,al])});const a=min(.13,t.car/max(1,cells.length));for(const[k,al]of cells){H[k]+=a*(1-abs(al-.04)/.05)*1.4;for(let q=0;q<3;q++)c[q][k]+=(t.cc[q]-c[q][k])*.6}F.dirty=true},
  /* 上面的苹果压下来：酱往四周挤，挤满缝，一直贴到杯壁 */
  press(now){const W=H.slice(),C=c.map((a,t)=>a.map((v,k)=>v*H[k])),g0=G.map((v,k)=>v*H[k]),all=[W,...C,g0];for(const s of[32,32,16,16,8,8,4,2,1])for(const a of all){const T=a.slice();for(let k=0;k<n;k++){if(!IN[k])continue;const i=k%N,j=k/N|0;let q=T[k]*2,w=2;for(const[u,v]of[[i-s,j],[i+s,j],[i,j-s],[i,j+s]])if(u>=0&&v>=0&&u<N&&v<N&&IN[v*N+u]){q+=T[v*N+u];w++}a[k]=q/w}}
    const T0=cl(F.total()*1.1,.17,.27),A=F.total()||1,p={t:0,H0:H.slice(),S0:S.slice(),c0:c.map(a=>a.slice()),H1:new Float32Array(n),S1:new Float32Array(n),c1:C};for(let k=0;k<n;k++){if(!IN[k])continue;const x=X(k%N),z=X(k/N|0);p.H1[k]=T0*(.62+.38*min(1,W[k]/A)+.5*(K.n3(x*5,8,z*5)-.5));p.S1[k]=S[k]+(lv+.1*(K.n3(x*2.4,5,z*2.4)-.5)-S[k])*.72;if(W[k]>1e-6){for(let t=0;t<3;t++)C[t][k]/=W[k];G[k]=g0[k]/W[k]}}
    F.pr=p;F.flow=0;for(const b of bits){b.w=[];const m=min(80,10+b.a.length*1.2);for(let i=0;i<m;i++)b.w.push([K.rnd()*TAU,.1+K.rnd()*.8,K.rnd()*6,.8+K.rnd()*.35])}if(now){F.squash(1)}else F.flow=1},
  squash(dt){const p=F.pr;p.t=min(1,p.t+dt/.55);const e=1-(1-p.t)**3;for(let k=0;k<n;k++){if(!IN[k])continue;H[k]=p.H0[k]+(p.H1[k]-p.H0[k])*e;S[k]=p.S0[k]+(p.S1[k]-p.S0[k])*e;const w=p.H0[k]>.01?e:1;for(let t=0;t<3;t++)c[t][k]=p.c0[t][k]+(p.c1[t][k]-p.c0[t][k])*w}F.pk=e;F.dirty=true;if(p.t>=1)F.pr=null},pk:0,
  /* 稀的往低处淌 */
  wake(s){if(SAUCE[s][2]>.04)F.flow=150},
  run(){if(F.pr){F.squash(1/60);return true}if(F.flow<=0)return false;F.flow--;let mv=0;for(let r=0;r<2;r++)for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const k=(r?N-1-j:j)*N+i;if(!IN[k]||H[k]<.02||L[k]<.04)continue;const y=S[k]+H[k];for(const o of[1,-1,N,-N]){const m=k+o;if(!IN[m]||F.OUT[m])continue;const df=y-S[m]-H[m];if(df<.004)continue;const f=min(df*.23,(H[k]-.018)*.24)*L[k]*min(1,H[k]*9);if(f<=0)continue;const w=H[m]<.012?1:f/(H[m]+f)*.25;for(let t=0;t<3;t++)c[t][m]+=(c[t][k]-c[t][m])*w;G[m]+=(G[k]-G[m])*w;L[m]+=(L[k]-L[m])*w;H[m]+=f;H[k]-=f;mv+=f}}if(mv<.02)F.flow=0;F.dirty=true;return true},
  /* 酱里的料：米粒、花瓣、果粒，跟着面走 */
  grain(s,x,z,r,a){const kinds=grains(s);if(!kinds)return;kinds.forEach((k,j)=>{const key=s+'_'+j;let b=bits.find(b=>b.key===key);if(!b){const im=new THREE.InstancedMesh(k.geo,k.mat,230);im.count=0;im.castShadow=im.receiveShadow=true;im.frustumCulled=false;k.geo.computeBoundingBox();const e=k.geo.boundingBox.getSize(V()),q=[e.x,e.y,e.z].sort((a,b)=>a-b);b={key,im,flat:k.flat,th:q[0]/2,rate:k.n/60,a:[]};bits.push(b);g.add(im)}b.acc=(b.acc||0)+a*b.rate;while(b.acc>1&&b.a.length<140){b.acc--;const t=K.rnd()*TAU,q=sqrt(K.rnd())*r*.8,X0=x+cos(t)*q,Z0=z+sin(t)*q;if(hypot(X0,Z0)<R-.05)b.a.push([X0,Z0,K.rnd()*6,K.rnd()*6,.8+K.rnd()*.4])}b.acc=min(b.acc,1.5)})},
  /* 放一样东西上去，压出一个小坑 */
  dent(x,z,r,h){F.each(x,z,r*1.7,(k,ex,ez,q)=>{const u=q*1.7;if(H[k]<.01)return;H[k]=max(.008,H[k]+(u<1?-h*(1-u*u):h*.35*sin((u-1)/.7*3.14)))});F.dirty=true},
  clear(){H.fill(0);vol.fill(0);for(const b of bits){b.a.length=0;b.w=[];b.im.count=0}F.flow=0;F.dirty=true},
  total(){let a=0;for(let i=0;i<n;i++)a+=H[i];return a*d*d/(3.1416*R*R)},
  main(){let a=0;vol.forEach((v,i)=>{if(v>vol[a])a=i});return vol[a]>0?a:-1},
  more(){const t=vol.reduce((a,b)=>a+b,0),m=F.main();return[...vol.keys()].filter(i=>i!==m&&vol[i]>t*.08)},
  sync(){if(!F.dirty)return false;F.dirty=false;
    /* 边上收圆：没有酱的格子借邻居的颜色，薄边抹一下，不起毛 */
    HS.set(H);for(let r=0;r<2;r++){const T=HS.slice();for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const k=j*N+i;if(!IN[k])continue;let e=0,a=0,m=k;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const q=k+v*N+u;if(!IN[q])continue;a+=T[q];e++;if(H[q]>H[m])m=q}if(H[k]<.004&&m!==k){for(let t=0;t<3;t++)c[t][k]=c[t][m];G[k]=G[m];L[k]=L[m]}const sl=max(abs(T[k-1]-T[k+1]),abs(T[k-N]-T[k+N]))/(2*d),w=max(cl(1-T[k]/.09),cl((sl-1)/1.4)*.85);HS[k]=T[k]+(a/e-T[k])*w}}
    for(let k=0;k<n;k++){const i=k%N,j=k/N|0;P[k*3]=X(i);P[k*3+1]=S[k]+HS[k];P[k*3+2]=X(j);AG[k*2]=G[k];AG[k*2+1]=HS[k];CO[k*3]=c[0][k];CO[k*3+1]=c[1][k];CO[k*3+2]=c[2][k]}
    for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const k=j*N+i,a=(P[(k-1)*3+1]-P[(k+1)*3+1])/(2*d),b=(P[(k-N)*3+1]-P[(k+N)*3+1])/(2*d),l=1/sqrt(a*a+b*b+1);Q[k*3]=a*l;Q[k*3+1]=l;Q[k*3+2]=b*l}
    for(const a of['position','normal','color','aG'])geo.attributes[a].needsUpdate=true;
    const bm=F.main(),bc=bm<0?[1,1,1]:SAUCE[bm][3],ck=[0,1,2].map(()=>new Float32Array(WN));for(let i=0;i<WN;i++){const a=i/WN*TAU,k=id(cos(a)*(R-d*2.4),sin(a)*(R-d*2.4));for(let o=0;o<3;o++)ck[o][i]=c[o][k]}
    for(let i=0;i<=WN;i++){const a=i/WN*TAU,x=cos(a)*(R-d*2.2),z=sin(a)*(R-d*2.2),h=at(H,x,z),y=at(S,x,z)+h,k=id(x,z),n0=K.n3(cos(a)*7,3,sin(a)*7),dr=h>.02?.05+.16*max(0,n0-.32)*2:0,len=min(h,.34)+.14*F.pk+dr,run=.16+.85*K.n3(cos(a)*9+4,7,sin(a)*9);for(let j=0;j<=WM;j++){const t=j/WM,q=j*(WN+1)+i,tt=max(0,(j-1)/(WM-1)),yy=y+.002-(j?.014:0)-tt*len,rr=(j?R-d*1.1:R-d*3.4)-.05*(t>.78?((t-.78)/.22)**2:0),sh=.95+.1*K.n3(cos(a)*7,yy*16,sin(a)*7),m=ss(run-.1,run+.1,tt);wp[q*3]=cos(a)*rr;wp[q*3+1]=yy;wp[q*3+2]=sin(a)*rr;wn[q*3]=cos(a);wn[q*3+1]=j?(j===1?.6:.1)-.9*max(0,t-.72)*3:4;wn[q*3+2]=sin(a);for(let o=0;o<3;o++){let v=0;for(let e=-3;e<=3;e++)v+=ck[o][(i+e+WN)%WN]/7;wc[q*3+o]=(v+(bc[o]-v)*m)*sh}wa[q*2]=G[k]*(1-m)+(bm<0?0:SAUCE[bm][1])*m;wa[q*2+1]=h}}for(const a of['position','normal','color','aG'])wg.attributes[a].needsUpdate=true;
    const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),o=V();for(const b of bits){b.a.forEach((v,i)=>{const h=at(H,v[0],v[1]);e.set(b.flat?-1.57+.3*sin(v[2]):v[2],b.flat?0:v[3],v[3]);m4.compose(o.set(v[0],at(S,v[0],v[1])+h+b.th*.25,v[1]),q.setFromEuler(e),V(1,1,1).multiplyScalar(h>.02?v[4]:.001));b.im.setMatrixAt(i,m4)});let z=b.a.length;for(const v of b.w||[]){const x=cos(v[0]),y=sin(v[0]),q0=R-d*1.1-b.th*.35,h=at(H,x*(R-d*3),y*(R-d*3));e.set(b.flat?0:v[2],1.571-v[0],v[2],'YXZ');m4.compose(o.set(x*q0,at(S,x*(R-d*3),y*(R-d*3))+h-v[1]*(min(h,.4)+.1),y*q0),q.setFromEuler(e),V(1,1,1).multiplyScalar(v[3]*max(.001,F.pk)));e.order='XYZ';b.im.setMatrixAt(z++,m4)}b.im.count=z;b.im.instanceMatrix.needsUpdate=true}return true},
  /* 自己走一遍：绕着圈挤满，或者挤一颗心 */
  spiral(t,turns=3.2){const a=t*turns*TAU+.6,q=(R-.14)*(1-t)**.75;return[cos(a)*q,sin(a)*q]},
  /* 两层的奶油：外圈转进来，再从中间往上叠一小圈 */
  swirl(t){if(t<.62)return F.spiral(t/.62);const u=(t-.62)/.38,[x,z]=F.spiral(u<.35?1-u/.35*.9:.1+(u-.35)/.65*.9,2.1);return[x*.56,z*.56]},
  heart(t){const a=t*TAU,k=R*.043;return[16*sin(a)**3*k,-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))*k]},
  auto(f,s,r,m=260){F.begin();for(let i=0;i<=m;i++)F.squeeze(...f(i/m),s,r);F.tip(s);for(let i=0;i<60&&F.run();i++);F.sync()}};
  return F};
const rgb=s=>{const q=new THREE.Color(s[0]);s[3]=[q.r,q.g,q.b];return s};SAUCE.forEach(rgb);
/* TA 自己发明的馅，放在最后一格 */
export const own=c=>{SAUCE[13]=rgb([c,.55,.12]);return 13};
/* ── 点哪儿放哪儿的小东西。原点是贴着面的那一头，朝外是 +y ── */
const PI_=Math.PI,mk=(...m)=>{const g=new THREE.Group();g.add(...m);return g},mesh=(g,m)=>K.shadowy(new THREE.Mesh(g,m));
export const BITS=['草莓','蓝莓','冬青','肉桂棒','金星星','雪花饼','姜饼人','糖珠'];
export const bit=(i,R)=>{if(i<2){const f=R.fruit(i?4:1,i?.12:.17);f.children[0].rotation.x=i?-.5:PI_+.35;f.position.y=i?.06:.1;return mk(f)}
  if(i===2){const g=new THREE.Group(),lm=soft(M({color:'#3f7d3c',roughness:.35,clearcoat:.6,side:2}),[.2,.3,.1],['#5f9a3c',.1]);for(const m of[-1,1]){const l=mesh(K.grid(14,30,(u,v)=>{const w=.085*sin(v*3.14)**.6*(1+.42*abs(sin(v*3.14*3.5)))*(1-.2*v),x=(u-.5)*2;return V(x*w,.02+.05*sin(v*2.6)+abs(x)*.02,v*.34)},null,false),lm);l.rotation.y=m*.75;g.add(l)}for(const[x,z]of[[-.035,-.01],[.04,0],[0,.05]]){const b=mesh(new THREE.SphereGeometry(.043,18,14),M({color:'#c8152b',roughness:.18,clearcoat:1}));b.position.set(x,.05,z);g.add(b)}return g}
  if(i===3){const g=new THREE.Group(),m=M({color:'#8f4e24',roughness:.75,side:2});for(const s of[-1,1]){const l=mesh(K.grid(40,2,(u,v)=>{const a=u*TAU*1.4,r=.012+.034*u;return V(s*(.036-cos(a)*r)-s*.01,(v-.12)*.75,sin(a)*r)},null,false),m);g.add(l)}g.rotation.set(.2,0,-.35);return mk(g)}
  if(i===4){const s=mesh(K.starGeo(.1),M({color:'#f2c25a',metalness:1,roughness:.24}));s.position.y=.075;s.rotation.y=.2;return mk(s)}
  if(i===5||i===6){const s=new THREE.Shape(),dough=soft(M({color:i===5?'#e9c08a':'#b9743a',roughness:.8}),[.3,.25,.2],['#d99a5a',.08]),ice=M({color:'#fffaf2',roughness:.45}),g=new THREE.Group();
    if(i===5){for(let k=0;k<=72;k++){const a=k/72*TAU,r=.115+.045*abs(cos(a*3))**.7;s[k?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}}else{s.absarc(0,.17,.062,-.9,4.04);s.quadraticCurveTo(-.13,.11,-.14,.06);s.quadraticCurveTo(-.12,.02,-.055,.045);s.lineTo(-.095,-.12);s.quadraticCurveTo(-.05,-.17,-.01,-.06);s.lineTo(.01,-.06);s.quadraticCurveTo(.05,-.17,.095,-.12);s.lineTo(.055,.045);s.quadraticCurveTo(.12,.02,.14,.06);s.quadraticCurveTo(.13,.11,.04,.12)}
    g.add(mesh(new THREE.ExtrudeGeometry(s,{depth:.025,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:24}),dough));const dot=(x,y,r=.012,m=ice)=>{const d=mesh(new THREE.SphereGeometry(r,10,8),m);d.position.set(x,y,.04);d.scale.z=.6;g.add(d)};
    if(i===5)for(let k=0;k<6;k++){const a=k/6*TAU;for(const r of[.03,.06,.09,.12])dot(cos(a)*r,sin(a)*r,.0105);for(const e of[-.28,.28])dot(cos(a+e)*.092,sin(a+e)*.092,.009)}else{dot(-.022,.18,.009);dot(.022,.18,.009);for(let k=-2;k<=2;k++)dot(k*.011,.152-.004*(4-k*k),.006);dot(0,.09,.013,M({color:'#c8152b',roughness:.3}));dot(0,.045,.013,M({color:'#2f7a3a',roughness:.3}));for(const m of[-1,1]){dot(m*.115,.063,.009);dot(m*.062,-.118,.009)}}
    g.position.y=i===5?.1:.12;g.rotation.x=-.12;return mk(g)}
  const g=new THREE.Group(),cs=['#fffaf4','#eebf55','#c4122a','#1f7a33','#fffaf4','#c4122a','#eebf55'];cs.forEach((c,k)=>{const a=k*2.4,r=.035*sqrt(k)*1.6,q=k%3?.024:.034,b=mesh(new THREE.SphereGeometry(q,16,12),M({color:c,metalness:.5,roughness:.2,clearcoat:.6}));b.position.set(cos(a)*r,q*.5,sin(a)*r);g.add(b)});return g};
