/* 裱花袋挤出来的一整条奶油：有粗细、有棱，一圈压着一圈往上盘。
   刮刀是在这条奶油上真的把它压平，刀口过的地方留下细纹 */
import*as K from'./candy.js';import{SAUCE,GRIT,sauceMat}from'./sauce.js';
const{THREE,V}=K,{sin,cos,abs,sqrt,max,min,floor,round,hypot,PI}=Math,TAU=PI*2,cl=(v,a=0,b=1)=>max(a,min(b,v)),sm=K.sm,NS=44,NR=1500,STEP=.034;
/* 裱花头：每一种的孔长什么样，挤出来的那一条就是什么样。l 是挤出去多长了 */
const tooth=(a,n,d,tw,l)=>1+d*(2*Math.pow(.5+.5*cos(n*a+tw*l),.7)-1);
export const TIP=[
 {n:'圆嘴',r:1,h:1,f:a=>[cos(a),sin(a)*.94]},
 {n:'星星嘴',r:1.04,h:.94,f:(a,l)=>{const k=tooth(a,6,.25,2.2,l);return[cos(a)*k,sin(a)*k*.95]}},
 {n:'细齿嘴',r:1.02,h:.97,f:(a,l)=>{const k=tooth(a,11,.12,.9,l);return[cos(a)*k,sin(a)*k*.95]}},
 {n:'扁嘴',r:1.12,h:.62,f:(a,l)=>[cos(a)*1.12,sin(a)*(.5+.05*cos(a*8))+.13*sin(l*17)*cos(a)*cos(a)]},
 {n:'叶子嘴',r:1.1,h:.66,f:(a,l)=>{const k=.82+.26*Math.pow(abs(sin(l*7.5)),.8),c=cos(a);return[c*k*1.2,(sin(a)*.62*(1-.55*c*c)+.3*c*c-.1*Math.exp(-c*c*30)*(sin(a)>0?1:0))*k]}},
 {n:'小圆嘴',r:.62,h:.62,f:a=>[cos(a),sin(a)*.95]}];
