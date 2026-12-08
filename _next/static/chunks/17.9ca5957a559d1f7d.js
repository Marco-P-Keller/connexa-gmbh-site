"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[17],{7017:function(e,t,r){r.r(t),r.d(t,{default:function(){return x}});var o=r(7437),a=r(2265),i=r(6496),n=r(9344),l=r(5163),s=r(4606),u=r(8906),c=r(9285),d=r(1448);let m=`
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uScrollProgress;
  uniform float uIgnite;   // 0 → 1 on page entrance

  attribute float aScale;
  attribute float aRandomness;
  attribute vec3  aColor;
  attribute float aOffset;
  attribute float aArm;

  varying vec3  vColor;
  varying float vDistance;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    float dist = length(pos.xz);

    // Calmer differential rotation: inner ring still leads but ~\xbd previous speed
    float speed = uTime * (0.10 + 0.30 / (dist * 0.4 + 1.0));
    float c = cos(speed), s = sin(speed);
    pos.xz = mat2(c, -s, s, c) * pos.xz;

    // Gentle breathing — smaller amplitude, slower phase
    float wave = sin(uTime * 0.85 - dist * 1.05 + aOffset * 6.28318)
               * (0.03 + 0.07 * uScrollProgress);
    pos.y += wave * (1.0 - smoothstep(0.0, 7.5, dist));
    pos.y += aRandomness * 0.22;

    // Slight inward suction as scroll progresses (camera dives)
    float suck = uScrollProgress * 0.6;
    pos.xz *= 1.0 - suck * smoothstep(8.0, 0.0, dist) * 0.18;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Tighter point-size formula: clamp so bloom doesn't blow out the field
    float size = uSize * aScale * uPixelRatio;
    float ps = size * (1.0 / max(-mvPosition.z, 0.001));
    gl_PointSize = clamp(ps, 1.0, 28.0 * uPixelRatio);

    // Ignite sweep — particles light up from center outward as uIgnite climbs.
    // Each particle's "trigger" is a normalized distance with a soft edge.
    float trigger = dist / 8.5;
    float ignite  = smoothstep(trigger - 0.05, trigger + 0.25, uIgnite);

    vColor    = aColor;
    vDistance = dist;
    vAlpha    = clamp(1.0 - smoothstep(7.5, 9.5, dist), 0.0, 1.0) * ignite;
  }
