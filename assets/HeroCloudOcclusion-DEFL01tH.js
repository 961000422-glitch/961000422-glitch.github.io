import{d as e,n as t,o as n}from"./index-ZJ9NiYdh.js";import{a as r,c as i,d as a,f as o,l as s,m as c,n as l,r as u,s as d,t as f,u as p}from"./react-three-fiber.esm-CvU7WvtL.js";var m=e(n(),1),h=t(),g=-96,_=20,v={day:`#ffffff`,dusk:`#ffe6dc`,night:`#b9d2ed`},y=`
  varying vec2 vUv;
  varying float vDepth;
  varying vec2 vScreenUv;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vec4 viewPosition = viewMatrix * worldPosition;
    gl_Position = projectionMatrix * viewPosition;
    vScreenUv = gl_Position.xy / gl_Position.w * 0.5 + 0.5;
    vDepth = clamp((worldPosition.z - ${g.toFixed(1)}) / ${124 .toFixed(1)}, 0.0, 1.0);
  }
`,b=`
  uniform sampler2D uCloud;
  uniform vec3 uTint;
  uniform float uFrontLayer;
  varying vec2 vUv;
  varying float vDepth;
  varying vec2 vScreenUv;

  void main() {
    vec4 tex = texture2D(uCloud, vUv);
    float farFade = smoothstep(0.0, 0.11, vDepth);
    float nearFade = 1.0 - smoothstep(0.88, 1.0, vDepth);
    float handoff = smoothstep(0.48, 0.64, vDepth);
    float layerMask = mix(1.0 - handoff, handoff, uFrontLayer);
    float body = smoothstep(0.025, 0.58, tex.a);
    float depthOpacity = mix(0.24, 0.72, smoothstep(0.08, 0.82, vDepth));
    // Keep the foreground over the right rim, even as clouds approach the camera.
    float rightRim = smoothstep(0.72, 0.82, vScreenUv.x);
    float foregroundMask = mix(1.0, rightRim * 0.62, uFrontLayer);
    float alpha = tex.a * body * farFade * nearFade * layerMask * depthOpacity * foregroundMask;
    if (alpha < 0.003) discard;

    vec3 naturalCloud = tex.rgb * mix(vec3(0.93), uTint, 0.42);
    naturalCloud = mix(naturalCloud * 0.86, naturalCloud, smoothstep(0.08, 0.82, tex.a));
    gl_FragColor = vec4(naturalCloud, alpha);
  }
`;function x(e){let[t,n]=(0,m.useState)(()=>typeof window<`u`&&window.matchMedia(e).matches);return(0,m.useEffect)(()=>{let t=window.matchMedia(e),r=()=>n(t.matches);return r(),t.addEventListener(`change`,r),()=>t.removeEventListener(`change`,r)},[e]),t}function S(e=317){let t=e;return()=>(t=Math.imul(48271,t)%2147483647,(t&2147483647)/2147483647)}function C(e){let t=S(e?911:317),n=e?[[-17,10],[-8,14],[4,13],[16,9],[0,7]]:[[-31,8],[-24,15],[-12,18],[3,17],[18,15],[31,9],[5,8]];return n.map(([r,i],a)=>{let o=e?a===2||a===4:a===3||a===6,s=[];for(let n=0;n<_;n+=1){let n=(t()+t()-1)*(e?4.8:6.4),r=(t()+t()-1)*(e?2.1:2.8),i=Math.min(1,Math.abs(n)/(e?4.8:6.4));s.push({x:n,y:r-i*.7,scale:.62+t()*.62+i*.18,rotation:(t()-.5)*.58,flip:t()>.5?-1:1,phase:t()*Math.PI*2})}return{x:r,y:i,screenPath:o?[e?.87:.83,a===n.length-1?.43:.28]:null,depthOffset:(a+t()*.5)/n.length*124,speed:3.25+t()*1.05,size:(e?6.2:7.1)*(.84+t()*.34)*(o?.8:1),phase:t()*Math.PI*2,sprites:s}})}function w({mode:e,compact:t,layer:n}){let f=(0,m.useRef)(null),x=(0,m.useRef)(new r(v[e])),S=(0,m.useMemo)(()=>new s,[]),w=(0,m.useMemo)(()=>C(t),[t]),T=u(c,`/assets/air-sky/cloud.png`),E=(0,m.useMemo)(()=>new p(1,1),[]),D=(0,m.useMemo)(()=>new o({uniforms:{uCloud:{value:T},uTint:{value:new r(v[e])},uFrontLayer:{value:+(n===`front`)}},vertexShader:y,fragmentShader:b,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),[]);return(0,m.useEffect)(()=>{T.colorSpace=a,T.needsUpdate=!0,D.uniforms.uCloud.value=T},[T,D]),(0,m.useEffect)(()=>{x.current.set(v[e])},[e]),(0,m.useEffect)(()=>{D.uniforms.uFrontLayer.value=+(n===`front`)},[n,D]),(0,m.useEffect)(()=>{f.current&&f.current.instanceMatrix.setUsage(d)},[]),(0,m.useEffect)(()=>()=>{E.dispose(),D.dispose()},[E,D]),l(({camera:e,size:t},n)=>{let r=f.current;if(!r)return;let a=Math.min(n,1/20),o=performance.now()/1e3;D.uniforms.uTint.value.lerp(x.current,1-Math.exp(-a*4.6));let s=0;for(let n of w){let a=(n.depthOffset+o*n.speed)%124,c=g+a,l=a/124,u=Math.sin(o*.09+n.phase)*.34,d=Math.cos(o*.075+n.phase)*.2,f=1+Math.sin(o*.12+n.phase)*.018,p=(e.position.z-c)*Math.tan(i.degToRad(e.fov/2)),m=n.screenPath?(n.screenPath[0]*2-1)*p*t.width/t.height:n.x,h=n.screenPath?(1-n.screenPath[1]*2)*p:n.y,_=n.screenPath?Math.min(1,(e.position.z-c)/65):1;for(let e of n.sprites){S.position.set(m+(e.x+u)*_,h+(e.y+d)*_,c+Math.sin(e.phase)*.44);let t=n.size*e.scale*f*(.92+l*.08)*_;S.scale.set(t*1.32*e.flip,t,1),S.rotation.set(0,0,e.rotation+Math.sin(o*.055+e.phase)*.018),S.updateMatrix(),r.setMatrixAt(s,S.matrix),s+=1}}r.instanceMatrix.needsUpdate=!0}),(0,h.jsx)(`instancedMesh`,{ref:f,args:[E,D,w.length*_],frustumCulled:!1,renderOrder:n===`front`?10:1})}function T({mode:e=`day`,layer:t=`front`,active:n=!0}){let r=x(`(max-width: 780px)`);return(0,h.jsx)(`div`,{className:`hero-cloud-depth hero-cloud-depth--${t}`,"aria-hidden":`true`,children:(0,h.jsx)(f,{camera:{position:[0,0,52],fov:r?48:44,near:.1,far:230},dpr:r?[.7,1]:[.85,1.25],frameloop:n?`always`:`demand`,gl:{alpha:!0,antialias:!r,powerPreference:`high-performance`},fallback:null,onCreated:({gl:e})=>e.setClearColor(0,0),children:(0,h.jsx)(w,{mode:e,compact:r,layer:t})})})}export{T as default};