export const scoop=(P,Q,n,p,r,d)=>{for(let i=0;i<n;i++){const x=P[i*3]-p.x,y=P[i*3+1]-p.y,z=P[i*3+2]-p.z,a=hypot(x,y,z);if(a>r*1.1)continue;const R=r*(1+.07*(K.n3(P[i*3]*7+9,P[i*3+1]*7,P[i*3+2]*7)-.5)+.03*(K.n3(P[i*3]*26,P[i*3+1]*26,P[i*3+2]*26)-.5));if(a>=R)continue;const b=x*d.x+y*d.y+z*d.z,t=b+sqrt(max(0,b*b-a*a+R*R))+(Q[i*3]*d.x+Q[i*3+1]*d.y+Q[i*3+2]*d.z<-.05?.025:0);P[i*3]-=d.x*t;P[i*3+1]-=d.y*t;P[i*3+2]-=d.z*t;const u=p.x-P[i*3],v=p.y-P[i*3+1],w=p.z-P[i*3+2],l=hypot(u,v,w)||1;Q[i*3]=u/l;Q[i*3+1]=v/l;Q[i*3+2]=w/l}};
export const rope=()=>{const n=NS*NR,P=new Float32Array(n*3),Q=new Float32Array(n*3),CO=new Float32Array(n*3),AG=new Float32Array(n*2),ix=new Uint32Array((NR-1)*NS*6),geo=new THREE.BufferGeometry();
  for(const[k,a,s]of[['position',P,3],['normal',Q,3],['color',CO,3],['aG',AG,2]])geo.setAttribute(k,new THREE.BufferAttribute(a,s));geo.setIndex(new THREE.BufferAttribute(ix,1));geo.boundingSphere=new THREE.Sphere(V(0,.6,0),3);geo.setDrawRange(0,0);
  const mesh=K.shadowy(new THREE.Mesh(geo,sauceMat()));mesh.frustumCulled=false;const vol=new Float32Array(SAUCE.length);let m=0,ni=0,st=null,col=[1,1,1],gl=0,gt=0,sv=null;
  const flush=()=>{for(const k of['position','normal','color','aG'])geo.attributes[k].needsUpdate=true;geo.index.needsUpdate=true;geo.setDrawRange(0,ni)};
  /* 放一圈：c 圆心，t 往前的方向，up 朝外的方向 */
  const px=new Float32Array(NS),py=new Float32Array(NS),dp=new Float32Array(NS);
  /* nb：这一圈的面往后仰多少。起头是圆的，朝后；收尾是尖的，朝前 */const ring=(c,t,up,r,l,join,nb=0)=>{const nf=sqrt(1-nb*nb);if(m>=NR)return;const sd=V().crossVectors(t,up).normalize(),u2=V().crossVectors(sd,t).normalize(),T=TIP[O.tip];for(let i=0;i<NS;i++){const f=i/NS*TAU,q=T.f(f,l),k=1+.02*(K.n3(cos(f)*3+l*7,l*5,sin(f)*3)-.5);px[i]=q[0]*k*T.r;py[i]=q[1]*k*T.r}
    for(let i=0;i<NS;i++){const e=(i+1)%NS,w=(i+NS-1)%NS,x=py[e]-py[w],y=px[w]-px[e],q=hypot(x,y)||1,a=(m*NS+i)*3;for(let j=0;j<3;j++){const A=sd.getComponent(j),B=u2.getComponent(j);P[a+j]=c.getComponent(j)+(A*px[i]+B*py[i])*r;Q[a+j]=(A*x+B*y)/q*nf-t.getComponent(j)*nb;CO[a+j]=col[j]}AG[(m*NS+i)*2]=gl;AG[(m*NS+i)*2+1]=1+gt;
      /* 软的：底下空着就往下塌，一直贴到东西上；碰到玻璃就停 */
      if(O.under&&r>.02){const wd=Q[a+1]<-.1?max(0,min(P[a+1]-O.under(P[a],P[a+2])+.04,.3))*sm(.1,.55,-Q[a+1]):0;/* 跟着前一圈慢慢变，边才不毛 */dp[i]=join?dp[i]+(wd-dp[i])*.38:wd;if(Q[a+1]<-.1&&dp[i]>.001){P[a+1]-=dp[i];/* 塌下来的那截是竖着的，朝外，不朝下 */const k=min(1,dp[i]/.07),R0=hypot(P[a],P[a+2])||1,o=.55*sm(.3,.7,R0),hx=(P[a]-c.x)/r*nf-t.x*nb+P[a]/R0*o,hz=(P[a+2]-c.z)/r*nf-t.z*nb+P[a+2]/R0*o,h=hypot(hx,hz)||1;Q[a]=Q[a]*(1-k*.5)+hx/h*k*.5;Q[a+2]=Q[a+2]*(1-k*.5)+hz/h*k*.5;Q[a+1]=Q[a+1]*(1-k)+.1*k;const l=hypot(Q[a],Q[a+1],Q[a+2])||1;Q[a]/=l;Q[a+1]/=l;Q[a+2]/=l}const w=O.wall(P[a+1]),q=hypot(P[a],P[a+2]);const x=q-w+.035;if(x>0){const e=Math.exp(-x/.035),R=(w-.035*e)/q,nx=P[a]/q,nz=P[a+2]/q;P[a]*=R;P[a+2]*=R;Q[a]=Q[a]*e+nx*(1-e);Q[a+1]*=e;Q[a+2]=Q[a+2]*e+nz*(1-e);const l=hypot(Q[a],Q[a+1],Q[a+2])||1;Q[a]/=l;Q[a+1]/=l;Q[a+2]/=l}}}
    if(join)for(let i=0;i<NS;i++){const a=(m-1)*NS+i,b=(m-1)*NS+(i+1)%NS;ix[ni++]=a;ix[ni++]=a+NS;ix[ni++]=b;ix[ni++]=b;ix[ni++]=a+NS;ix[ni++]=b+NS}m++};
  const O={mesh,vol,get n(){return m},get full(){return m>NR-30},fresh:true,tip:0,
  begin(){st=null},
  /* 往前挤到 c。粗细 r，朝外 up，第 s 种酱 */
  to(c,up,r,s){const q=SAUCE[s];if(!st){st={c:c.clone(),t:null,l:0,up:up.clone(),r};if(m===0||!vol[s]){col=[...q[3]];gl=q[1];gt=GRIT[s]||0}return}const d=c.clone().sub(st.c),D=d.length();if(D<STEP)return;d.divideScalar(D);const k=1-Math.exp(-D/.09);for(let j=0;j<3;j++)col[j]+=(q[3][j]-col[j])*k;gl+=(q[1]-gl)*k;gt+=((GRIT[s]||0)-gt)*k;
    if(!st.t){d.addScaledVector(up,-d.dot(up)*.9).normalize();st.t=d;const z=c.clone();ring(st.c.clone().addScaledVector(d,-r*.85),d,up,.001,0,false,.995);for(let i=1;i<=9;i++){const a=i/9*PI/2;ring(st.c.clone().addScaledVector(d,-r*.85*cos(a)),d,up,r*sin(a),0,true,cos(a)*.995)}}
    st.t.lerp(d,.6).normalize();st.l+=D;ring(c,st.t,up,r,st.l,true);st.c.copy(c);st.up.copy(up);st.r=r;vol[s]+=D*r*r*20;O.fresh=true;O.mv=true},
  /* 提起来：尾巴往外一挑，收成个小尖 */
  end(k=1,tuck=0){if(st?.t){const up=st.up,t=st.t.clone(),c=st.c.clone(),r=st.r,sd=V().crossVectors(t,up).normalize();for(let i=1;i<=11;i++){const u=i/11;t.lerp(up,tuck?-.03:.22).normalize();c.addScaledVector(t,.026*k*(r/.2)).addScaledVector(up,.016*k*(r/.2)-tuck*r*.085);ring(c,t,V().crossVectors(sd,t),r*(1-u)**.75+.002,st.l+u*.2,true,-.5*min(1,u*3))}O.mv=true}st=null},
  sync(){if(!O.mv)return false;O.mv=false;flush();return true},
  /* 刀压过去：p 刀口的位置，dir 走的方向 */
  get tint(){return[col,gl,gt]},
  /* 记一份、放回去。只往后添的时候记个长度就够，刮刀和全擦掉会动到前面的，才整份抄下来 */
  rev:0,save:full=>({m,ni,col:[...col],gl,gt,v:vol.slice(),rev:O.rev,d:full?[P.slice(0,m*NS*3),Q.slice(0,m*NS*3),CO.slice(0,m*NS*3),AG.slice(0,m*NS*2),ix.slice(0,ni)]:null}),
  load(q){m=q.m;ni=q.ni;col=[...q.col];gl=q.gl;gt=q.gt;vol.set(q.v);O.rev=q.rev;if(q.d)[P,Q,CO,AG,ix].forEach((a,i)=>a.set(q.d[i]));st=sv=null;O.nr=false;O.mv=O.fresh=true},
  brush(p,dir,R=.24){let c=V(),N=V(),w=0;const id=[],cc=[0,0,0,0];const nn=V();for(let i=0;i<m*NS;i++){const x=P[i*3]-p.x,y=P[i*3+1]-p.y,z=P[i*3+2]-p.z,d=x*x+y*y+z*z;if(d<R*R&&AG[i*2+1]>.5)id.push([i,sqrt(d)/R])}if(id.length<6)return;for(const[i]of id)nn.add(V(Q[i*3],Q[i*3+1],Q[i*3+2]));nn.normalize();const ok=id.filter(([i])=>Q[i*3]*nn.x+Q[i*3+1]*nn.y+Q[i*3+2]*nn.z>.15);if(ok.length<4)return;for(const[i,d]of ok){const k=1-d*d;c.x+=P[i*3]*k;c.y+=P[i*3+1]*k;c.z+=P[i*3+2]*k;for(let j=0;j<3;j++)cc[j]+=CO[i*3+j]*k;cc[3]+=AG[i*2]*k;w+=k}c.divideScalar(w);const sd=V().crossVectors(nn,dir).normalize();
    for(const[i,d]of ok){const x=P[i*3]-c.x,y=P[i*3+1]-c.y,z=P[i*3+2]-c.z,h=x*nn.x+y*nn.y+z*nn.z,u=x*sd.x+y*sd.y+z*sd.z,g=.007*sin(u*95)+.005*sin(u*41+1),k=(1-d*d)*(h>g?.5:.28),dv=(g-h)*k;P[i*3]+=nn.x*dv;P[i*3+1]+=nn.y*dv;P[i*3+2]+=nn.z*dv;for(let j=0;j<3;j++)CO[i*3+j]+=(cc[j]/w-CO[i*3+j])*.12*(1-d);AG[i*2]+=(cc[3]/w-AG[i*2])*.12*(1-d)}O.rev++;O.nr=true;O.mv=true;O.fresh=true},
  /* 刀提起来再重新算一遍面朝哪儿 */
  normals(){if(!O.nr)return;O.nr=false;Q.fill(0);for(let t=0;t<ni;t+=3){const a=ix[t]*3,b=ix[t+1]*3,c=ix[t+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const k of[a,b,c]){Q[k]+=x;Q[k+1]+=y;Q[k+2]+=z}}for(let i=0;i<m*NS;i++){const l=hypot(Q[i*3],Q[i*3+1],Q[i*3+2])||1;Q[i*3]/=l;Q[i*3+1]/=l;Q[i*3+2]/=l}O.mv=true},
  /* 咬一口：圆圆地挖进去，里头还是实的。n 是朝外的方向 */
  bite(p,r,n){sv=sv||[P.slice(),Q.slice()];scoop(P,Q,m*NS,p,r,n);O.mv=true},
  heal(){if(sv){P.set(sv[0]);Q.set(sv[1]);sv=null;O.mv=true}},
  verts(f){for(let i=0;i<m*NS;i++)f(P[i*3],P[i*3+1],P[i*3+2])},
  clear(){m=ni=0;vol.fill(0);st=null;O.mv=true;O.fresh=true},total:()=>vol.reduce((a,b)=>a+b,0)};return O};