`,p=`
  varying vec3  vColor;
  varying float vDistance;
  varying float vAlpha;

  void main() {
    // Mathematically generated round point — no texture
    float d = length(gl_PointCoord - vec2(0.5));
    float alpha = smoothstep(0.5, 0.0, d);
    alpha = pow(alpha, 1.4);

    // Hot core boost: small bright glow at the very center of each point
    float core = pow(1.0 - clamp(d * 2.0, 0.0, 1.0), 5.0);
    vec3 col = vColor + vec3(0.55, 0.95, 0.7) * core * 1.4;

    alpha *= vAlpha;
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;function f(e){let{count:t=55e3}=e,r=(0,a.useRef)(null),i=(0,a.useRef)(null),{size:n,gl:l}=(0,c.D)(),{geometry:s,material:u}=(0,a.useMemo)(()=>{let e=new Float32Array(3*t),r=new Float32Array(t),o=new Float32Array(t),a=new Float32Array(3*t),i=new Float32Array(t),n=new Float32Array(t),l=new d.Color("#ffffff"),s=new d.Color("#7dffb3"),u=new d.Color("#062817");for(let c=0;c<t;c++){let t=.08+8.5*Math.pow(Math.random(),.35),m=Math.log(Math.max(t,.001)/.15)/.32+(Math.random()-.5)*(.35+.6*Math.min(1,t/4))+Math.floor(6*Math.random())*Math.PI*2,p=Math.cos(m)*t,f=Math.sin(m)*t,h=(Math.random()-.5)*(.1+.05*t);e[3*c+0]=p,e[3*c+1]=h,e[3*c+2]=f,r[c]=.3+1.1*Math.random()+t/8.5*.45,o[c]=Math.random()-.5,i[c]=Math.random(),n[c]=t/8.5;let w=d.MathUtils.clamp(t/8.5,0,1),g=new d.Color;w<.3?g.copy(l):w<.85?g.copy(l).lerp(s,(w-.3)/.55):g.copy(s).lerp(u,(w-.85)/.15),g.r+=(Math.random()-.5)*.025,g.g+=(Math.random()-.5)*.025,g.b+=(Math.random()-.5)*.025,a[3*c+0]=g.r,a[3*c+1]=g.g,a[3*c+2]=g.b}let c=new d.BufferGeometry;return c.setAttribute("position",new d.BufferAttribute(e,3)),c.setAttribute("aScale",new d.BufferAttribute(r,1)),c.setAttribute("aRandomness",new d.BufferAttribute(o,1)),c.setAttribute("aColor",new d.BufferAttribute(a,3)),c.setAttribute("aOffset",new d.BufferAttribute(i,1)),c.setAttribute("aArm",new d.BufferAttribute(n,1)),c.boundingSphere=new d.Sphere(new d.Vector3(0,0,0),10.5),{geometry:c,material:new d.ShaderMaterial({uniforms:{uTime:{value:0},uSize:{value:22},uPixelRatio:{value:Math.min(window.devicePixelRatio,1.5)},uScrollProgress:{value:0},uIgnite:{value:0}},vertexShader:m,fragmentShader:p,transparent:!0,depthWrite:!1,blending:d.AdditiveBlending})}},[t]);(0,a.useEffect)(()=>{r.current&&(r.current.uniforms.uPixelRatio.value=l.getPixelRatio())},[n,l]);let f=(0,a.useRef)(1);(0,a.useEffect)(()=>{let e=()=>{f.current=Math.max(1,document.documentElement.scrollHeight-window.innerHeight)};return e(),window.addEventListener("resize",e,{passive:!0}),()=>window.removeEventListener("resize",e)},[]),(0,a.useEffect)(()=>{i.current&&(i.current.rotation.x=-.18)},[]);let h=(0,a.useRef)(null),w=(0,a.useRef)(window.matchMedia("(prefers-reduced-motion: reduce)").matches);return(0,c.F)(e=>{let t=r.current;if(!t)return;if(w.current){t.uniforms.uTime.value=0,t.uniforms.uIgnite.value=1.2,t.uniforms.uScrollProgress.value=0;return}let o=e.clock.getElapsedTime();t.uniforms.uTime.value=o,null===h.current&&(h.current=o);let a=Math.min(1,(o-h.current)/1.6);t.uniforms.uIgnite.value=1.15*(1-Math.pow(1-a,3)),t.uniforms.uScrollProgress.value=Math.min(1,Math.max(0,window.scrollY/f.current))}),(0,o.jsx)("group",{ref:i,children:(0,o.jsxs)("points",{frustumCulled:!1,children:[(0,o.jsx)("primitive",{object:s,attach:"geometry"}),(0,o.jsx)("primitive",{object:u,attach:"material",ref:r})]})})}var h=r(6498),w=r(9498);function g(){let{camera:e}=(0,c.D)(),t=(0,a.useRef)({px:0,py:1.6,pz:6.5,tx:0,ty:0,tz:0,roll:0}),r=(0,a.useRef)({x:0,y:0}),o=(0,a.useRef)({x:0,y:0}),i=(0,a.useRef)(new d.Vector3),n=(0,a.useRef)(new d.Vector3);return(0,a.useEffect)(()=>{if(h.default.registerPlugin(w.ScrollTrigger),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=window.matchMedia("(max-width: 767px)").matches,r=t.current,o=h.default.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:"body",start:"top top",end:"bottom bottom",scrub:e?.9:1.3,invalidateOnRefresh:!0}});return e?(o.fromTo(r,{px:0,py:2.3,pz:6.6,tx:0,ty:0,tz:0,roll:0},{px:0,py:2.05,pz:5.9,tx:0,ty:-.02,tz:-.2,roll:0,duration:.18},0),o.to(r,{px:.25,py:1.3,pz:4.4,tx:0,ty:-.04,tz:-.5,roll:.008,duration:.2},.18),o.to(r,{px:0,py:.55,pz:1.7,tx:0,ty:0,tz:-2.1,roll:.03,duration:.2},.38),o.to(r,{px:-1,py:.65,pz:-.6,tx:.4,ty:.18,tz:-2.8,roll:-.015,duration:.2},.58),o.to(r,{px:2.4,py:.2,pz:.1,tx:-.7,ty:.22,tz:-2.4,roll:-.025,duration:.18},.78)):(o.fromTo(r,{px:0,py:2.45,pz:7,tx:0,ty:0,tz:0,roll:0},{px:0,py:2.2,pz:6.3,tx:0,ty:-.02,tz:-.2,roll:0,duration:.14},0),o.to(r,{px:.4,py:1.4,pz:4.6,tx:0,ty:-.05,tz:-.6,roll:.01,duration:.22},.14),o.to(r,{px:0,py:.3,pz:.7,tx:0,ty:0,tz:-2.6,roll:.05,duration:.2},.36),o.to(r,{px:-1.4,py:.55,pz:-1.6,tx:.5,ty:.2,tz:-3.4,roll:-.02,duration:.2},.56),o.to(r,{px:3.6,py:.05,pz:-.6,tx:-.9,ty:.25,tz:-3,roll:-.04,duration:.14},.76)),o.to(r,{},1),()=>{o.scrollTrigger?.kill(),o.kill()}},[]),(0,a.useEffect)(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||window.matchMedia("(pointer: coarse)").matches)return;let e=e=>{r.current.x=e.clientX/window.innerWidth*2-1,r.current.y=-(e.clientY/window.innerHeight*2-1)};return window.addEventListener("mousemove",e,{passive:!0}),()=>window.removeEventListener("mousemove",e)},[]),(0,a.useEffect)(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!window.matchMedia("(pointer: coarse)").matches)return;let e=e=>{let t=e.gamma??0,o=(e.beta??0)-45;r.current.x=Math.max(-1,Math.min(1,t/35)),r.current.y=Math.max(-1,Math.min(1,-o/35))};return window.addEventListener("deviceorientation",e,{passive:!0}),()=>window.removeEventListener("deviceorientation",e)},[]),(0,c.F)(()=>{let a=t.current;o.current.x+=(r.current.x-o.current.x)*.045,o.current.y+=(r.current.y-o.current.y)*.045;let l=o.current.x,s=o.current.y;n.current.set(a.px+.45*l,a.py+.18*s,a.pz),i.current.set(a.tx-.14*l,a.ty-.06*s,a.tz),e.position.lerp(n.current,.055),e.lookAt(i.current),e.rotation.z=a.roll}),null}function x(){let e=(0,a.useMemo)(()=>window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(max-width: 767px)").matches,[]),t=e?u.DD.SMALL:u.DD.MEDIUM;return(0,o.jsxs)(i.Xz,{dpr:e?[1,1.25]:[1,1.5],gl:{antialias:!1,alpha:!0,powerPreference:"high-performance",stencil:!1,depth:!1},camera:{position:[0,2.45,7],fov:48,near:.01,far:200},style:{touchAction:"auto"},frameloop:"always",children:[(0,o.jsx)("color",{attach:"background",args:["#050708"]}),(0,o.jsx)(f,{count:e?14e3:32e3}),(0,o.jsx)(g,{}),(0,o.jsxs)(n.x,{enableNormalPass:!1,multisampling:0,children:[(0,o.jsx)(l.d,{intensity:e?1.35:1.6,luminanceThreshold:.06,luminanceSmoothing:.22,kernelSize:t,mipmapBlur:!0}),(0,o.jsx)(s.s,{eskil:!1,offset:.22,darkness:.9})]})]})}}}]);