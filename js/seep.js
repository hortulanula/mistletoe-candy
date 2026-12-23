/* 灌进杯子里的酱，贴着玻璃看得见的那一面。每一格先量好苹果离玻璃有多远，
   稀的一路往下滑，在杯底积起来；稠的走不动，就卡在缝里，把缝填满 */
import*as K from'./candy.js';import{SAUCE,sauceMat}from'./sauce.js';
const{THREE,V}=K,{sin,cos,abs,sqrt,max,min,floor,ceil,round,hypot,atan2,PI}=Math,TAU=PI*2,cl=(v,a=0,b=1)=>max(a,min(b,v));
const NU=228,NV=92,n=NU*NV,Y0=-.945,Y1=.84,dy=(Y1-Y0)/(NV-1);
export const seep=()=>{const f32=()=>new Float32Array(n),H=f32(),HS=f32(),CAP=f32().fill(.16),c=[f32(),f32(),f32()],G=f32(),Q=f32(),vol=new Float32Array(SAUCE.length),W=NU+1,geo=new THREE.BufferGeometry(),pos=new Float32Array(W*NV*3),nn=new Float32Array(W*NV*3),col=new Float32Array(W*NV*3),ag=new Float32Array(W*NV*2),ix=[];
  for(let j=0;j<NV-1;j++)for(let i=0;i<NU;i++){const a=j*W+i;ix.push(a,a+W,a+1,a+1,a+W,a+W+1)}for(const[k,a,s]of[['position',pos,3],['normal',nn,3],['color',col,3],['aG',ag,2]])geo.setAttribute(k,new THREE.BufferAttribute(a,s));geo.setIndex(ix);geo.boundingSphere=new THREE.Sphere(V(),2);
  const g=K.shadowy(new THREE.Mesh(geo,sauceMat()));g.frustumCulled=false;g.castShadow=false;let dirty=true,live=0;
  const O={g,vol,
  /* 把每块苹果往玻璃上投一遍，记下缝有多宽 */
  fit(objs,host){const R=f32(),inv=host.matrixWorld.clone().invert(),m=new THREE.Matrix4(),p=V();for(const o of objs){m.multiplyMatrices(inv,o.matrixWorld);const P=o.geometry.attributes.position,I=o.geometry.index,w=[];for(let i=0;i<P.count;i++){p.fromBufferAttribute(P,i).applyMatrix4(m);w.push([atan2(p.z,p.x)/TAU*NU,(p.y-Y0)/dy,hypot(p.x,p.z)])}
     for(let t=0;t<I.count;t+=3){const a=w[I.getX(t)],b=w[I.getX(t+1)],e=w[I.getX(t+2)],un=q=>q-NU*round((q-a[0])/NU),bx=un(b[0]),ex=un(e[0]),D=(bx-a[0])*(e[1]-a[1])-(ex-a[0])*(b[1]-a[1]);if(abs(D)<1e-9||max(a[2],b[2],e[2])<.35)continue;const j0=max(0,floor(min(a[1],b[1],e[1]))),j1=min(NV-1,ceil(max(a[1],b[1],e[1]))),i0=floor(min(a[0],bx,ex)),i1=ceil(max(a[0],bx,ex));if(i1-i0>NU/2)continue;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i-a[0],y=j-a[1],u=(x*(e[1]-a[1])-(ex-a[0])*y)/D,v=((bx-a[0])*y-x*(b[1]-a[1]))/D;if(u<-.02||v<-.02||u+v>1.02)continue;const r=a[2]+u*(b[2]-a[2])+v*(e[2]-a[2]),k=j*NU+((i%NU)+NU)%NU;if(r>R[k])R[k]=r}}}
     for(let k=0;k<n;k++){const y=Y0+(k/NU|0)*dy;CAP[k]=cl(K.cupR(y)-.012-R[k],0,.17);if(CAP[k]<.036)CAP[k]=.036}},
  /* 从 a 这个方向的杯口灌下去一点 */
  drop(a,s,q,top=NV-8,fat=false){const S=SAUCE[s];let i=((round(a/TAU*NU)%NU)+NU)%NU,b=-1;/* 稀的会自己找路，几股汇成一股往下走 */if(!fat){const c=round(i/12);i=((c*12+round(5*sin(c*2.4)))%NU+NU)%NU}for(let e=0;e<22&&b<0;e++)for(const o of[e,-e]){const k=top*NU+((i+o)%NU+NU)%NU;if(CAP[k]>.03&&H[k]<CAP[k]){b=k;break}}if(b<0)return;const sp=[];if(fat){for(let y=-4;y<=4;y++)for(let x=-5;x<=5;x++){const e=x*x/25+y*y/16;if(e<1)sp.push([x,y,(1-e)*.09])}}else {const t=floor(7*sin(i*1.7)*sin(i*.6));for(let x=-3;x<=3;x++)sp.push([x,round(t-x*x*.45),.25*(1-x*x/16)])};
    for(const[o,y,w]of sp){const j=floor(b/NU)+y;if(j<0||j>NV-5)continue;const k=j*NU+((b%NU+o)%NU+NU)%NU,h=q*w;if(H[k]+h>CAP[k]+.02)continue;const u=h/(H[k]+h);for(let t=0;t<3;t++)c[t][k]+=(S[3][t]-c[t][k])*u;G[k]+=(S[1]-G[k])*u;Q[k]+=(S[2]-Q[k])*u;H[k]+=h}vol[s]+=q;live=900;dirty=true},
  run(){if(live<=0)return false;live--;let mv=0;const go=(k,m,f)=>{if(f<1e-5)return;const u=f/(H[m]+f);for(let t=0;t<3;t++)c[t][m]+=(c[t][k]-c[t][m])*u;G[m]+=(G[k]-G[m])*u;Q[m]+=(Q[k]-Q[m])*u;H[m]+=f;H[k]-=f;mv+=f};
    for(let j=0;j<NV;j++){const fl=live&1;for(let z=0;z<NU;z++){const i=fl?z:NU-1-z,k=j*NU+i,q=Q[k];if(H[k]<.004)continue;const w=K.n3(i*.19,3,7),wet=j&&H[k-NU]>.012,ye=min(wet?.017+.05*(1-q)**4:(.017+.12*(1-q)**2.4)*(.7+.6*w),CAP[k]*(.42+.75*(1-q)**2.2)),rt=.03+.62*q;if(j){/* 水不走直线，碰到一点不平就往旁边歪一下 */const z=K.n3(i*.045,j*.11,5),m=k-NU+(z>.6&&j%3===0?(i<NU-1?1:1-NU):z<.4&&j%3===0?(i?-1:NU-1):0),d=min((H[k]-ye)*rt*(.6+.8*w),CAP[m]-H[m]);if(d>0)go(k,m,d)}
      /* 底下堵住了，就往两边找缝 */
      const over=H[k]-(j&&CAP[k-NU]-H[k-NU]>.02?.075+.05*(1-q):j?.034+.07*(1-q)**2:.004);if(over>0)for(const o of fl?[1,-1]:[-1,1]){const m=j*NU+(i+o+NU)%NU,d=min((H[k]-H[m])*.24*(.12+q),over*.5,CAP[m]-H[m]);if(d>0)go(k,m,d)}
      /* 杯底满了，液面往上涨 */
      if(j<NV-1&&H[k]>CAP[k]*.96){const m=k+NU,d=min(H[k]-CAP[k]*.94,CAP[m]-H[m]);if(d>0)go(k,m,d)}}}
    if(mv<.0006)live=min(live,8);dirty=true;return true},
  sync(){if(!dirty)return false;dirty=false;for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const k=j*NU+i,l=j*NU+(i+NU-1)%NU,r=j*NU+(i+1)%NU,u=j<NV-1?k+NU:k,d=j?k-NU:k;HS[k]=(H[k]*2+H[l]+H[r]+H[u]+H[d])/6;if(H[k]<.004){const m=[l,r,u,d].reduce((x,y)=>H[y]>H[x]?y:x,k);if(m!==k){for(let t=0;t<3;t++)c[t][k]=c[t][m];G[k]=G[m];Q[k]=Q[m]}}}
    {const T=HS.slice();for(let j=1;j<NV-1;j++)for(let i=0;i<NU;i++){const k=j*NU+i;HS[k]=(T[k]*2+T[j*NU+(i+1)%NU]+T[j*NU+(i+NU-1)%NU]+T[k+NU]+T[k-NU])/6}}
    for(let j=0;j<NV;j++){const y=Y0+j*dy,R=K.cupR(y)-.007;for(let i=0;i<=NU;i++){const ii=i%NU,k=j*NU+ii,p=j*W+i,a=ii/NU*TAU,C=cos(a),S=sin(a),h=min(HS[k],.05),hu=(min(HS[j*NU+(ii+1)%NU],.05)-min(HS[j*NU+(ii+NU-1)%NU],.05))/(2*R*TAU/NU),hv=(min(HS[min(NV-1,j+1)*NU+ii],.05)-min(HS[max(0,j-1)*NU+ii],.05))/(2*dy),r=R-(.05-h)*.25;pos[p*3]=C*r;pos[p*3+1]=y;pos[p*3+2]=S*r;let x=C+S*hu*2.4,z=S-C*hu*2.4,q=-hv*2.4;const l=hypot(x,q,z);nn[p*3]=x/l;nn[p*3+1]=q/l;nn[p*3+2]=z/l;for(let t=0;t<3;t++)col[p*3+t]=c[t][k];ag[p*2]=G[k];ag[p*2+1]=CAP[k]>0?HS[k]-.002:min(HS[k]-.02,.004)}}
    for(const a of['position','normal','color','aG'])geo.attributes[a].needsUpdate=true;return true},
  clear(){H.fill(0);vol.fill(0);live=0;dirty=true},total:()=>vol.reduce((a,b)=>a+b,0),
  /* 拍照牵线：镜头这一面，最厚的那一处 */
  find(phi,x){let b=0,q=null;for(let j=6;j<NV-24;j++)for(let i=0;i<NU;i++){const k=j*NU+i,w=i/NU*TAU-phi,s=sin(w)+x*cos(w);if(sin(w)>.55&&HS[k]>.014){const v=s+min(HS[k],.1)*4;if(v>b){b=v;q=V(cos(i/NU*TAU)*K.cupR(Y0+j*dy),Y0+j*dy,sin(i/NU*TAU)*K.cupR(Y0+j*dy))}}}return q}};return O};
