/* 灌进杯子里的酱，贴着玻璃看得见的那一面。每一格先量好苹果离玻璃有多远，
   稀的一路往下滑，在杯底积起来；稠的走不动，就卡在缝里，把缝填满 */
import*as K from'./candy.js';import{SAUCE}from'./sauce.js';import{soft}from'./engine.js';
const{THREE,V,M}=K,{sin,cos,abs,sqrt,max,min,floor,ceil,round,hypot,atan2,PI}=Math,TAU=PI*2,cl=(v,a=0,b=1)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const NU=228,NV=92,n=NU*NV,Y0=-.945,Y1=.84,dy=(Y1-Y0)/(NV-1);
/* 酱长什么样，是一个像素一个像素算的：边磨圆，中间鼓起来，薄的透亮，厚的发深 */
const GL=`
uniform sampler2D uF,uK;varying vec2 vS;varying vec3 vTu,vTv;float sC,sH,sG,sE;vec2 sD;vec3 sK;
float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec4 bs(float x){float y=1.-x;return vec4(y*y*y,3.*x*x*x-6.*x*x+4.,3.*y*y*y-6.*y*y+4.,x*x*x)/6.;}
vec4 bd(float x){float y=1.-x;return vec4(-y*y,3.*x*x-4.*x,-3.*y*y+4.*y,x*x)*.5;}
void sauce(vec2 p){p+=1.3*(vec2(vn(p*vec2(.16,.1)),vn(p*vec2(.16,.1)+19.))-.5);vec2 i=floor(p),f=p-i;vec4 wx=bs(f.x),wy=bs(f.y),dx=bd(f.x),dy=bd(f.y),v=vec4(0),gx=vec4(0),gy=vec4(0);vec3 k=vec3(0);float kw=1e-4;
 for(int b=0;b<4;b++)for(int a=0;a<4;a++){int X=int(i.x)+a-1,Y=clamp(int(i.y)+b-1,0,${NV-1});X=X<0?X+${NU}:X>=${NU}?X-${NU}:X;vec4 t=texelFetch(uF,ivec2(X,Y),0);v+=t*wx[a]*wy[b];gx+=t*dx[a]*wy[b];gy+=t*wx[a]*dy[b];float w=wx[a]*wy[b]*(t.x+1e-3);k+=texelFetch(uK,ivec2(X,Y),0).rgb*w;kw+=w;}
 sC=v.x;sH=v.y;sG=v.z/max(v.x,.05);sK=k/kw;sE=clamp((sC-.44)*2.1,0.,1.);float r=sqrt(1.-(1.-sE)*(1.-sE)),t=.035+.6*min(sH,.13),q=(1.-sE)/max(r,.22)*2.1*step(sE,.999);
 sD=vec2(q*gx.x*t+r*.55*gx.y,q*gx.x*0.+q*gy.x*t+r*.55*gy.y);
 float m=(1.-sG)*.012;vec2 e=vec2(.35,0);float n0=vn(p*.42);sD+=m*r*vec2(vn((p+e.xy)*.42)-n0,vn((p+e.yx)*.42)-n0)/.35;}
`;
const look=()=>{const m=soft(M({color:'#fff',roughness:1,clearcoat:1,clearcoatRoughness:.06,side:2,transparent:true}),[.4,.36,.34],['#fff0e4',.03]),o=m.onBeforeCompile,tx=()=>{const t=new THREE.DataTexture(new Float32Array(n*4),NU,NV,THREE.RGBAFormat,THREE.FloatType);t.needsUpdate=true;return t},F=tx(),C=tx();m.onBeforeCompile=s=>{o(s);s.uniforms.uF={value:F};s.uniforms.uK={value:C};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aS;attribute vec3 aT;varying vec2 vS;varying vec3 vTu,vTv;').replace('#include <begin_vertex>','#include <begin_vertex>\nvS=aS;vTu=normalMatrix*aT;vTv=normalMatrix*vec3(0,1,0);');
  const R=(a,b)=>{s.fragmentShader=s.fragmentShader.replace(`#include <${a}>`,`#include <${a}>\n${b}`)};R('common',GL);R('clipping_planes_fragment','sauce(vS);if(sC<.44)discard;');
  R('color_fragment','{float z=smoothstep(.012,.1,sH)*(.35+.65*sE);diffuseColor.rgb=pow(sK,vec3(mix(1.,mix(1.12,1.6,z),sG*sG)));diffuseColor.a=mix(1.,mix(.84,.985,z),sG*sG);}');R('roughnessmap_fragment','roughnessFactor=mix(.74,.16,sG);');
  R('normal_fragment_maps',`vec2 sl=vec2(sD.x/${(.86*TAU/NU).toFixed(5)},sD.y/${dy.toFixed(5)})*1.5;sl/=sqrt(1.+dot(sl,sl)*.55);normal=normalize(normal-normalize(vTu)*sl.x-normalize(vTv)*sl.y);`);R('clearcoat_normal_fragment_maps','clearcoatNormal=normal;');R('lights_physical_fragment','material.clearcoat=sG*sG;');R('emissivemap_fragment','{float a=max(dot(normal,normalize(vec3(-.52,.24,.82))),0.),b=max(dot(normal,normalize(vec3(.72,.1,.69))),0.);totalEmissiveRadiance+=diffuseColor.rgb*.16+sG*sG*(vec3(1.,.97,.92)*(.85*smoothstep(.972,.994,a)*smoothstep(.1,.5,sE)*(1.-smoothstep(.93,1.,sE)*.8))+diffuseColor.rgb*(.6*smoothstep(.9,.99,b)+.35*(1.-sE)));}')};m.customProgramCacheKey=()=>'seep';return{m,F,C}};
