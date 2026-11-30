import{d as e,n as t,o as n}from"./index-sgOrwM5B.js";import{a as r,c as i,d as a,f as o,h as s,i as c,l,m as u,n as d,r as f,s as p,t as m,u as h}from"./react-three-fiber.esm-CXzUwfjq.js";var g=e(n(),1),_=t(),v=-108,y=new s(v,26),b=`/assets/air-sky/cloud.png`,x={day:{top:`#00b3ff`,middle:`#55caff`,bottom:`#c7e9ff`,cloud:`#ffffff`},dusk:{top:`#5f6fd8`,middle:`#ff8172`,bottom:`#ffd6a3`,cloud:`#ffe5dc`},night:{top:`#081a49`,middle:`#136a95`,bottom:`#1a9bad`,cloud:`#dcecff`}},S=`
  uniform vec2 uDepth;
  varying vec2 vUv;
  varying float vDepth;
  varying vec2 vScreenUv;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vec4 viewPosition = viewMatrix * worldPosition;
    gl_Position = projectionMatrix * viewPosition;
    vScreenUv = gl_Position.xy / gl_Position.w * 0.5 + 0.5;
    vDepth = clamp((worldPosition.z - uDepth.x) / (uDepth.y - uDepth.x), 0.0, 1.0);
  }
`,C=`
  uniform sampler2D uCloud;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyMiddle;
  uniform vec3 uSkyBottom;
  uniform vec3 uCloudTint;
  uniform float uFrontLayer;
  varying vec2 vUv;
  varying float vDepth;
  varying vec2 vScreenUv;

  void main() {
    vec4 tex = texture2D(uCloud, vUv);
    float body = smoothstep(0.025, 0.58, tex.a);
    float farFade = smoothstep(0.0, 0.12, vDepth);
    float nearFade = 1.0 - smoothstep(0.82, 1.0, vDepth);
    float rearBand = 1.0 - smoothstep(0.58, 0.78, vDepth);
    float frontBand = smoothstep(0.48, 0.67, vDepth);
    float leftEdge = 1.0 - smoothstep(0.05, 0.24, vScreenUv.x);
    float rightEdge = smoothstep(0.76, 0.95, vScreenUv.x);
    float edgeMask = max(leftEdge, rightEdge);
    float layerMask = mix(rearBand, frontBand * edgeMask, uFrontLayer);
    float depthOpacity = mix(0.2, 0.58, smoothstep(0.08, 0.76, vDepth));
    float layerOpacity = mix(0.72, 0.46, uFrontLayer);
    float alpha = tex.a * body * farFade * nearFade * layerMask * depthOpacity * layerOpacity;
    if (alpha < 0.003) discard;

    float skyY = clamp(vScreenUv.y, 0.0, 1.0);
    vec3 skyColor = skyY < 0.48
      ? mix(uSkyBottom, uSkyMiddle, skyY / 0.48)
      : mix(uSkyMiddle, uSkyTop, (skyY - 0.48) / 0.52);
    vec3 averageSky = (uSkyTop + uSkyMiddle + uSkyBottom) / 3.0;
    float skyBrightness = dot(averageSky, vec3(0.2126, 0.7152, 0.0722));
    vec3 litCloud = tex.rgb * uCloudTint * clamp(skyBrightness * 3.0, 0.66, 1.0);
    litCloud = mix(averageSky, litCloud, clamp(skyBrightness * 2.0, 0.0, 1.0));
    litCloud = mix(litCloud, uCloudTint, smoothstep(0.12, 0.72, vDepth) * 0.58);
    vec3 color = mix(skyColor, litCloud, smoothstep(0.08, 0.6, vDepth));
    gl_FragColor = vec4(color, alpha);
  }
`;function w(e){let[t,n]=(0,g.useState)(()=>typeof window<`u`&&window.matchMedia(e).matches);return(0,g.useEffect)(()=>{let t=window.matchMedia(e),r=()=>n(t.matches);return r(),t.addEventListener(`change`,r),()=>t.removeEventListener(`change`,r)},[e]),t}function T(e=613){let t=e;return()=>(t=Math.imul(48271,t)%2147483647,(t&2147483647)/2147483647)}function E(e,t){let n=t===`front`,r=n?2:e?4:6,i=n?e?8:10:e?10:12,a=T((e?997:613)+(n?211:0)),o=[];for(let t=0;t<r;t+=1){let s=t%2==0?-1:1,c=[],l=n?4.4:e?5.6:7.2,u=n?1.9:e?2.2:2.8;for(let e=0;e<i;e+=1){let e=(a()+a()-1)*l,t=(a()+a()-1)*u,n=Math.min(1,Math.abs(e)/l);c.push({x:e,y:t-n*.58,scale:.58+a()*.64+n*.16,rotation:(a()-.5)*.5,flip:a()>.5?-1:1,phase:a()*Math.PI*2})}let d=n?t:Math.floor(t/2),f=n?[.34,.6]:e?[.2,.39]:[.18,.34,.52],p=24+a()*12;o.push({side:s,screenY:f[d%f.length]+(a()-.5)*.05,startX:s*(n?.96:.9),endX:s*(n?.8:.72),depthOffset:(t+a()*.66)/r*134,speed:134/p,size:(n?7.8:e?6.2:7.2)*(.88+a()*.22),phase:a()*Math.PI*2,sprites:c})}return o}function D({mode:e,compact:t,layer:n,reducedMotion:s,active:m}){let w=(0,g.useRef)(null),T=(0,g.useRef)(0),D=x[e]||x.day,O=(0,g.useRef)({top:new r(D.top),middle:new r(D.middle),bottom:new r(D.bottom),cloud:new r(D.cloud)}),k=(0,g.useMemo)(()=>new l,[]),A=(0,g.useMemo)(()=>E(t,n),[t,n]),j=(0,g.useMemo)(()=>A.reduce((e,t)=>e+t.sprites.length,0),[A]),M=f(u,b),N=(0,g.useMemo)(()=>new h(1,1),[]),P=x[e]||x.day,F=(0,g.useMemo)(()=>new o({uniforms:{uCloud:{value:M},uDepth:{value:y.clone()},uSkyTop:{value:new r(P.top)},uSkyMiddle:{value:new r(P.middle)},uSkyBottom:{value:new r(P.bottom)},uCloudTint:{value:new r(P.cloud)},uFrontLayer:{value:+(n===`front`)}},vertexShader:S,fragmentShader:C,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),[]),{camera:I,size:L,gl:R,invalidate:z}=c();return(0,g.useEffect)(()=>{M.colorSpace=a,M.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy()),M.needsUpdate=!0,F.uniforms.uCloud.value=M},[M,R,F]),(0,g.useEffect)(()=>{let t=x[e]||x.day;O.current.top.set(t.top),O.current.middle.set(t.middle),O.current.bottom.set(t.bottom),O.current.cloud.set(t.cloud),(!m||s)&&(F.uniforms.uSkyTop.value.copy(O.current.top),F.uniforms.uSkyMiddle.value.copy(O.current.middle),F.uniforms.uSkyBottom.value.copy(O.current.bottom),F.uniforms.uCloudTint.value.copy(O.current.cloud)),z()},[m,z,F,e,s]),(0,g.useEffect)(()=>{F.uniforms.uFrontLayer.value=+(n===`front`),w.current?.instanceMatrix.setUsage(p),z()},[z,n,F]),(0,g.useEffect)(()=>()=>{N.dispose(),F.dispose()},[N,F]),d((e,t)=>{let n=w.current;if(!n)return;let r=Math.min(t,1/20);m&&!s&&(T.current+=r);let a=T.current,o=O.current,c=m&&!s?1-Math.exp(-r*4.2):1;F.uniforms.uSkyTop.value.lerp(o.top,c),F.uniforms.uSkyMiddle.value.lerp(o.middle,c),F.uniforms.uSkyBottom.value.lerp(o.bottom,c),F.uniforms.uCloudTint.value.lerp(o.cloud,c);let l=0;for(let e of A){let t=s?(e.depthOffset+37.52)%134:(e.depthOffset+a*e.speed)%134,r=v+t,o=t/134,c=i.lerp(e.startX,e.endX,o),u=s?0:Math.sin(a*.09+e.phase)*.26,d=s?0:Math.cos(a*.075+e.phase)*.18,f=s?1:1+Math.sin(a*.12+e.phase)*.018,p=(I.position.z-r)*Math.tan(i.degToRad(I.fov/2)),m=c*(p*L.width/L.height)+u,h=(1-e.screenY*2)*p+d;for(let t of e.sprites){k.position.set(m+t.x,h+t.y,r+Math.sin(t.phase)*.4);let i=e.size*t.scale*f;k.scale.set(i*1.3*t.flip,i,1),k.rotation.set(0,0,t.rotation+(s?0:Math.sin(a*.055+t.phase)*.016)),k.updateMatrix(),n.setMatrixAt(l,k.matrix),l+=1}}n.instanceMatrix.needsUpdate=!0}),(0,_.jsx)(`instancedMesh`,{ref:w,args:[N,F,j],frustumCulled:!1,renderOrder:n===`front`?8:1})}function O(){if(typeof document>`u`)return!0;try{let e=document.createElement(`canvas`);return!!(e.getContext(`webgl2`)||e.getContext(`webgl`))}catch{return!1}}function k({mode:e=`day`,layer:t=`rear`,reducedMotion:n=!1,active:r=!0}){let i=w(`(max-width: 780px)`),[a]=(0,g.useState)(O);return a?(0,_.jsx)(`div`,{className:`contact-cloud-depth contact-cloud-depth--${t}`,"aria-hidden":`true`,children:(0,_.jsx)(m,{className:`contact-cloud-depth-canvas`,camera:{position:[0,0,58],fov:i?50:46,near:.1,far:240},dpr:i?[.65,1]:[.8,1.25],frameloop:r&&!n?`always`:`demand`,gl:{alpha:!0,antialias:!i,powerPreference:`high-performance`},fallback:null,onCreated:({gl:e})=>e.setClearColor(0,0),children:(0,_.jsx)(D,{mode:e,compact:i,layer:t,reducedMotion:n,active:r})})}):null}export{k as default};