/* 杯口上越堆越高的那一堆：记着每一处现在多高，下一圈才知道坐在哪儿 */
export const mound=(y0,R=1.06)=>{const N=54,T=new Float32Array(N*N).fill(y0),d=2*R/(N-1),q=[];let B0=null,B1=null;const U=T.slice(),M={y(x,z,T0=T){const u=cl((x+R)/d,0,N-1.001),v=cl((z+R)/d,0,N-1.001),i=floor(u),j=floor(v),a=u-i,b=v-j,k=j*N+i;return(T0[k]*(1-a)+T0[k+1]*a)*(1-b)+(T0[k+N]*(1-a)+T0[k+N+1]*a)*b},
  /* 先照着苹果堆的高低垫一遍 */
  base(f){for(let j=0;j<N;j++)for(let i=0;i<N;i++)T[j*N+i]=f(i*d-R,j*d-R);U.set(T);B1=U.slice();for(let r=0;r<26;r++){const W=T.slice();for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const k=j*N+i;T[k]=max(B1[k]-.16,(W[k]*2+W[k-1]+W[k+1]+W[k-N]+W[k+N])/6)}}B0=T.slice()},
  /* 里头那一团实心的要用：上面多高，底下苹果多高 */
  top:(x,z)=>M.y(x,z,T),low:(x,z)=>B0?M.y(x,z,B0):y0,
  /* 真正的底：奶油往下塌，塌到这儿为止 */
  floor:(x,z)=>M.y(x,z,U),
  /* 刚挤出来的先不算数，免得自己骑在自己尾巴上 */
  add(x,y,z,r,l){q.push([x,y,z,r,l]);while(q.length&&l-q[0][4]>r*2.3)M.set(...q.shift())},set(x,y,z,r){const m=floor(r/d)+1,i0=round((x+R)/d),j0=round((z+R)/d);for(let j=max(0,j0-m);j<=min(N-1,j0+m);j++)for(let i=max(0,i0-m);i<=min(N-1,i0+m);i++){const e=hypot(i*d-R-x,j*d-R-z)/r;if(e<1){const h=y+r*.9*sqrt(1-e*e);if(h>T[j*N+i])T[j*N+i]=h;if(h>U[j*N+i])U[j*N+i]=h}}},
  done(){while(q.length)M.set(...q.shift())},save:()=>[T.slice(),U.slice()],load(a){T.set(a[0]);U.set(a[1]);q.length=0},
  /* 圆心该多高：脚下几处取个平均，软的，会陷下去一点 */
  sit(x,z,r){let a=0;for(const[u,v]of[[0,0],[.55,0],[-.55,0],[0,.55],[0,-.55]])a+=M.y(x+u*r,z+v*r);a/=5;let b=0,c=0;for(let i=0;i<8;i++){const q=i/8*TAU,X=cos(q),Z=sin(q);b+=M.y(x+X*.24,z+Z*.24);c+=M.y(x+X*.42,z+Z*.42)}/* 坑里的会被边上的托起来，不往下陷 */return a+max(0,min(.34,max(b/8-.03,c/8-.09)-a))+r*.6},clear(){if(B0){T.set(B0);U.set(B1)}else{T.fill(y0);U.fill(y0)}q.length=0}};return M};
