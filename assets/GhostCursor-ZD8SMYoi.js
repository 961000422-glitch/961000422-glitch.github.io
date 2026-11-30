import{d as e,n as t,o as n}from"./index-BCWwBweY.js";var r=e(n(),1),i=t(),a=`#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,o=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uState;
uniform vec2 uSize;
uniform float uDt;
uniform float uTime;
uniform float uDecay;
uniform float uDrag;
uniform vec2 uDrift;
uniform float uTurbulence;
uniform float uSwirl;
uniform vec2 uFrom;
uniform vec2 uTo;
uniform float uRadius;
uniform float uTrail;
uniform float uIdle;
uniform vec2 uVelocity;
uniform vec4 uPuff;

vec2 hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy) * 2.0 - 1.0;
}

vec3 gradientNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  vec2 ga = hash2(i);
  vec2 gb = hash2(i + vec2(1.0, 0.0));
  vec2 gc = hash2(i + vec2(0.0, 1.0));
  vec2 gd = hash2(i + vec2(1.0, 1.0));
  float va = dot(ga, f);
  float vb = dot(gb, f - vec2(1.0, 0.0));
  float vc = dot(gc, f - vec2(0.0, 1.0));
  float vd = dot(gd, f - vec2(1.0, 1.0));
  float k = va - vb - vc + vd;
  float value = va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k;
  vec2 slope = ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd) + du * (u.yx * k + vec2(vb, vc) - va);
  return vec3(value, slope);
}

float erf(float x) {
  float x2 = x * x;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + 0.147 * x2) / (1.0 + 0.147 * x2)));
}
vec2 curl(vec2 p) {
  vec3 a = gradientNoise(p * uSwirl + vec2(uTime * 0.11, -uTime * 0.07));
  vec3 b = gradientNoise(p * uSwirl * 2.03 + vec2(-uTime * 0.13, uTime * 0.09) + 17.3);
  vec2 g = a.yz + b.yz * 0.5;
  return vec2(g.y, -g.x);
}
vec4 fetch(vec2 p) {
  if (p.x < 0.0 || p.y < 0.0 || p.x > uSize.x || p.y > uSize.y) return vec4(0.0);
  return texture(uState, p / uSize);
}
void main() {
  vec2 p = gl_FragCoord.xy;
  vec4 here = texture(uState, vUv);
  vec2 flow = here.gb + curl(p) * uTurbulence + uDrift;
  vec4 state = fetch(p - flow * uDt);
  float density = state.r * uDecay;
  vec2 velocity = state.gb * uDrag;

  float sigma = max(uRadius, 0.5);
  vec2 ab = uTo - uFrom;
  float len = length(ab);
  float trail = 0.0;
  if (len > 0.25) {
    vec2 dir = ab / len;
    vec2 ap = p - uFrom;
    float along = dot(ap, dir);
    float across = dot(ap, vec2(-dir.y, dir.x));
    float k = 1.4142136 * sigma;
    trail = exp(-across * across / (2.0 * sigma * sigma)) * 0.5 * (erf(along / k) - erf((along - len) / k));
  }
  vec2 dh = p - uTo;
  float head = exp(-dot(dh, dh) / (2.0 * sigma * sigma));
  density += uTrail * trail + uIdle * uDt * head;
  velocity += (uVelocity - velocity) * clamp(trail * 0.65, 0.0, 1.0);

  if (uPuff.w > 0.0) {
    vec2 d = p - uPuff.xy;
    float r2 = dot(d, d);
    float g = exp(-r2 / (2.0 * uPuff.z * uPuff.z));
    density += uPuff.w * g;
    velocity += (r2 > 0.0001 ? d / sqrt(r2) : vec2(0.0)) * g * uPuff.w * uPuff.z * 2.2;
  }

  fragColor = vec4(clamp(density, 0.0, 6.0), velocity, 1.0);
}`,s=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uState;
uniform vec2 uSimSize;
uniform vec2 uView;
uniform vec2 uHead;
uniform float uHeadSize;
uniform float uHeadAmount;
uniform float uTime;
uniform vec3 uColor;
uniform float uDetail;
uniform float uNoiseScale;
uniform vec2 uFlow;
uniform float uBrightness;
uniform float uTheme;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.8776, 0.4794, -0.4794, 0.8776);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = m * p * 2.0;
    a *= 0.5;
  }
  return v;
}
float fbm5(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.8776, 0.4794, -0.4794, 0.8776);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p * 2.0;
    a *= 0.52;
  }
  return v;
}
vec4 cubic(sampler2D tex, vec2 uv, vec2 size) {
  vec2 st = uv * size - 0.5;
  vec2 i = floor(st);
  vec2 f = st - i;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1;
  vec2 g1 = w2 + w3;
  vec2 c0 = (i + 0.5 + w1 / g0 - 1.0) / size;
  vec2 c1 = (i + 0.5 + w3 / g1 + 1.0) / size;
  vec4 a = texture(tex, c0) * g0.x + texture(tex, vec2(c1.x, c0.y)) * g1.x;
  vec4 b = texture(tex, vec2(c0.x, c1.y)) * g0.x + texture(tex, c1) * g1.x;
  return a * g0.y + b * g1.y;
}
float field(vec2 uv, vec2 p) {
  vec2 d = p - uHead;
  return cubic(uState, uv, uSimSize).r + uHeadAmount * exp(-dot(d, d) / (2.0 * uHeadSize * uHeadSize));
}
void main() {
  vec2 p = vUv * uView;
  float density = field(vUv, p);
  if (density < 0.002) {
    fragColor = vec4(0.0);
    return;
  }
  vec2 step = vec2(1.5) / uSimSize;
  float dx = field(vUv + vec2(step.x, 0.0), p + vec2(step.x * uView.x, 0.0)) - field(vUv - vec2(step.x, 0.0), p - vec2(step.x * uView.x, 0.0));
  float dy = field(vUv + vec2(0.0, step.y), p + vec2(0.0, step.y * uView.y)) - field(vUv - vec2(0.0, step.y), p - vec2(0.0, step.y * uView.y));

  vec2 n = (p + uFlow) * uNoiseScale;
  float t = uTime;
  vec2 q = vec2(fbm(n + t * 0.1), fbm(n + vec2(5.2, 1.3) + t * 0.1));
  vec2 r = vec2(fbm(n + q * 1.8 + vec2(1.7, 9.2) + t * 0.15), fbm(n + q * 1.8 + vec2(8.3, 2.8) + t * 0.15));
  float smoke = fbm5(n + r * 1.1);
  float wisp = pow(smoothstep(0.18, 0.82, smoke), 2.0) * 2.8;
  float body = density * mix(1.0, wisp, uDetail);
  float cloud = body * smoothstep(0.0, 0.32, body) * 1.15;
  if (cloud <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }

  vec3 normal = normalize(vec3(-dx * 2.2, -dy * 2.2, 1.0) + vec3((q - 0.5) * 0.35 * uDetail, 0.0));
  float light = 0.7 + 0.5 * max(dot(normal, normalize(vec3(-0.35, 0.55, 0.75))), 0.0);
  float core = smoothstep(0.7, 2.2, cloud);

  vec3 tint = mix(uColor * light, mix(uColor, vec3(1.0), 0.55) * light, core);
  vec3 ink = mix(uColor, uColor * 0.78, core * 0.6) * (1.12 - 0.12 * light);
  vec3 color = mix(tint * uBrightness, ink, uTheme) * cloud;
  fragColor = vec4(color, cloud);
}`,c=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uThreshold;
void main() {
  vec4 a = texture(uSource, vUv + uTexel * vec2(-0.5, -0.5));
  vec4 b = texture(uSource, vUv + uTexel * vec2(0.5, -0.5));
  vec4 c = texture(uSource, vUv + uTexel * vec2(-0.5, 0.5));
  vec4 d = texture(uSource, vUv + uTexel * vec2(0.5, 0.5));
  vec4 color = (a + b + c + d) * 0.25;
  float peak = max(color.r, max(color.g, color.b));
  float keep = peak > 0.0 ? max(peak - uThreshold, 0.0) / peak : 0.0;
  fragColor = color * keep;
}`,l=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform vec2 uDirection;
void main() {
  vec4 color = texture(uSource, vUv) * 0.181862;
  color += (texture(uSource, vUv + uDirection * 1.423135) + texture(uSource, vUv - uDirection * 1.423135)) * 0.284316;
  color += (texture(uSource, vUv + uDirection * 3.326702) + texture(uSource, vUv - uDirection * 3.326702)) * 0.106598;
  color += (texture(uSource, vUv + uDirection * 5.242989) + texture(uSource, vUv - uDirection * 5.242989)) * 0.018156;
  fragColor = color;
}`,u=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uShade;
uniform sampler2D uBloom0;
uniform sampler2D uBloom1;
uniform sampler2D uBloom2;
uniform vec2 uShadeSize;
uniform vec3 uWeights;
uniform float uBloom;
uniform float uPresence;
uniform float uGrain;
uniform float uEdge;
uniform float uTime;
uniform float uTheme;
uniform vec3 uColor;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec4 cubic(sampler2D tex, vec2 uv, vec2 size) {
  vec2 st = uv * size - 0.5;
  vec2 i = floor(st);
  vec2 f = st - i;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1;
  vec2 g1 = w2 + w3;
  vec2 c0 = (i + 0.5 + w1 / g0 - 1.0) / size;
  vec2 c1 = (i + 0.5 + w3 / g1 + 1.0) / size;
  vec4 a = texture(tex, c0) * g0.x + texture(tex, vec2(c1.x, c0.y)) * g1.x;
  vec4 b = texture(tex, vec2(c0.x, c1.y)) * g0.x + texture(tex, c1) * g1.x;
  return a * g0.y + b * g1.y;
}
void main() {
  vec4 shade = cubic(uShade, vUv, uShadeSize);
  vec4 bloom = texture(uBloom0, vUv) * uWeights.x + texture(uBloom1, vUv) * uWeights.y + texture(uBloom2, vUv) * uWeights.z;
  vec2 edge = min(vUv, 1.0 - vUv);
  float vignette = mix(1.0 - uEdge, 1.0, clamp(min(edge.x, edge.y) * 2.0, 0.0, 1.0));
  float fade = uPresence * vignette;
  float grain = hash(gl_FragCoord.xy + fract(uTime * 7.13) * 91.7) - 0.5;
  if (uTheme > 0.5) {
    float coverage = 1.0 - exp(-(shade.a + bloom.a * uBloom * 0.6) * 0.95);
    coverage = clamp(coverage * fade * (1.0 + grain * uGrain * 2.0), 0.0, 1.0);
    vec3 pigment = shade.a > 0.0001 ? clamp(shade.rgb / shade.a, 0.0, 1.0) : uColor;
    fragColor = vec4(pow(pigment, vec3(1.0 / 2.2)) * coverage, coverage);
    return;
  }
  vec3 color = (shade.rgb + bloom.rgb * uBloom) * fade;
  color = pow(1.0 - exp(-color * 0.95), vec3(1.0 / 2.2));
  color += color * grain * uGrain * 2.0;
  color = clamp(color + (hash(gl_FragCoord.xy * 1.37) - 0.5) / 255.0, 0.0, 1.0);
  fragColor = vec4(color, max(color.r, max(color.g, color.b)));
}`,d=1900,f=(e,t,n)=>Math.min(n,Math.max(t,e)),p=e=>{let t=String(e||``).trim(),n=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);if(n){let e=n[1].length===3?n[1].replace(/./g,e=>e+e):n[1];return[0,2,4].map(t=>parseInt(e.slice(t,t+2),16)/255)}let r=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(t);return r?[r[1],r[2],r[3]].map(e=>f(parseFloat(e)/255,0,1)):[.706,.592,.812]},m=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.error(e.getShaderInfoLog(r)),e.deleteShader(r),null)):null},h=(e,t)=>{let n=m(e,e.VERTEX_SHADER,a),r=m(e,e.FRAGMENT_SHADER,t),i=n&&r?e.createProgram():null;if(!n||!r||!i)return n&&e.deleteShader(n),r&&e.deleteShader(r),null;if(e.attachShader(i,n),e.attachShader(i,r),e.bindAttribLocation(i,0,`aPosition`),e.linkProgram(i),e.deleteShader(n),e.deleteShader(r),!e.getProgramParameter(i,e.LINK_STATUS))return console.error(e.getProgramInfoLog(i)),e.deleteProgram(i),null;let o={},s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(i,t);n&&(o[n.name]=e.getUniformLocation(i,n.name))}return{program:i,uniforms:o}},g=({color:e=`#B497CF`,brightness:t=1,size:n=80,trailLength:a=50,inertia:m=.5,turbulence:g=.5,drift:_=.3,detail:v=1,grainIntensity:y=.05,bloomStrength:b=.6,bloomRadius:x=1,bloomThreshold:S=.025,edgeIntensity:C=0,clickPuff:w=!0,intro:T=!0,theme:E=`dark`,mixBlendMode:D,fadeDelayMs:O,fadeDurationMs:k,maxDevicePixelRatio:A=2,targetPixels:j,zIndex:M=10,ignoreSelector:N=``,className:P=``,style:F})=>{let ee=(0,r.useRef)(null),te=(0,r.useRef)(null),I=(0,r.useRef)(null),[ne,re]=(0,r.useState)(0),[L]=(0,r.useState)(()=>typeof window<`u`&&(`ontouchstart`in window||navigator.maxTouchPoints>0)),R=E===`light`,z={color:p(e).map(e=>e**2.2),brightness:Math.max(0,t),size:Math.max(8,n),trail:f(a,1,200),inertia:f(m,0,.99),turbulence:f(g,0,2),drift:_,detail:f(v,0,1),grain:f(y,0,1),bloom:Math.max(0,b),bloomRadius:f(x,0,3),threshold:Math.max(0,S),edge:f(C,0,1),clickPuff:w,intro:T,theme:+!!R,fadeDelay:Math.max(0,O??(L?500:1e3)),fadeDuration:Math.max(1,k??(L?1e3:1500)),maxRatio:f(A,.25,3),budget:Math.max(5e4,j??(L?3e5:6e5)),ignoreSelector:N},B=(0,r.useRef)(z);B.current=z,(0,r.useEffect)(()=>{I.current?.()}),(0,r.useEffect)(()=>{let e=ee.current,t=te.current,n=e?.parentElement;if(!e||!t||!n||window.matchMedia(`(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)`).matches)return;let r=n.style.position,i=getComputedStyle(n).position===`static`;i&&(n.style.position=`relative`);let a=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,p=t.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`default`});if(!p||!p.getExtension(`EXT_color_buffer_float`)){i&&(n.style.position=r);return}let m=[h(p,o),h(p,s),h(p,c),h(p,l),h(p,u)],[g,_,v,y,b]=m;if(!g||!_||!v||!y||!b){for(let e of m)e&&p.deleteProgram(e.program);i&&(n.style.position=r);return}let x={sim:g,shade:_,down:v,blur:y,composite:b},S=p.createVertexArray();p.bindVertexArray(S);let C=p.createBuffer();p.bindBuffer(p.ARRAY_BUFFER,C),p.bufferData(p.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),p.STATIC_DRAW),p.enableVertexAttribArray(0),p.vertexAttribPointer(0,2,p.FLOAT,!1,0,0),p.disable(p.BLEND),p.disable(p.DEPTH_TEST);let w=()=>{let e=p.createTexture();return p.bindTexture(p.TEXTURE_2D,e),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),{texture:e,framebuffer:p.createFramebuffer(),width:0,height:0}},T=(e,t,n)=>e.width===t&&e.height===n?!1:(e.width=t,e.height=n,p.bindTexture(p.TEXTURE_2D,e.texture),p.texImage2D(p.TEXTURE_2D,0,p.RGBA16F,t,n,0,p.RGBA,p.HALF_FLOAT,null),p.bindFramebuffer(p.FRAMEBUFFER,e.framebuffer),p.framebufferTexture2D(p.FRAMEBUFFER,p.COLOR_ATTACHMENT0,p.TEXTURE_2D,e.texture,0),p.clearColor(0,0,0,0),p.clear(p.COLOR_BUFFER_BIT),!0),E=[w(),w()],D=w(),O=[w(),w(),w()],k=[w(),w(),w()],A=(e,n)=>(p.bindFramebuffer(p.FRAMEBUFFER,e?e.framebuffer:null),p.viewport(0,0,e?e.width:t.width,e?e.height:t.height),p.useProgram(n.program),n.uniforms),j=(e,t)=>{p.activeTexture(p.TEXTURE0+e),p.bindTexture(p.TEXTURE_2D,t)},M={width:1,height:1,ratio:1,sim:.25,shade:1},N={x:0,y:0,vx:0,vy:0,px:0,py:0,ready:!1},P={x:0,y:0,inside:!1,moved:-1e9},F={y:0},L=[],R=0,z=0,V=0,H=0,U=0,W=!0,G=document.visibilityState!==`hidden`,K=!1,q=!0,J=B.current.intro&&!a&&ne===0,Y=-1,ie=()=>{let n=B.current,r=e.getBoundingClientRect(),i=Math.max(1,Math.round(r.width)),a=Math.max(1,Math.round(r.height)),o=Math.min(window.devicePixelRatio||1,n.maxRatio);M.width=i,M.height=a,M.ratio=o;let s=Math.max(1,Math.round(i*o)),c=Math.max(1,Math.round(a*o));(t.width!==s||t.height!==c)&&(t.width=s,t.height=c),M.shade=Math.min(1,Math.sqrt(n.budget/(i*a)));let l=Math.max(8,Math.round(i*M.shade)),u=Math.max(8,Math.round(a*M.shade));T(D,l,u);let d=Math.max(4,Math.round(l/2)),f=Math.max(4,Math.round(u/2));for(let e=0;e<3;e++)T(O[e],d,f),T(k[e],d,f),d=Math.max(2,Math.round(d/2)),f=Math.max(2,Math.round(f/2));M.sim=Math.min(.35,220/Math.max(i,a));let p=Math.max(16,Math.round(i*M.sim)),m=Math.max(16,Math.round(a*M.sim));T(E[0],p,m),T(E[1],p,m),q=!0},ae=(e,t)=>{let n=B.current,r=E[z],i=E[1-z],a=M.sim,o=n.size*a*.3,s=Math.exp(-e/(.12+n.trail*.022)),c=A(i,x.sim);j(0,r.texture),p.uniform1i(c.uState,0),p.uniform2f(c.uSize,i.width,i.height),p.uniform1f(c.uDt,e),p.uniform1f(c.uTime,U),p.uniform1f(c.uDecay,s),p.uniform1f(c.uDrag,Math.exp(-e*2.4)),p.uniform2f(c.uDrift,0,n.drift*110*a),p.uniform1f(c.uTurbulence,n.turbulence*70*a),p.uniform1f(c.uSwirl,1/Math.max(1,n.size*a*2.2)),p.uniform2f(c.uFrom,N.px*a,(M.height-N.py)*a),p.uniform2f(c.uTo,N.x*a,(M.height-N.y)*a),p.uniform1f(c.uRadius,o),p.uniform1f(c.uTrail,t?.42*R:0),p.uniform1f(c.uIdle,t?.22*R:0),p.uniform2f(c.uVelocity,N.vx*a*.5,-N.vy*a*.5);let l=L.shift();l?p.uniform4f(c.uPuff,l.x*a,(M.height-l.y)*a,o*1.4,.9):p.uniform4f(c.uPuff,0,0,1,0),p.drawArrays(p.TRIANGLES,0,3),z=1-z},oe=()=>{let e=B.current,t=A(D,x.shade);j(0,E[z].texture),p.uniform1i(t.uState,0),p.uniform2f(t.uSimSize,E[z].width,E[z].height),p.uniform2f(t.uView,M.width,M.height),p.uniform2f(t.uHead,N.x,M.height-N.y),p.uniform1f(t.uHeadSize,e.size*.38),p.uniform1f(t.uHeadAmount,N.ready?.8*R:0),p.uniform1f(t.uTime,U),p.uniform3fv(t.uColor,e.color),p.uniform1f(t.uDetail,e.detail),p.uniform1f(t.uNoiseScale,2.4/Math.max(20,e.size*2.6)),p.uniform2f(t.uFlow,0,F.y),p.uniform1f(t.uBrightness,e.brightness),p.uniform1f(t.uTheme,e.theme),p.drawArrays(p.TRIANGLES,0,3);let n=D;for(let r=0;r<3;r++)t=A(O[r],x.down),j(0,n.texture),p.uniform1i(t.uSource,0),p.uniform2f(t.uTexel,1/n.width,1/n.height),p.uniform1f(t.uThreshold,r===0?e.threshold:0),p.drawArrays(p.TRIANGLES,0,3),t=A(k[r],x.blur),j(0,O[r].texture),p.uniform1i(t.uSource,0),p.uniform2f(t.uDirection,1/O[r].width,0),p.drawArrays(p.TRIANGLES,0,3),t=A(O[r],x.blur),j(0,k[r].texture),p.uniform1i(t.uSource,0),p.uniform2f(t.uDirection,0,1/k[r].height),p.drawArrays(p.TRIANGLES,0,3),n=O[r];t=A(null,x.composite),j(0,D.texture),j(1,O[0].texture),j(2,O[1].texture),j(3,O[2].texture),p.uniform1i(t.uShade,0),p.uniform1i(t.uBloom0,1),p.uniform1i(t.uBloom1,2),p.uniform1i(t.uBloom2,3),p.uniform2f(t.uShadeSize,D.width,D.height);let r=e.bloomRadius;p.uniform3f(t.uWeights,1,.6+.4*r,.25+.75*Math.min(1,r*r*.5)),p.uniform1f(t.uBloom,e.bloom),p.uniform1f(t.uPresence,R),p.uniform1f(t.uGrain,e.grain),p.uniform1f(t.uEdge,e.edge),p.uniform1f(t.uTime,U),p.uniform1f(t.uTheme,e.theme),p.uniform3fv(t.uColor,e.color),p.drawArrays(p.TRIANGLES,0,3)},se=e=>{if(V=0,K)return;let n=f((e-H)/1e3||0,0,.05);H=Math.max(H,e),U+=n;let r=B.current;if(q&&ie(),q=!1,J){Y<0&&(Y=e+280);let t=(e-Y)/d;if(t>=0){let n=t<1?t*t*(3-2*t):1,r=M.width*(.16+.44*n+.05*Math.sin(n*Math.PI)),i=M.height*(.7-.24*n-.1*Math.sin(n*Math.PI*2));N.ready||=(N.x=N.px=r,N.y=N.py=i,N.vx=N.vy=0,!0),P.x=r,P.y=i,P.inside=!0,P.moved=e,t>=1&&(J=!1)}}let i=e-P.moved,a=N.ready?i<r.fadeDelay?1:Math.max(0,1-(i-r.fadeDelay)/r.fadeDuration):0;if(R+=(a-R)*(1-Math.exp(-n/(a>R?.12:.08))),Math.abs(a-R)<.002&&(R=a),N.px=N.x,N.py=N.y,N.ready){if(P.inside){let e=520*(1-r.inertia)**2+26,t=2*Math.sqrt(e)*.92,i=Math.max(1,Math.ceil(n/(1/240))),a=n/i;for(let n=0;n<i;n++)N.vx+=(e*(P.x-N.x)-t*N.vx)*a,N.vy+=(e*(P.y-N.y)-t*N.vy)*a,N.x+=N.vx*a,N.y+=N.vy*a}else{let e=r.inertia**(n*60);N.vx*=e,N.vy*=e,N.x+=N.vx*n,N.y+=N.vy*n}}if(F.y-=r.drift*110*n,ae(n,R>.01),oe(),!(J||a>0||R>.001||L.length>0)){for(let e of E)p.bindFramebuffer(p.FRAMEBUFFER,e.framebuffer),p.clearColor(0,0,0,0),p.clear(p.COLOR_BUFFER_BIT);p.bindFramebuffer(p.FRAMEBUFFER,null),p.viewport(0,0,t.width,t.height),p.clearColor(0,0,0,0),p.clear(p.COLOR_BUFFER_BIT)}else W&&G&&(V=requestAnimationFrame(se))},X=()=>{!V&&!K&&W&&G&&(H=performance.now(),V=requestAnimationFrame(se))};I.current=X;let ce=t=>{let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;return{x:r,y:i,inside:r>=0&&i>=0&&r<=n.width&&i<=n.height}},Z=e=>{let t=B.current.ignoreSelector;if(t&&e.target instanceof Element&&e.target.closest(t)){P.inside&&Q();return}let n=ce(e);n.inside&&(J=!1),n.inside?(!P.inside&&!N.ready?(N.x=N.px=n.x,N.y=N.py=n.y,N.vx=N.vy=0,N.ready=!0):!P.inside&&R<.05&&(N.x=N.px=n.x,N.y=N.py=n.y,N.vx=N.vy=0),P.x=n.x,P.y=n.y,P.inside=!0,P.moved=performance.now(),X()):P.inside&&Q()},le=e=>{let t=ce(e);t.inside&&(Z(e),B.current.clickPuff&&(L.push({x:t.x,y:t.y}),X()))},Q=()=>{let e=performance.now();P.inside&&e-P.moved<B.current.fadeDelay&&(P.moved=e),P.inside=!1,X()};window.addEventListener(`pointermove`,Z,{passive:!0}),window.addEventListener(`pointerdown`,le,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,Q);let $=e=>{e.preventDefault(),K=!0,cancelAnimationFrame(V),V=0},ue=()=>re(e=>e+1);t.addEventListener(`webglcontextlost`,$),t.addEventListener(`webglcontextrestored`,ue);let de=new ResizeObserver(()=>{q=!0,X()});de.observe(e);let fe=new IntersectionObserver(e=>{W=e.some(e=>e.isIntersecting),X()});fe.observe(e);let pe=()=>{G=document.visibilityState!==`hidden`,X()};return document.addEventListener(`visibilitychange`,pe),ie(),J&&X(),()=>{if(cancelAnimationFrame(V),I.current=null,de.disconnect(),fe.disconnect(),window.removeEventListener(`pointermove`,Z),window.removeEventListener(`pointerdown`,le),document.documentElement.removeEventListener(`pointerleave`,Q),document.removeEventListener(`visibilitychange`,pe),t.removeEventListener(`webglcontextlost`,$),t.removeEventListener(`webglcontextrestored`,ue),!p.isContextLost()){for(let e of[...E,D,...O,...k])p.deleteFramebuffer(e.framebuffer),p.deleteTexture(e.texture);p.deleteBuffer(C),p.deleteVertexArray(S);for(let e of Object.values(x))p.deleteProgram(e.program)}i&&(n.style.position=r)}},[ne]);let V=D??(R?`normal`:`screen`);return(0,i.jsx)(`div`,{ref:ee,className:`ghost-cursor ${P}`.trim(),style:{zIndex:M,...F},children:(0,i.jsx)(`canvas`,{ref:te,className:`ghost-cursor__canvas`,style:{mixBlendMode:V},"aria-hidden":`true`})})};export{g as default};