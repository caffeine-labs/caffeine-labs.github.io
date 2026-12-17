import{$ as e,B as t,I as n,St as r,Y as i,et as a,ht as o,lt as s,z as c}from"./routing-DRcpCK2o.js";var l=s(`<div>`),u=s(`<canvas class="block h-full w-full bg-transparent"aria-hidden=true style="opacity:1;transition:opacity 300ms ease;background-color:transparent">`),d=`#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](
  vec2(-1.0, -1.0),
  vec2(3.0, -1.0),
  vec2(-1.0, 3.0)
);
void main() {
  gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0);
}
`,f=`#version 300 es
precision highp float;

uniform vec4 u_head;    // centre.xy, plate size, glow clock
uniform vec4 u_motion;  // speed, drift, swirl, radius
uniform vec4 u_shape;   // scale, bulge, warp, zoom
uniform vec4 u_detail;  // ripple, edgeGain, blur, fringe
uniform vec4 u_tone;    // exposure, contrast, saturation, floor level
uniform vec4 u_light;   // lambert light, rim, input, output
uniform vec4 u_tint;    // main yellow
uniform vec4 u_body;    // deep body
uniform vec4 u_sheen;   // hot highlight
uniform vec4 u_oxide;   // shadow/amber
uniform vec4 u_size;    // canvas width, height

out vec4 outColor;

vec2 orbUVAt(vec2 fragCoord) {
  // Anchor to actual canvas center (avoids crop when layout/coords mismatch).
  vec2 center = u_size.xy * 0.5;
  float plate = max(min(u_size.x, u_size.y), 1.0);
  return 2.0 * (fragCoord - center) / plate;
}

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float hash21(vec2 p0) {
  vec2 p = fract(p0 * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(cell);
  float b = hash21(cell + vec2(1.0, 0.0));
  float c = hash21(cell + vec2(0.0, 1.0));
  float d = hash21(cell + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p0) {
  vec2 p = p0;
  float v = 0.0;
  float a = 0.55;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot(0.45) * p * 2.02 + vec2(13.7, 7.9);
    a *= 0.56;
  }
  return v;
}

vec3 globeSurface(vec2 fragCoord) {
  vec2 uv = orbUVAt(fragCoord);
  vec2 pl = uv / max(u_motion.w, 0.001);
  float z = sqrt(max(1.0 - dot(pl, pl), 0.0));
  vec3 n = normalize(vec3(pl, z));

  float spin = u_motion.y * 0.35;
  float tilt = 0.38;
  vec2 sx = rot(spin) * n.xz;
  vec3 sn = normalize(vec3(sx.x, n.y * cos(tilt) - sx.y * sin(tilt), n.y * sin(tilt) + sx.y * cos(tilt)));

  // Sample from 3D sphere direction (all axes, signed). No lon/atan seam and no mirrored halves.
  vec3 p = sn;
  float flow = fbm(vec2(p.x * 2.2 + p.y * 0.8, p.z * 2.0 - p.y * 0.6) + vec2(u_motion.x * 0.07, -u_motion.x * 0.05));
  float detail = fbm(vec2(p.z * 3.6 + flow * 0.7, p.y * 3.0 - p.x * 0.5) + vec2(-u_motion.x * 0.04, u_motion.x * 0.03));
  float micro = fbm(vec2(p.x * 7.5 + detail * 0.4, p.z * 6.8 - p.y * 1.2) + vec2(u_motion.x * 0.02, -u_motion.x * 0.015));
  float continents = fbm(vec2(p.x * 2.4 + detail * 0.25, p.z * 1.8 + p.y * 1.2) + vec2(u_motion.x * 0.02, 0.0));
  float land = smoothstep(0.44, 0.68, continents + detail * 0.08);

  vec3 q = p * 6.0;
  float ridges = 0.55 * (1.0 - abs(sin(q.x + flow * 2.2 + p.y * 1.4)));
  ridges += 0.35 * (1.0 - abs(sin(q.y * 1.2 - q.z * 0.8 + detail * 1.8)));
  ridges += 0.25 * (1.0 - abs(sin(q.z * 1.0 + q.x * 0.6 - u_motion.x * 0.1)));
  ridges = ridges * 0.33;
  float filaments = smoothstep(0.66, 0.92, ridges + detail * 0.2) * (0.55 + 0.45 * land);

  float cloudField = fbm(vec2(p.x * 3.4 - p.z * 1.0, p.y * 2.6 + p.z * 1.4) + vec2(-u_motion.x * 0.06, flow * 0.18));
  float clouds = smoothstep(0.60, 0.90, cloudField) * smoothstep(-0.1, 0.7, 1.0 - abs(p.y));

  float angle = u_head.w * 0.12;
  vec3 lightDir = normalize(vec3(-0.55 + cos(angle) * 0.25, 0.45 + sin(angle * 0.8) * 0.12, 0.78));
  float lambert = clamp(dot(n, lightDir), 0.0, 1.0);
  vec3 halfv = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float spec = pow(clamp(dot(n, halfv), 0.0, 1.0), 64.0);
  float fres = pow(1.0 - z, 4.0);

  vec3 deep = mix(u_body.rgb, u_oxide.rgb, 0.45 + 0.35 * (1.0 - z));
  vec3 ocean = mix(deep, u_tint.rgb * 0.40, 0.45 + 0.25 * flow);
  ocean += u_tint.rgb * micro * 0.06;
  vec3 landColor = mix(u_tint.rgb * 0.60, u_sheen.rgb * 0.95, land * 0.78 + detail * 0.22);
  vec3 col = mix(ocean, landColor, 0.34 + 0.52 * land);
  col += mix(u_tint.rgb, u_sheen.rgb, 0.45) * filaments * 0.22;
  col = mix(col, mix(u_sheen.rgb, u_tint.rgb, 0.35), clouds * 0.16);
  col += u_tint.rgb * pow(max(detail, 0.0), 2.4) * 0.07;

  col *= 0.20 + 0.98 * lambert;
  col += u_sheen.rgb * spec * 0.42;
  col += mix(u_tint.rgb, u_sheen.rgb, 0.5) * fres * 0.72;

  float terminator = exp(-pow((lambert - 0.08) * 6.0, 2.0));
  col += u_tint.rgb * terminator * 0.20;

  return col;
}

vec4 computeOrb(vec2 fragCoord) {
  vec2 uv = orbUVAt(fragCoord);
  float dist = length(uv);
  float angle = atan(uv.y, uv.x);

  float d = dist * (1.0 + (u_shape.y - 1.0) * smoothstep(0.25, 1.1, dist));
  float radius = u_motion.w;
  float edge = u_detail.y;
  float blur = max(u_detail.z, 0.0005);
  float outer = 1.0 - smoothstep(radius, radius + edge + blur, d);
  float inner = smoothstep(radius - blur, radius + blur * 0.35, d);

  vec3 col = globeSurface(fragCoord);

  float ring = smoothstep(radius - blur * 2.0, radius, d) * (1.0 - smoothstep(radius, radius + edge + blur, d));
  col += mix(u_tint.rgb, u_sheen.rgb, 0.35) * ring * 0.55;

  // Keep atmosphere inside the same outer envelope as alpha to avoid a visible fringe.
  float atmosphere = (1.0 - smoothstep(radius, radius + edge + blur, d)) * smoothstep(radius - blur, radius + blur, d);
  col += u_tint.rgb * atmosphere * 0.35;

  // Rays disabled: globe only (no external glow/rays).
  // float outside = max(d - radius, 0.0);
  // float rayField = sin(angle * 10.0 + u_head.w * 0.25) * 0.5 + 0.5;
  // rayField = mix(0.35, 1.0, rayField);
  // float rays = exp(-outside * 1.35) * rayField * 0.18;
  // float halo = exp(-pow(outside * 1.9, 1.35)) * 0.42;
  // float fade = 1.0 - smoothstep(radius * 0.15, radius * 1.9, outside);
  // col += u_tint.rgb * (halo * 0.75 + rays * fade);

  float glowPulse = 0.90 + 0.10 * sin(u_head.w * 0.9);
  float alpha = clamp(outer * (0.92 + inner * 0.08) * glowPulse, 0.0, 1.0);

  col *= u_tone.x;
  col = (col - 0.5) * u_tone.y + 0.5;
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(luma), col, u_tone.z);
  col = max(col, vec3(0.0));

  return vec4(clamp(col, 0.0, 1.2), alpha);
}

void main() {
  // WebGL gl_FragCoord is bottom-up; orbUVAt/light math is authored for y-up coords.
  vec2 frag = vec2(gl_FragCoord.x, gl_FragCoord.y);
  vec4 color = computeOrb(frag);
  outColor = color;
}
`,p={speed:.62,scale:1,radius:.76,glow:.95},m={tintR:.98,tintG:.83,tintB:.27,bodyR:.1,bodyG:.08,bodyB:.03,sheenR:1,sheenG:.95,sheenB:.72,oxideR:.55,oxideG:.34,oxideB:.06},h=`headX.headY.plate.glowClock.speed.drift.swirl.radius.scale.bulge.warp.zoom.ripple.edgeGain.blur.fringe.exposure.contrast.saturation.floorLevel.lambertLight.rimStrength.edgeIn.edgeOut.tintR.tintG.tintB.tintPad.bodyR.bodyG.bodyB.bodyPad.sheenR.sheenG.sheenB.sheenPad.oxideR.oxideG.oxideB.oxidePad.width.height.padW.padH`.split(`.`),g=Object.fromEntries(h.map((e,t)=>[e,t]));function _(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.error(`[orb] shader compile failed:`,e.getShaderInfoLog(r)),e.deleteShader(r),null)):null}function v(e){let t=_(e,e.VERTEX_SHADER,d),n=_(e,e.FRAGMENT_SHADER,f);if(!t||!n)return null;let r=e.createProgram();return r?(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),e.getProgramParameter(r,e.LINK_STATUS)?r:(console.error(`[orb] program link failed:`,e.getProgramInfoLog(r)),e.deleteProgram(r),null)):null}var y={head:`u_head`,motion:`u_motion`,shape:`u_shape`,detail:`u_detail`,tone:`u_tone`,light:`u_light`,tint:`u_tint`,body:`u_body`,sheen:`u_sheen`,oxide:`u_oxide`,size:`u_size`},b=[`head`,`motion`,`shape`,`detail`,`tone`,`light`,`tint`,`body`,`sheen`,`oxide`,`size`];function x(r){var a=t(l);return i(a,o(S,{})),c(()=>e(r.class??`absolute inset-0 h-full w-full`),(e,t)=>{n(a,e,t)}),a}function S(){let e;r(()=>{let t=e;if(!t)return;let n=!1,r=0,i=null,a=()=>{n||(t.style.opacity=`0`)},o=()=>{let e=t.getContext(`webgl2`,{antialias:!0,alpha:!0,premultipliedAlpha:!1});if(!e){console.warn(`[orb] WebGL2 not available`),a();return}let o=v(e);if(!o){a();return}e.disable(e.DEPTH_TEST),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.clearColor(0,0,0,0);let s=e.createVertexArray();e.bindVertexArray(s);let c=new Map;for(let t of b){let n=e.getUniformLocation(o,y[t]);n&&c.set(t,n)}let l=new Float32Array(h.length),u=e=>g[e]??0;(()=>{l[u(`speed`)]=p.speed,l[u(`drift`)]=1,l[u(`swirl`)]=.25,l[u(`radius`)]=p.radius,l[u(`scale`)]=p.scale,l[u(`bulge`)]=1,l[u(`warp`)]=.35,l[u(`zoom`)]=1,l[u(`ripple`)]=0,l[u(`edgeGain`)]=.04,l[u(`blur`)]=.01,l[u(`fringe`)]=0,l[u(`exposure`)]=1.05,l[u(`contrast`)]=1.08,l[u(`saturation`)]=1.05,l[u(`floorLevel`)]=0,l[u(`lambertLight`)]=.8,l[u(`rimStrength`)]=.7,l[u(`edgeIn`)]=0,l[u(`edgeOut`)]=1;for(let[e,t]of Object.entries(m))l[u(e)]=t})();let d=()=>{let n=Math.min(window.devicePixelRatio||1,2),r=t.getBoundingClientRect(),i=Math.max(1,r.width),a=Math.max(1,r.height),o=Math.min(1,1400/Math.max(i,a)),s=Math.max(1,Math.round(i*n*o)),c=Math.max(1,Math.round(a*n*o));(t.width!==s||t.height!==c)&&(t.width=s,t.height=c);let d=s/2,f=c/2,p=Math.min(s,c),m=Math.max(160,Math.min(500,p*.88))/Math.max(1,p);l[u(`centerX`)]=d,l[u(`centerY`)]=f,l[u(`plate`)]=Math.max(1,p),l[u(`radius`)]=m,l[u(`width`)]=s,l[u(`height`)]=c,e.viewport(0,0,s,c)};d(),i=new ResizeObserver(()=>d()),i.observe(t),t.parentElement&&i.observe(t.parentElement),window.addEventListener(`resize`,d);let f=!0,_=()=>{f=!document.hidden,f&&!n&&(r=requestAnimationFrame(w))};document.addEventListener(`visibilitychange`,_);let x=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=performance.now(),C=0,w=t=>{if(n||!f)return;let i=(t-S)/1e3;x||(C=i),l[u(`glowClock`)]=C,l[u(`drift`)]=C,e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(o),e.bindVertexArray(s);let a=0;for(let t of b){let n=c.get(t);n&&e.uniform4fv(n,l.subarray(a,a+4)),a+=4}e.drawArrays(e.TRIANGLES,0,3),r=requestAnimationFrame(w)};return r=requestAnimationFrame(w),()=>{n=!0,cancelAnimationFrame(r),i?.disconnect(),window.removeEventListener(`resize`,d),document.removeEventListener(`visibilitychange`,_),e.deleteProgram(o),e.deleteVertexArray(s)}},s;try{s=o()}catch(e){console.error(`[orb] start failed:`,e),a()}return()=>{s&&s()}});var n=t(u),i=e;return typeof i==`function`||Array.isArray(i)?a(()=>i,n):e=n,n}var C=s(`<div class="cover-orb w-full">`);function w(){var e=t(C);return i(e,o(x,{class:`cover-orb-canvas`})),e}export{w as t};