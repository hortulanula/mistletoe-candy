/* 裱花袋挤出来的一整条奶油：有粗细、有棱，一圈压着一圈往上盘。
   刮刀是在这条奶油上真的把它压平，刀口过的地方留下细纹 */
import*as K from'./candy.js';import{SAUCE,GRIT,sauceMat}from'./sauce.js';
const{THREE,V}=K,{sin,cos,abs,sqrt,max,min,floor,round,hypot,PI}=Math,TAU=PI*2,cl=(v,a=0,b=1)=>max(a,min(b,v)),NS=44,NR=1500,STEP=.034;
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
  const px=new Float32Array(NS),py=new Float32Array(NS);
  const ring=(c,t,up,r,l,join)=>{if(m>=NR)return;const sd=V().crossVectors(t,up).normalize(),u2=V().crossVectors(sd,t).normalize(),T=TIP[O.tip];for(let i=0;i<NS;i++){const f=i/NS*TAU,q=T.f(f,l),k=1+.02*(K.n3(cos(f)*3+l*7,l*5,sin(f)*3)-.5);px[i]=q[0]*k*T.r;py[i]=q[1]*k*T.r}
    for(let i=0;i<NS;i++){const e=(i+1)%NS,w=(i+NS-1)%NS,x=py[e]-py[w],y=px[w]-px[e],q=hypot(x,y)||1,a=(m*NS+i)*3;for(let j=0;j<3;j++){const A=sd.getComponent(j),B=u2.getComponent(j);P[a+j]=c.getComponent(j)+(A*px[i]+B*py[i])*r;Q[a+j]=(A*x+B*y)/q;CO[a+j]=col[j]}AG[(m*NS+i)*2]=gl;AG[(m*NS+i)*2+1]=1+gt;
      /* 软的：底下空着就往下塌，一直贴到东西上；碰到玻璃就停 */
      if(O.under&&r>.02){if(Q[a+1]<-.1){const g=P[a+1]-O.under(P[a],P[a+2])+.04;if(g>0)P[a+1]-=min(g,.42)*min(1,(-Q[a+1]-.1)*2)}const w=O.wall(P[a+1]),q=hypot(P[a],P[a+2]);const x=q-w+.035;if(x>0){const e=Math.exp(-x/.035),R=(w-.035*e)/q,nx=P[a]/q,nz=P[a+2]/q;P[a]*=R;P[a+2]*=R;Q[a]=Q[a]*e+nx*(1-e);Q[a+1]*=e;Q[a+2]=Q[a+2]*e+nz*(1-e);const l=hypot(Q[a],Q[a+1],Q[a+2])||1;Q[a]/=l;Q[a+1]/=l;Q[a+2]/=l}}}
    if(join)for(let i=0;i<NS;i++){const a=(m-1)*NS+i,b=(m-1)*NS+(i+1)%NS;ix[ni++]=a;ix[ni++]=a+NS;ix[ni++]=b;ix[ni++]=b;ix[ni++]=a+NS;ix[ni++]=b+NS}m++};
  const O={mesh,vol,get n(){return m},get full(){return m>NR-30},fresh:true,tip:0,
  begin(){st=null},
  /* 往前挤到 c。粗细 r，朝外 up，第 s 种酱 */
  to(c,up,r,s){const q=SAUCE[s];if(!st){st={c:c.clone(),t:null,l:0,up:up.clone(),r};if(m===0||!vol[s]){col=[...q[3]];gl=q[1];gt=GRIT[s]||0}return}const d=c.clone().sub(st.c),D=d.length();if(D<STEP)return;d.divideScalar(D);const k=1-Math.exp(-D/.09);for(let j=0;j<3;j++)col[j]+=(q[3][j]-col[j])*k;gl+=(q[1]-gl)*k;gt+=((GRIT[s]||0)-gt)*k;
    if(!st.t){d.addScaledVector(up,-d.dot(up)*.9).normalize();st.t=d;const z=c.clone();ring(st.c.clone().addScaledVector(d,-r*.85),d,up,.001,0,false);for(let i=1;i<=9;i++){const a=i/9*PI/2;ring(st.c.clone().addScaledVector(d,-r*.85*cos(a)),d,up,r*sin(a),0,true)}}
    st.t.lerp(d,.6).normalize();st.l+=D;ring(c,st.t,up,r,st.l,true);st.c.copy(c);st.up.copy(up);st.r=r;vol[s]+=D*r*r*20;O.fresh=true;O.mv=true},
  /* 提起来：尾巴往外一挑，收成个小尖 */
  end(k=1,tuck=0){if(st?.t){const up=st.up,t=st.t.clone(),c=st.c.clone(),r=st.r,sd=V().crossVectors(t,up).normalize();for(let i=1;i<=11;i++){const u=i/11;t.lerp(up,tuck?-.03:.22).normalize();c.addScaledVector(t,.026*k*(r/.2)).addScaledVector(up,.016*k*(r/.2)-tuck*r*.085);ring(c,t,V().crossVectors(sd,t),r*(1-u)**.75+.002,st.l+u*.2,true)}O.mv=true}st=null},
  sync(){if(!O.mv)return false;O.mv=false;flush();return true},
  /* 刀压过去：p 刀口的位置，dir 走的方向 */
  brush(p,dir,R=.24){let c=V(),N=V(),w=0;const id=[],cc=[0,0,0,0];const nn=V();for(let i=0;i<m*NS;i++){const x=P[i*3]-p.x,y=P[i*3+1]-p.y,z=P[i*3+2]-p.z,d=x*x+y*y+z*z;if(d<R*R&&AG[i*2+1]>.5)id.push([i,sqrt(d)/R])}if(id.length<6)return;for(const[i]of id)nn.add(V(Q[i*3],Q[i*3+1],Q[i*3+2]));nn.normalize();const ok=id.filter(([i])=>Q[i*3]*nn.x+Q[i*3+1]*nn.y+Q[i*3+2]*nn.z>.15);if(ok.length<4)return;for(const[i,d]of ok){const k=1-d*d;c.x+=P[i*3]*k;c.y+=P[i*3+1]*k;c.z+=P[i*3+2]*k;for(let j=0;j<3;j++)cc[j]+=CO[i*3+j]*k;cc[3]+=AG[i*2]*k;w+=k}c.divideScalar(w);const sd=V().crossVectors(nn,dir).normalize();
    for(const[i,d]of ok){const x=P[i*3]-c.x,y=P[i*3+1]-c.y,z=P[i*3+2]-c.z,h=x*nn.x+y*nn.y+z*nn.z,u=x*sd.x+y*sd.y+z*sd.z,g=.007*sin(u*95)+.005*sin(u*41+1),k=(1-d*d)*(h>g?.5:.28),dv=(g-h)*k;P[i*3]+=nn.x*dv;P[i*3+1]+=nn.y*dv;P[i*3+2]+=nn.z*dv;for(let j=0;j<3;j++)CO[i*3+j]+=(cc[j]/w-CO[i*3+j])*.12*(1-d);AG[i*2]+=(cc[3]/w-AG[i*2])*.12*(1-d)}O.nr=true;O.mv=true;O.fresh=true},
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
  /* 真正的底：奶油往下塌，塌到这儿为止 */
  floor:(x,z)=>M.y(x,z,U),
  /* 刚挤出来的先不算数，免得自己骑在自己尾巴上 */
  add(x,y,z,r,l){q.push([x,y,z,r,l]);while(q.length&&l-q[0][4]>r*2.3)M.set(...q.shift())},set(x,y,z,r){const m=floor(r/d)+1,i0=round((x+R)/d),j0=round((z+R)/d);for(let j=max(0,j0-m);j<=min(N-1,j0+m);j++)for(let i=max(0,i0-m);i<=min(N-1,i0+m);i++){const e=hypot(i*d-R-x,j*d-R-z)/r;if(e<1){const h=y+r*.9*sqrt(1-e*e);if(h>T[j*N+i])T[j*N+i]=h;if(h>U[j*N+i])U[j*N+i]=h}}},
  done(){while(q.length)M.set(...q.shift())},
  /* 圆心该多高：脚下几处取个平均，软的，会陷下去一点 */
  sit(x,z,r){let a=0;for(const[u,v]of[[0,0],[.55,0],[-.55,0],[0,.55],[0,-.55]])a+=M.y(x+u*r,z+v*r);return a/5+r*.6},clear(){if(B0){T.set(B0);U.set(B1)}else{T.fill(y0);U.fill(y0)}q.length=0}};return M};
/* 自己盘一座：外圈贴着杯口，越往上越收 */
export const SWIRL={turns:6.2,at:(t,h=1)=>{const a=t*SWIRL.turns/h**.75*TAU+.9,u=max(0,(t-.44)/.56),R=t<.24?.1+.72*(t/.24)**.7:.82*(1-u)**1.12;return[cos(a)*R,sin(a)*R,.235-.085*u]}};
