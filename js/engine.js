/* 画面：手在动时画一遍；手一停，每帧挪一点镜头和灯，叠起来磨细 */
import * as THREE from './three.min.js';
/* 动的时候画小一点再放大：放大用带棱的那种，不发糊 */
const CR='vec4 cr(sampler2D t,vec2 u,vec2 s){vec2 p=u*s,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,a=(c-1.)/s,b=(c+w2/w)/s,d=(c+2.)/s;vec4 m=texture2D(t,b),l=texture2D(t,vec2(a.x,b.y)),r=texture2D(t,vec2(d.x,b.y)),o=texture2D(t,vec2(b.x,a.y)),e=texture2D(t,vec2(b.x,d.y));float k=w.x*w.y+(w0.x+w3.x)*w.y+w.x*(w0.y+w3.y);return clamp((m*w.x*w.y+(l*w0.x+r*w3.x)*w.y+w.x*(o*w0.y+e*w3.y))/k,min(m,min(min(l,r),min(o,e))),max(m,max(max(l,r),max(o,e))));}';
const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
export const CURVE='vec3 tone(vec3 c){return mix(c,.8+.2*(1.-exp(-(c-.8)/.2)),step(.8,c));}vec3 untone(vec3 c){c=min(c,.9985);return mix(c,.8-.2*log(max(vec3(1e-4),1.-(c-.8)/.2)),step(.8,c));}';
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
export const stage=(canvas,o={})=>{
  const r=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:!!o.keep});r.toneMapping=THREE.NoToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;r.info.autoReset=false;
  const H=THREE.HalfFloatType,rt=new THREE.WebGLRenderTarget(4,4,{type:H}),mv=new THREE.WebGLRenderTarget(4,4,{type:H,samples:4}),mk=()=>new THREE.WebGLRenderTarget(4,4,{type:H,depthBuffer:false});let A=mk(),B=mk(),w=4,h=4,n=0,q0=.8,den=1,bt=null;const lo=mk();
  const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));q.frustumCulled=false;qs.add(q);
  const add=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{a:{value:null},b:{value:null},k:{value:1}},vertexShader:VS,fragmentShader:'uniform sampler2D a,b;uniform float k;varying vec2 u;void main(){gl_FragColor=vec4(mix(texture2D(a,u).rgb,min(texture2D(b,u).rgb,vec3(24.)),k),1.);}'});
  const out=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{a:{value:null},f:{value:null},k:{value:1},t:{value:null},l:{value:lo.texture},s:{value:new THREE.Vector2(4,4)}},vertexShader:VS,fragmentShader:CURVE+CR+'uniform sampler2D a,f,t,l;uniform vec2 s;uniform float k;varying vec2 u;void main(){vec3 g=vec3(0.);if(k<1.){vec4 q=cr(f,u,s);g=max(vec3(0.),q.rgb+(untone(texture2D(t,u).rgb)-cr(l,u,s).rgb)*(1.-clamp(q.a,0.,1.)));}vec3 c=tone(mix(g,texture2D(a,u).rgb,k));c=mix(12.92*c,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));float d=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));gl_FragColor=vec4(c+(d-.5)/255.,1.);}'});
  const pass=(m,t)=>{q.material=m;r.setRenderTarget(t);r.render(qs,qc)};
  /* 背景：一张画，先反着算一遍，出来还是原色 */
  const bgM=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:null},c:{value:new THREE.Color('#fffdfb')},on:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:CURVE+'uniform sampler2D t;uniform vec3 c;uniform float on;varying vec2 u;void main(){gl_FragColor=vec4(untone(mix(c,texture2D(t,u).rgb,on)),0.);}'});
  const bg=new THREE.Mesh(new THREE.PlaneGeometry(2,2),bgM);bg.frustumCulled=false;bg.renderOrder=-99;
  const key=new THREE.DirectionalLight('#fff0dc',2.5),sky=new THREE.DirectionalLight('#fff4f0',1.25),K0=new THREE.Vector3(-3.6,6.4,5.2),S0=new THREE.Vector3(.8,8,2.4),T=new THREE.Vector3();
  for(const[l,z]of[[key,o.shadow||2048],[sky,1024]]){l.castShadow=true;l.shadow.mapSize.set(z,z);Object.assign(l.shadow.camera,{left:-3.4,right:3.4,top:4,bottom:-4,near:.5,far:22});l.shadow.bias=-.0008;l.shadow.normalBias=.022;l.shadow.radius=4}
  const S={r,key,sky,bg,get n(){return n},max:o.max||64,
    size(W,H2,d){r.setPixelRatio(d);r.setSize(W,H2,false);w=Math.round(W*d);h=Math.round(H2*d);den=Math.min(1,2/d);for(const t of[rt,A,B])t.setSize(w,h);S.scale(q0)},
    /* 动的时候画多大：0.45 到 1，跟着机器快慢走 */
    scale(k){q0=Math.max(.55,Math.min(1,k));const x=Math.round(w*q0*den),y=Math.round(h*q0*den);mv.setSize(x,y);lo.setSize(x,y);out.uniforms.s.value.set(x,y);bt=null;n=0},get q(){return q0},
    draw(scene,cam,moving){if(moving)n=0;if(n>=S.max)return false;r.info.reset();
      const oy=(S.oy||0)*h;if(!n){if(bt!==bgM.uniforms.t.value){bt=out.uniforms.t.value=bgM.uniforms.t.value;pass(bgM,lo)}cam.setViewOffset(w,h,0,oy,w,h);key.position.copy(K0);sky.position.copy(S0);r.setRenderTarget(mv);r.render(scene,cam);out.uniforms.a.value=out.uniforms.f.value=mv.texture;out.uniforms.k.value=0;pass(out,null);n=1;return true}
      cam.setViewOffset(w,h,hal(n,2)-.5,hal(n,3)-.5+oy,w,h);const a=hal(n,5)*6.283,q=Math.sqrt(hal(n,7))*1.15,b=hal(n,3)*6.283,s=Math.sqrt(hal(n,2))*.93;key.position.set(K0.x+Math.cos(a)*q,K0.y+Math.sin(a)*q*.6,K0.z+Math.sin(a)*q);sky.position.set(Math.cos(b)*s*9,Math.sqrt(1-s*s)*9,Math.sin(b)*s*9);
      r.setRenderTarget(rt);r.render(scene,cam);add.uniforms.a.value=A.texture;add.uniforms.b.value=rt.texture;add.uniforms.k.value=1/n;pass(add,B);[A,B]=[B,A];n++;
      out.uniforms.a.value=A.texture;out.uniforms.f.value=mv.texture;const k=Math.min(1,(n-2)/9);out.uniforms.k.value=k*k*(3-2*k);pass(out,null);return true}};
  return S};
/* 光渗进去：明暗交界放宽，暗处透出自己的颜色 */
export const soft=(m,wrap,glow)=>{m.onBeforeCompile=s=>{s.uniforms.uWr={value:new THREE.Color(...wrap)};s.uniforms.uGl={value:new THREE.Color(glow[0]).multiplyScalar(glow[1])};
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uWr,uGl;').replace('#include <lights_physical_pars_fragment>',THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );','reflectedLight.directDiffuse += directLight.color*clamp((dot(geometryNormal,directLight.direction)+uWr)/((1.+uWr)*(1.+uWr)),0.,1.)*diffuseBRDF;'))
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat sF=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));totalEmissiveRadiance+=uGl*(.35+.65*sF*sF);')};m.customProgramCacheKey=()=>'soft';return m};