/* 一圈一圈的奶油中间不留空：里头垫着一团实心的，贴着玻璃往下挂一截。
   从缝里看进去、咬开、尖尖底下，全是奶油 */
export const core=(M,wall)=>{const NA=84,NQ=15,NK=8,n=NA*(NQ+NK),P=new Float32Array(n*3),Q=new Float32Array(n*3),CO=new Float32Array(n*3).fill(1),AG=new Float32Array(n*2),ix=[],geo=new THREE.BufferGeometry();
  for(const[k,a,s]of[['position',P,3],['normal',Q,3],['color',CO,3],['aG',AG,2]])geo.setAttribute(k,new THREE.BufferAttribute(a,s));for(let j=0;j<NQ+NK-1;j++)for(let i=0;i<NA;i++){const e=(i+1)%NA,a=j*NA+i,b=j*NA+e;ix.push(a,b,a+NA,b,b+NA,a+NA)}geo.setIndex(ix);
  const mesh=K.shadowy(new THREE.Mesh(geo,sauceMat()));mesh.frustumCulled=false;let sv=null;const FL=new Float32Array(n),I0=ix.slice(),ia=geo.index.array;
  return{mesh,sync(c,g,t){for(let i=0;i<NA;i++){const a=i/NA*TAU,X=cos(a),Z=sin(a);let up=0,lo=0,lf=0;for(let j=0;j<NQ;j++){const q=j/(NQ-1)*.93,x=X*q,z=Z*q,h=M.top(x,z),l=M.low(x,z),f=cl((h-l-.05)/.12),y=l-.2+(h-.075-l+.2)*f,k=(j*NA+i)*3;const R=min(q,wall(y)-.02);FL[j*NA+i]=f;P[k]=X*R;P[k+1]=y;P[k+2]=Z*R;if(j===NQ-1){up=y;lo=l;lf=f}}
      for(let j=0;j<NK;j++){const v=(j+1)/NK,y=up+(min(up,lo-.05-.035*sin(a*3+1)-.02*sin(a*7))-up)*v*lf,e=max(0,(v-.7)/.3),R=max(.3,wall(y)-.006-.04*cl((y-.85)/.03)-.03*e*e*lf-(1-lf)*.25),k=((NQ+j)*NA+i)*3;FL[(NQ+j)*NA+i]=lf;P[k]=X*R;P[k+1]=y;P[k+2]=Z*R}}
    for(let i=0;i<n;i++){CO.set(c,i*3);AG[i*2]=g;AG[i*2+1]=1+t}/* 没挤到的地方，底下就什么都不垫 */let c0=0;for(let i=0;i<I0.length;i+=3)if(FL[I0[i]]+FL[I0[i+1]]+FL[I0[i+2]]>.03){ia[c0++]=I0[i];ia[c0++]=I0[i+1];ia[c0++]=I0[i+2]}ia.fill(0,c0);geo.index.needsUpdate=true;geo.setDrawRange(0,c0);geo.computeVertexNormals();for(const k of['position','color','aG'])geo.attributes[k].needsUpdate=true;sv=null},
    bite(p,r,d){sv=sv||[P.slice(),Q.slice()];scoop(P,Q,n,p,r,d);geo.attributes.position.needsUpdate=geo.attributes.normal.needsUpdate=true},heal(){if(sv){P.set(sv[0]);Q.set(sv[1]);sv=null;geo.attributes.position.needsUpdate=geo.attributes.normal.needsUpdate=true}}}};
