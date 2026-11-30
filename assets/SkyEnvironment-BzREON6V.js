import{d as e,n as t,o as n,t as r}from"./index-sgOrwM5B.js";import{a as i,c as a,d as o,f as s,g as c,h as l,i as u,l as d,m as f,n as p,o as m,p as h,s as g,t as _,u as v}from"./react-three-fiber.esm-CXzUwfjq.js";var y=parseInt(`187`.replace(/\D+/g,``)),b=e(n()),x=class extends s{constructor(){super({uniforms:{time:{value:0},fade:{value:1}},vertexShader:`
      uniform float time;
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 0.5);
        gl_PointSize = size * (30.0 / -mvPosition.z) * (3.0 + sin(time + 100.0));
        gl_Position = projectionMatrix * mvPosition;
      }`,fragmentShader:`
      uniform sampler2D pointTexture;
      uniform float fade;
      varying vec3 vColor;
      void main() {
        float opacity = 1.0;
        if (fade == 1.0) {
          float d = distance(gl_PointCoord, vec2(0.5, 0.5));
          opacity = 1.0 / (1.0 + exp(16.0 * (d - 0.25)));
        }
        gl_FragColor = vec4(vColor, opacity);

        #include <tonemapping_fragment>
	      #include <${y>=154?`colorspace_fragment`:`encodings_fragment`}>
      }`})}},S=e=>new c().setFromSpherical(new h(e,Math.acos(1-Math.random()*2),Math.random()*2*Math.PI)),C=b.forwardRef(({radius:e=100,depth:t=50,count:n=5e3,saturation:r=0,factor:a=4,fade:o=!1,speed:s=1},c)=>{let l=b.useRef(null),[u,d,f]=b.useMemo(()=>{let o=[],s=[],c=Array.from({length:n},()=>(.5+.5*Math.random())*a),l=new i,u=e+t,d=t/n;for(let e=0;e<n;e++)u-=d*Math.random(),o.push(...S(u).toArray()),l.setHSL(e/n,r,.9),s.push(l.r,l.g,l.b);return[new Float32Array(o),new Float32Array(s),new Float32Array(c)]},[n,t,a,e,r]);p(e=>l.current&&(l.current.uniforms.time.value=e.clock.elapsedTime*s));let[m]=b.useState(()=>new x);return b.createElement(`points`,{ref:c},b.createElement(`bufferGeometry`,null,b.createElement(`bufferAttribute`,{attach:`attributes-position`,args:[u,3]}),b.createElement(`bufferAttribute`,{attach:`attributes-color`,args:[d,3]}),b.createElement(`bufferAttribute`,{attach:`attributes-size`,args:[f,1]})),b.createElement(`primitive`,{ref:l,object:m,attach:`material`,blending:2,"uniforms-fade-value":o,depthWrite:!1,transparent:!0,vertexColors:!0}))}),w=t(),T=`/assets/air-sky`,E=20,D=18,O=20,k=760,A=[-100,50],j={day:{top:`#00b3ff`,middle:`#55caff`,bottom:`#c7e9ff`,cloud:`#ffffff`},dusk:{top:`#5f6fd8`,middle:`#ff8172`,bottom:`#ffd6a3`,cloud:`#ffe5dc`},night:{top:`#081a49`,middle:`#136a95`,bottom:`#1a9bad`,cloud:`#dcecff`}},M=`
  uniform vec2 uDepth;
  varying vec2 vUv;
  varying float vDepth;
  varying vec2 vViewportUv;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vec4 viewPosition = viewMatrix * worldPosition;
    gl_Position = projectionMatrix * viewPosition;
    vec3 ndc = gl_Position.xyz / gl_Position.w;
    vViewportUv = ndc.xy * 0.5 + 0.5;
    float depth = (worldPosition.z - uDepth.x) / (uDepth.y - uDepth.x);
    vDepth = clamp(depth, 0.0, 1.0);
  }
`,N=`
  uniform sampler2D uCloud;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyMiddle;
  uniform vec3 uSkyBottom;
  uniform vec3 uCloudTint;
  uniform float uIntro;
  varying vec2 vUv;
  varying float vDepth;
  varying vec2 vViewportUv;

  void main() {
    vec4 tex = texture2D(uCloud, vUv);
    float nearFade = 1.0 - pow(vDepth, 10.0);
    float farFade = 1.0 - pow(1.0 - vDepth, 1.5);
    float alpha = min(1.0, tex.a * nearFade * farFade * uIntro * 1.12);
    if (alpha < 0.003) discard;

    float skyY = clamp(vViewportUv.y, 0.0, 1.0);
    vec3 skyColor = skyY < 0.48
      ? mix(uSkyBottom, uSkyMiddle, skyY / 0.48)
      : mix(uSkyMiddle, uSkyTop, (skyY - 0.48) / 0.52);
    vec3 averageSky = (uSkyTop + uSkyMiddle + uSkyBottom) / 3.0;
    float skyBrightness = dot(averageSky, vec3(0.2126, 0.7152, 0.0722));
    vec3 litCloud = tex.rgb * uCloudTint * clamp(skyBrightness * 3.0, 0.66, 1.0);
    litCloud = mix(averageSky, litCloud, clamp(skyBrightness * 2.0, 0.0, 1.0));
    float depthMix = smoothstep(0.08, 0.6, vDepth);
    litCloud = mix(litCloud, uCloudTint, smoothstep(0.12, 0.72, vDepth) * 0.58);
    vec3 color = mix(skyColor, litCloud, depthMix);
    gl_FragColor = vec4(color, alpha);
  }
`;function P(e){let[t,n]=(0,b.useState)(()=>typeof window<`u`&&window.matchMedia(e).matches);return(0,b.useEffect)(()=>{let t=window.matchMedia(e),r=()=>n(t.matches);return r(),t.addEventListener(`change`,r),()=>t.removeEventListener(`change`,r)},[e]),t}function F(e=23){let t=e;return{next(){let e=1e4*Math.sin(t++);return e-Math.floor(e)},skip(e){t+=e}}}function I(e,t,n){return e*(1-n)+t*n}function L(e,t,n,r,i,a=-1){let o=[],s=t*r*.5;for(let r=0;r<O;r+=1){let c=(1-(1-r/O)**3)*s,l=r%2==0?1:-1,u=c*Math.cos(Math.PI/2+Math.PI*2/O*l*r),d=I(.5,1.25,(s?Math.abs(u)/s:0)**2)+(e.next()-.5)*.5;i||(d*=.5),o.push({x:n.x+u,y:n.y+d*t*.5-(e.next()-.5),z:n.z+(e.next()-.5),baseScale:d,rotation:e.next()*Math.PI*2,direction:e.next()<.5?1:-1,speed:.5+e.next()*.5,animated:i,row:a,phase:e.next()*Math.PI*2})}return o}function R(e,t){let n=F(23),r=[];for(let i=0;i<E;i+=1){let a=Math.PI/2+(n.next()-.5)*Math.PI*1.75,o=I(e.width*.5,e.width,n.next()),s=I(e.height*.5,e.height/1.5,n.next()),c={x:Math.cos(a)*o,y:Math.sin(a)*s,z:I(A[0],A[1],i/E)};r.push(...L(n,t,c,I(1,3,n.next()),!0))}n.skip(5);let i=n.next()<.5?0:1;for(let a=0;a<D;a+=1){let o=a%2===i?1:-1,s={x:e.width*.52*o,y:e.height/3-a*e.height*.62-(n.next()-.5)*e.height*.28,z:-(n.next()-.5)*100};s.x*=I(1,2,1-Math.abs(s.z)/100),r.push(...L(n,t,s,1,!1,a))}return r}function z({mode:e,reducedMotion:t,onAssetError:n}){let c=(0,b.useRef)(null),h=(0,b.useRef)([]),_=(0,b.useRef)(null),y=(0,b.useRef)(null),x=(0,b.useRef)(!0),S=(0,b.useRef)(0),C=(0,b.useRef)(null),E=(0,b.useRef)(e),D=(0,b.useMemo)(()=>new d,[]),{gl:O,scene:P,viewport:F}=u(),L=F.width<80?18:22,z=`${F.width.toFixed(2)}-${F.height.toFixed(2)}-${L.toFixed(2)}`,B=(0,b.useMemo)(()=>new v(L,L),[L]),V=(0,b.useMemo)(()=>{let t=j[e];return new s({uniforms:{uCloud:{value:null},uDepth:{value:new l(...A)},uSkyTop:{value:new i(t.top)},uSkyMiddle:{value:new i(t.middle)},uSkyBottom:{value:new i(t.bottom)},uCloudTint:{value:new i(t.cloud)},uIntro:{value:0}},vertexShader:M,fragmentShader:N,transparent:!0,depthWrite:!1,toneMapped:!1})},[]);return(0,b.useEffect)(()=>{h.current=R(F,L).sort((e,t)=>e.z-t.z)},[z]),(0,b.useEffect)(()=>{let e=new f;e.setCrossOrigin(`anonymous`);let t=!1;return e.load(`${T}/cloud.png`,e=>{if(t)return e.dispose();e.colorSpace=o,e.anisotropy=Math.min(8,O.capabilities.getMaxAnisotropy()),e.needsUpdate=!0,_.current=e,V.uniforms.uCloud.value=e},void 0,()=>n?.()),()=>{t=!0,_.current?.dispose(),_.current=null}},[O,V,n]),(0,b.useEffect)(()=>{let e=new m;e.setPath(`${T}/`);let t=!1;return e.load([`px.webp`,`nx.webp`,`py.webp`,`ny.webp`,`pz.webp`,`nz.webp`],e=>{if(t)return e.dispose();e.colorSpace=o,y.current=e,P.environment=e}),()=>{t=!0,P.environment===y.current&&(P.environment=null),y.current?.dispose(),y.current=null}},[P]),(0,b.useEffect)(()=>{let e=()=>{x.current=document.visibilityState===`visible`};return e(),document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,b.useEffect)(()=>{c.current?.instanceMatrix.setUsage(g)},[]),(0,b.useEffect)(()=>{if(E.current===e)return;let n=j[e];C.current={startedAt:performance.now(),duration:t?150:r,fromTop:V.uniforms.uSkyTop.value.clone(),fromMiddle:V.uniforms.uSkyMiddle.value.clone(),fromBottom:V.uniforms.uSkyBottom.value.clone(),fromCloud:V.uniforms.uCloudTint.value.clone(),toTop:new i(n.top),toMiddle:new i(n.middle),toBottom:new i(n.bottom),toCloud:new i(n.cloud)},E.current=e},[V,e,t]),(0,b.useEffect)(()=>()=>B.dispose(),[B]),(0,b.useEffect)(()=>()=>V.dispose(),[V]),p((e,n)=>{let r=c.current;if(!r||!x.current||!V.uniforms.uCloud.value)return;if(C.current){let e=C.current,t=Math.min((performance.now()-e.startedAt)/e.duration,1),n=a.smoothstep(t,0,1);V.uniforms.uSkyTop.value.lerpColors(e.fromTop,e.toTop,n),V.uniforms.uSkyMiddle.value.lerpColors(e.fromMiddle,e.toMiddle,n),V.uniforms.uSkyBottom.value.lerpColors(e.fromBottom,e.toBottom,n),V.uniforms.uCloudTint.value.lerpColors(e.fromCloud,e.toCloud,n),t>=1&&(C.current=null)}S.current=Math.min(1,S.current+Math.min(n,1/30)*(t?9:2.4)),V.uniforms.uIntro.value=S.current;let i=e.clock.elapsedTime,o=Math.max(document.documentElement.scrollHeight-window.innerHeight,1),s=(t?0:window.scrollY/o)*F.height*17*.62,l=!1;if(!t)for(let e of h.current)e.animated&&(e.z+=n*10,e.rotation+=n*e.speed*e.direction*.05,e.z>A[1]&&(e.z=A[0],l=!0));l&&h.current.sort((e,t)=>e.z-t.z),h.current.forEach((e,n)=>{let a=(e.z-A[0])/(A[1]-A[0]),o=e.animated?0:I(.58,1.08,a),c=t||!e.animated?0:Math.sin(i*.07+e.phase)*L*.025,l=t||!e.animated?0:Math.cos(i*.055+e.phase)*L*.014,u=t?0:Math.sin(e.rotation*10)*.1;D.position.set(e.x+c,e.y+l+s*o,e.z),D.scale.setScalar(Math.max(.12,e.baseScale+u)),D.rotation.set(0,0,e.rotation),D.updateMatrix(),r.setMatrixAt(n,D.matrix)}),r.instanceMatrix.needsUpdate=!0}),(0,w.jsx)(`instancedMesh`,{ref:c,args:[B,V,k],frustumCulled:!1,renderOrder:2})}function B({mode:e,compact:t,reducedMotion:n}){let i=(0,b.useRef)(null),o=+(e===`night`),s=(0,b.useRef)({from:o,target:o,value:o,start:0});return(0,b.useLayoutEffect)(()=>{let e=i.current,t=e.material;t.uniforms.uWeatherOpacity||(t.uniforms.uWeatherOpacity={value:s.current.value},t.fragmentShader=`uniform float uWeatherOpacity;
`+t.fragmentShader.replace(`#include <tonemapping_fragment>`,`gl_FragColor.a *= uWeatherOpacity;
#include <tonemapping_fragment>`),t.needsUpdate=!0),e.visible=s.current.value>0},[]),p(()=>{let t=s.current,o=+(e===`night`),c=performance.now();o!==t.target&&(t.from=t.value,t.target=o,t.start=c);let l=a.smoothstep(c-t.start,0,n?150:r);t.value=a.lerp(t.from,o,l);let u=i.current;u?.material.uniforms.uWeatherOpacity&&(u.visible=t.value>0,u.material.uniforms.uWeatherOpacity.value=t.value)}),(0,w.jsx)(C,{ref:i,radius:180,depth:70,count:t?500:900,factor:3,saturation:.08,fade:!0,speed:n?0:.06,fog:!1})}function V({mode:e,reducedMotion:t,compact:n,onAssetError:r}){return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(B,{mode:e,compact:n,reducedMotion:t}),(0,w.jsx)(z,{mode:e,reducedMotion:t,onAssetError:r})]})}function H(){if(typeof document>`u`)return!0;try{let e=document.createElement(`canvas`);return!!(e.getContext(`webgl2`)||e.getContext(`webgl`))}catch{return!1}}function U({mode:e=`day`,source:t=`clouds`,customVideo:n,poster:r,onVideoError:i}){let a=P(`(max-width: 780px)`),o=P(`(prefers-reduced-motion: reduce)`),[s,c]=(0,b.useState)(()=>!H()),l=t===`custom`?n:`/assets/hero-four-seasons.webm`,u=(0,b.useMemo)(()=>()=>c(!0),[]);return(0,b.useEffect)(()=>{t===`clouds`&&c(!H())},[t]),(0,w.jsxs)(`div`,{className:`sky-environment`,"data-sky-mode":e,"data-sky-source":t,"aria-hidden":`true`,children:[t===`clouds`?s?(0,w.jsx)(`div`,{className:`sky-webgl-fallback`}):(0,w.jsx)(_,{className:`sky-canvas`,camera:{position:[0,0,100],fov:a?52:48,near:.1,far:320},dpr:a?[.75,1.15]:[1,1.5],gl:{antialias:!a,alpha:!0,powerPreference:`high-performance`},fallback:(0,w.jsx)(`div`,{className:`sky-webgl-fallback`}),onCreated:({gl:e})=>{e.setClearColor(0,0)},children:(0,w.jsx)(V,{mode:e,reducedMotion:o,compact:a,onAssetError:u})}):(0,w.jsx)(`div`,{className:`sky-video-layer`,style:{backgroundImage:`url("${r}")`},children:l&&(0,w.jsxs)(`video`,{autoPlay:!o,muted:!0,loop:!0,playsInline:!0,poster:r,onError:i,children:[(0,w.jsx)(`source`,{src:l,type:l.endsWith(`.webm`)?`video/webm`:void 0}),t===`fourSeasons`&&(0,w.jsx)(`source`,{src:`/assets/hero-four-seasons.mp4`,type:`video/mp4`})]},`${t}-${l}`)}),[`day`,`dusk`,`night`].map(e=>(0,w.jsx)(`div`,{className:`sky-readability`,"data-scene":e},e))]})}export{U as default};