export const seep=()=>{const f32=()=>new Float32Array(n),H=f32(),HS=f32(),CAP=f32().fill(.16),c=[f32(),f32(),f32()],G=f32(),Q=f32(),vol=new Float32Array(SAUCE.length),geo=new THREE.BufferGeometry(),A={position:[],normal:[],aS:[],aT:[]},ix=[],SU=114,SV=8;
  for(let j=0;j<=SV;j++)for(let i=0;i<=SU;i++){const a=i/SU*TAU,y=mix(Y0,Y1,j/SV),r=K.cupR(y)-.009;A.position.push(cos(a)*r,y,sin(a)*r);A.normal.push(cos(a),0,sin(a));A.aT.push(-sin(a),0,cos(a));A.aS.push(i/SU*NU,j/SV*(NV-1));if(i<SU&&j<SV){const q=j*(SU+1)+i;ix.push(q,q+SU+1,q+1,q+1,q+SU+1,q+SU+2)}}for(const k in A)geo.setAttribute(k,new THREE.Float32BufferAttribute(A[k],k==='aS'?2:3));geo.setIndex(ix);
  const L=look(),g=K.shadowy(new THREE.Mesh(geo,L.m));g.frustumCulled=false;g.castShadow=false;g.renderOrder=1;let dirty=true,live=0;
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
    const f=L.F.image.data,q=L.C.image.data;for(let k=0;k<n;k++){f[k*4]=min(1,HS[k]/.0125)}/* 顺着往下流的方向多磨几遍，边就不毛了 */const B=(d,m)=>{const T=new Float32Array(n);for(let k=0;k<n;k++)T[k]=f[k*4];for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){let v=0,w=0;for(let e=-m;e<=m;e++){const J=d?j+e:j,I=d?i:(i+e+NU)%NU;if(J<0||J>=NV)continue;const u=m+1-abs(e);v+=T[J*NU+I]*u;w+=u}f[(j*NU+i)*4]=v/w}};B(1,3);B(0,1);B(1,2);for(let k=0;k<n;k++){const v=f[k*4]=min(1,f[k*4]*1.12);f[k*4+1]=HS[k];f[k*4+2]=G[k]*v;q[k*4]=c[0][k];q[k*4+1]=c[1][k];q[k*4+2]=c[2][k]}L.F.needsUpdate=L.C.needsUpdate=true;return true},
  clear(){H.fill(0);vol.fill(0);live=0;dirty=true},total:()=>vol.reduce((a,b)=>a+b,0),
  /* 拍照牵线：镜头这一面，最厚的那一处 */
  find(phi,x){let b=0,q=null;for(let j=6;j<NV-24;j++)for(let i=0;i<NU;i++){const k=j*NU+i,w=i/NU*TAU-phi,s=sin(w)+x*cos(w);if(sin(w)>.55&&HS[k]>.014){const v=s+min(HS[k],.1)*4;if(v>b){b=v;q=V(cos(i/NU*TAU)*K.cupR(Y0+j*dy),Y0+j*dy,sin(i/NU*TAU)*K.cupR(Y0+j*dy))}}}return q}};return O};