/* 自己盘一座。先铺底、贴着杯口走一圈，往上怎么盘每回都不一样：
   0 圣代 一圈一圈往里收；1 高帽 最后几圈摞高；2 花边 一边走一边抖；3 一朵一朵 外圈一圈小朵，中间一大朵；4 三大团 */
export const SWIRL={k:0,p:0,d:1,turns:6.2,e:1.12,lx:0,lz:0,n:6,w:7,
  roll(sd){let x=Math.floor((sd??Math.random())*1e6)+11;const R=()=>(x=(x*1103515245+12345)%2147483648)/2147483648;for(let i=0;i<4;i++)R();const o=SWIRL,k=sd===0?0:floor(R()*5);o.k=sd==null&&k===o.k?(k+1+floor(R()*4))%5:k;if(sd===0){o.p=.9;o.d=1;o.turns=6.2;o.e=1.12;o.lx=o.lz=0;return}o.p=R()*TAU;o.d=R()<.5?-1:1;o.turns=5.7+1.1*R();o.e=.98+.28*R();const a=R()*TAU,l=.09*R();o.lx=cos(a)*l;o.lz=sin(a)*l;o.n=6+floor(R()*2);o.w=6+floor(R()*4)},
  /* 回来的是 x、z、粗细、第几笔 */
  at(t,h=1){const o=SWIRL,q=h**.75,sp=(R,a,r,k=0,u=0)=>[cos(a)*R+o.lx*u,sin(a)*R+o.lz*u,r,k],many=o.k>2,T0=many?.62:1,n=min(1,t/T0),a=o.d*n*o.turns*(many?.72:1)/q*TAU+o.p;
    if(n<1||!many){if(n<.24)return sp(.1+.72*(n/.24)**.7,a,.235);const cut=.44,u=max(0,(n-cut)/(1-cut));
      if(many)return sp(.82-.5*u,a,.235);
      if(o.k===1){const v=min(1,u/.62),w=max(0,(u-.62)/.38);return sp(.82*(1-v)**.9*(1-.0*w)+.17*sm3(v)*(1-w**3),a+o.d*w*TAU*1.1,.235-.06*u,0,u)}
      if(o.k===2)return sp(.82*(1-u)**o.e+.055*sin(a*o.w)*(1-u)*min(1,u*6),a,.235-.085*u,0,u);
      return sp(.82*(1-u)**o.e,a,.235-.085*u,0,u)}
    /* 一朵：原地转小半圈就提起来 */
    const N=o.k===3?o.n+1:4,f=min(.9999,(t-T0)/(1-T0))*N,i=floor(f),v=f-i,last=i===N-1,A=o.d*i/(N-1)*TAU+o.p,D=o.k===3?.57:.40,C=last?0:D,rr=o.k===3?(last?.07:.045):last?.05:.10,b=o.d*v*TAU*(last?1.5:1.25)+A;
    const m=(1-v)**.7;return[cos(A)*C+cos(b)*rr*m+(last?o.lx:0),sin(A)*C+sin(b)*rr*m+(last?o.lz:0),o.k===3?(last?.23:.17):last?.2:.25,i+1]}};
const sm3=v=>v*v*(3-2*v);
