var hr=Object.defineProperty;var mr=(f,a)=>{for(var H in a)hr(f,H,{get:a[H],enumerable:!0})};var dn={};mr(dn,{default:()=>Ro,meta:()=>To});var To={name:"contour map",category:"nature",note:"an island in contour lines, its hills slowly reshaping",cols:72,rows:20,fps:8},Ba=.6,la=1.2,Qe=.26,br=280,pr=60,xr=1.15,gr=1,wr=4,Eo=.55,fn=[[.21,.08,0,.055,.51,0],[-.13,.27,1.7,-.035,.42,2.1],[.34,-.19,4.1,.025,.31,4],[.09,.41,2.6,.045,.25,1.1],[-.47,-.12,5.3,-.065,.17,5.2]];function Ro(){let{cols:f,rows:a}=To,H=f/2*Ba,j=a/2*la,J=f+1,U=f*a,te=new Float64Array(J*(a+1)),Te=new Float64Array(U),fe=new Float64Array(U),L=new Float64Array(U),ae=new Int16Array(U),me=new Float64Array(U),pe=new Uint8Array(U),qe=new Float64Array(U),G=new Uint8Array(U),q=new Uint8Array(U),et=new Array(U),yt=(de,xe,se)=>{let E=1;for(let N=0;N<fn.length;N++){let[D,$,b,,M]=fn[N];E+=M*Math.sin(D*de+$*xe+b+se[N])}return E=Eo+Math.log1p(Math.exp(6*(E-Eo)))/6,Math.exp(-((de/17)**2)-(xe/8)**2)*(1-(de/H)**2)*(1-(xe/j)**2)*E},Gt=de=>Math.abs(fe[de])*Ba>Math.abs(L[de])*la,Wt=(de,xe)=>{let se=new Uint8Array(U);for(let E=0;E<U;E++){let N=de[E];if(!N)continue;let D=E/f|0,$=E%f,[b,M]=Gt(E)?[$>0?E-1:-1,$<f-1?E+1:-1]:[D>0?E-f:-1,D<a-1?E+f:-1],O=v=>v>=0&&de[v]===N&&(xe[v]<xe[E]||xe[v]===xe[E]&&v<E);!O(b)&&!O(M)&&(se[E]=1)}q.fill(0);for(let E=0;E<U;E++){if(!se[E]||q[E])continue;let N=[E];q[E]=1;for(let D=0;D<N.length;D++){let $=N[D]/f|0,b=N[D]%f;for(let M=-1;M<=1;M++)for(let O=-1;O<=1;O++){let v=$+M,F=b+O,V=v*f+F;v>=0&&v<a&&F>=0&&F<f&&se[V]&&!q[V]&&de[V]===de[E]&&(q[V]=1,N.push(V))}}if(N.length<wr)for(let D of N)se[D]=0}return se};return de=>{let xe=2*Math.PI*de/pr,se=fn.map(([,,,b,,M])=>b*br+Math.sign(b)*xr*Math.sin(xe+M));for(let b=0;b<=a;b++)for(let M=0;M<=f;M++)te[b*J+M]=yt((M-f/2)*Ba,(b-a/2)*la,se);for(let b=0,M=0;b<a;b++)for(let O=0;O<f;O++,M++){let v=te[b*J+O],F=te[b*J+O+1],V=te[(b+1)*J+O],Z=te[(b+1)*J+O+1];Te[M]=(v+F+V+Z)/4,fe[M]=(F+Z-v-V)/(2*Ba),L[M]=(V+Z-v-F)/(2*la),ae[M]=pe[M]=0;let Y=Math.min(v,F,V,Z),ge=Math.max(v,F,V,Z),De=Math.hypot(fe[M],L[M])||1e-9,Le=Math.round(Te[M]/Qe);Le>=1&&Y<Le*Qe&&ge>=Le*Qe&&(Qe/De>gr||Le%2===1)&&(ae[M]=Le,me[M]=Math.abs(Le*Qe-Te[M])/De),Y<Qe/2&&ge>=Qe/2&&(pe[M]=1,qe[M]=Math.abs(Qe/2-Te[M])/De)}G.fill(0);let E=[];for(let b=0;b<U;b++){let M=b/f|0,O=b%f;(M===0||O===0||M===a-1||O===f-1)&&Te[b]<Qe/2&&(G[b]=1,E.push(b))}for(;E.length;){let b=E.pop(),M=b/f|0,O=b%f;for(let v of[O>0?b-1:-1,O<f-1?b+1:-1,M>0?b-f:-1,M<a-1?b+f:-1])v>=0&&!G[v]&&Te[v]<Qe/2&&(G[v]=1,E.push(v))}for(let b=0;b<U;b++){let M=b/f|0,O=b%f;pe[b]&&!G[b]&&!(O>0&&G[b-1])&&!(O<f-1&&G[b+1])&&!(M>0&&G[b-f])&&!(M<a-1&&G[b+f])&&(pe[b]=0)}let N=Wt(ae,me),D=Wt(pe,qe);for(let b=0;b<U;b++){if(et[b]=D[b]?"\xB7":" ",!N[b])continue;let M=ae[b],O=b%f,v=Math.atan2(Math.abs(fe[b]),Math.abs(L[b]))*(180/Math.PI),F=.5+(M*Qe-Te[b])/((L[b]||1e-9)*la),V=Y=>Y>=0&&N[Y]&&ae[Y]===M&&me[Y]<me[b],Z=v>45&&v<=63&&(V(O>0?b-1:-1)||V(O<f-1?b+1:-1));v>76?et[b]="|":v>45&&!(Z&&(F<.35||F>.65))?et[b]=fe[b]*L[b]>0?"/":"\\":v<10&&!Z?et[b]=F<.6?"-":"_":et[b]=F<.3?"'":F<.6?"-":F<.85?".":"_"}let $=[];for(let b=0;b<a;b++)$.push(et.slice(b*f,(b+1)*f).join(""));return $.join(`
`)}}function Pa(f){return f>=4352&&(f<=4447||f===9001||f===9002||f>=11904&&f<=42191&&f!==12351||f>=44032&&f<=55203||f>=63744&&f<=64255||f>=65040&&f<=65049||f>=65072&&f<=65135||f>=65280&&f<=65376||f>=65504&&f<=65510)?2:1}function So(f,a,H={}){let j=typeof a=="function"?a:a.default,J=typeof a=="function"?{}:a.meta,{fps:U=J.fps??30,motion:te=!1,...Te}={...J.options,...H},fe=j(Te),{cols:L=80,rows:ae=24,palette:me,ground:pe,cell:qe=2}=J,G=f instanceof HTMLCanvasElement?f:null,q=me&&G?new Uint8Array(L*ae):void 0,et=v=>v[0]==="#"?[1,3,5].map(F=>parseInt(v.slice(F,F+2),16)):(v.match(/[\d.]+/g)||[]).map(Number),yt=v=>{let F=et(v);return .2126*F[0]+.7152*F[1]+.0722*F[2]<128},Gt=()=>({paper:G&&pe?!yt(pe):yt(getComputedStyle(f).color),color:q}),de=!te&&typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches?J.still??0:0,xe=()=>{f.textContent=fe(de,Gt())},se;if(G){let v=ke=>`${ke}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,F=G.getContext("2d"),V=document.createElement("canvas"),Z=V.getContext("2d"),Y=new Map,ge=0,De=0,Le=0,Nt=0,Mt=0,Et=0,tt=0,Dt=-1,ze="",Tt=new Int32Array(0),qt=new Int32Array(0),Ot=new Int32Array(0),Rt=new Int32Array(0),A=!0,Vt=new Int32Array(L*ae).fill(-1),B=new Int32Array(L*ae),mt=q&&new Uint8Array(L*ae),bt=q&&new Uint8Array(L*ae);G.style.display||="block",G.style.width||="100%",G.style.aspectRatio=`${L} / ${ae*qe}`;let it=()=>{Dt=G.clientWidth,ge=Dt*(devicePixelRatio||1)/L,De=ge*qe,Le=Math.ceil(ge),Nt=Math.ceil(De),Mt=Le+2,Et=Nt+2,tt=2*Mt,G.width=Math.round(ge*L),G.height=Math.round(De*ae),V.width=tt*32,V.height=Et*32,Tt=Int32Array.from({length:L+1},(ke,X)=>Math.round(X*ge)),qt=Int32Array.from({length:ae+1},(ke,X)=>Math.round(X*De)),Ot=Int32Array.from({length:L},(ke,X)=>Math.round(X*ge+(ge-Le)/2)),Rt=Int32Array.from({length:ae},(ke,X)=>Math.round(X*De+(De-Nt)/2)),Y.clear(),A=!0},Yt=(ke,X)=>{let we=Pa(ke),ne=ke*256+X,ie=Y.get(ne);if(ie!==void 0)return ie;Y.size===1024&&(Z.clearRect(0,0,V.width,V.height),Y.clear()),ie=Y.size;let he=ie%32*tt+1,Pe=Math.floor(ie/32)*Et+1;return Z.font=v(we===1?ge/.6:ge/.5),Z.textAlign="center",Z.textBaseline="middle",Z.fillStyle=me?me[X]||me[0]:ze,Z.save(),Z.beginPath(),Z.rect(he-1,Pe-1,we*Mt,Et),Z.clip(),Z.fillText(String.fromCharCode(ke),he+we*Le/2,Pe+Nt/2),Z.restore(),Y.set(ne,ie),ie};xe=()=>{!me&&getComputedStyle(G).color!==ze&&(ze=getComputedStyle(G).color,Y.clear(),Z.clearRect(0,0,V.width,V.height),A=!0);let ke=fe(de,Gt());pe&&(F.fillStyle=pe),B.fill(-1);for(let X=0,we=0,ne=0,ie=0;X<ke.length;X++){let he=ke.charCodeAt(X);if(he===10){ne=we=0,ie++;continue}let Pe=ie*L+we++,Ve=Pa(he);if(ne>=L){ne+=Ve;continue}let Xt=Math.min(Ve,L-ne),ve=ie*L+ne;B[ve]=he;for(let Oe=1;Oe<Xt;Oe++)B[ve+Oe]=-2;q&&mt&&(mt[ve]=q[Pe]),ne+=Ve}A&&(pe?F.fillRect(0,0,G.width,G.height):F.clearRect(0,0,G.width,G.height),Vt.fill(-1));for(let X=0,we=0,ne=0;X<B.length;X++,++ne===L&&(ne=0,we++)){let ie=B[X];if(ie===-2||!A&&ie===Vt[X]&&(!q||mt[X]===bt[X]))continue;let he=Tt[ne],Pe=qt[we],Ve=ie===-1?1:Pa(ie),Xt=Math.min(Ve,L-ne),ve=Tt[ne+Xt]-he,Oe=qt[we+1]-Pe;if(pe?F.fillRect(he,Pe,ve,Oe):F.clearRect(he,Pe,ve,Oe),ie>32){let $t=Yt(ie,q?mt[X]:0);F.drawImage(V,$t%32*tt+1+he-Ot[ne],Math.floor($t/32)*Et+1+Pe-Rt[we],ve,Oe,he,Pe,ve,Oe)}}Vt.set(B),q&&mt&&bt&&bt.set(mt),A=!1},it(),se=new ResizeObserver(()=>{G.clientWidth!==Dt&&(it(),xe())}),se.observe(G)}if(xe(),!U)return()=>se?.disconnect();let E=matchMedia("(prefers-reduced-motion: reduce)"),N=0,D=0,$=!1,b=v=>{N=requestAnimationFrame(b);let F=v-D;F<1e3/U-2||(D=v,de+=Math.min(F,100)/1e3,xe())},M=()=>{let v=$&&!document.hidden&&(te||!E.matches);v&&!N?(D=performance.now(),N=requestAnimationFrame(b)):!v&&N&&(cancelAnimationFrame(N),N=0)},O=new IntersectionObserver(v=>{$=v[v.length-1].isIntersecting,M()});return O.observe(f),document.addEventListener("visibilitychange",M),E.addEventListener("change",M),()=>{O.disconnect(),se?.disconnect(),cancelAnimationFrame(N),N=0,document.removeEventListener("visibilitychange",M),E.removeEventListener("change",M)}}function ua(f,a,{omega:H,zeta:j},J){let U=f.x-a;if(j>.9995){let fe=f.v+H*U,L=Math.exp(-H*J);f.x=a+(U+fe*J)*L,f.v=(f.v-H*fe*J)*L}else{let fe=H*Math.sqrt(1-j*j),L=(f.v+j*H*U)/fe,ae=Math.exp(-j*H*J),me=Math.cos(fe*J),pe=Math.sin(fe*J),qe=(U*me+L*pe)*ae;f.x=a+qe,f.v=ae*fe*(L*me-U*pe)-j*H*qe}let te=Math.max(1,Math.abs(a)),Te=Math.abs(f.x-a)<5e-4*te&&Math.abs(f.v)<.005*te;return Te&&(f.x=a,f.v=0),!Te}var ca={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},C={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},mn={...ca,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},vr={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Fo={...ca,stack:3.5,hold:.5},Pr={...mn,stack:Fo.stack,hold:Fo.hold},Fe={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42};var ee={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},st={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function yr(f){return st.on?Math.min(Math.max(st.reach*f,st.reachMin),Math.max(st.reachMin,st.reachMax)):0}var hn=new WeakSet;function Lo(f,a,H=.55){return a>0?Math.sign(f)*a*(1-1/(Math.abs(f)*H/a+1)):0}var ko=(f,a,H)=>f+(a-f)*H,S=(f,a=0,H=1)=>Math.max(a,Math.min(H,f)),Ua=(f,a,H)=>{let j=S((H-f)/(a-f));return j*j*(3-2*j)};var Mr=120,Co=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Er=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Tr=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Rr=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform vec2 uAt;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
#ifdef DROPS
uniform vec3 uDrop;
uniform vec4 uDrops[4];
uniform float uDropCount;
#endif
uniform float uNever;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform vec4 uBlobLine;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
#ifdef BEND
uniform vec2 uRadial;
uniform vec4 uBezel;
#else
const vec2 uRadial = vec2(0.0);
const vec4 uBezel = vec4(0.0);
#endif
uniform float uBezelShine;
#ifdef FACE
#ifdef TAB
uniform vec4 uTab;
#else
const vec4 uTab = vec4(0.0, 0.0, 1.0, 0.0);
#endif
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
uniform float uFaceAim;
uniform vec3 uFaceMore;
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
uniform vec4 uFrame;
uniform vec2 uFrameOn;
uniform vec3 uKept;
uniform highp sampler2DArray uKeptPic;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLook;
uniform sampler2D uFrostPic;
#ifdef PASS
uniform vec4 uFrostPass;
#else
const vec4 uFrostPass = vec4(0.0);
#endif
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
uniform float uNearFade;
out vec4 outColor;

vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
#ifdef DROPS
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
#endif
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
float selfShape(vec2 p) {
  float s = bodyShape(p);
#ifdef BLOB
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
#else
  return s;
#endif
}
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
float shape(vec2 p) {
  float s = selfShape(p);
#if defined(NEAR) || defined(BLOB)
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
#else
  if (uNever > 0.0) s = min(s, length(p) - uNever);
#endif
  return s;
}
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
#ifdef BLOB
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
#endif
#ifdef NEAR
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
#endif
  return f;
}
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, (gl_FragCoord.xy - uAt) * uFrostPass.zw).rgb;
}

#ifdef FACE
vec4 spelled(float x) {
  highp uint bits = floatBitsToUint(x);
  return vec4(uvec4(bits, bits >> 8, bits >> 16, bits >> 24) & 255u) / 255.0;
}
float kept(int colour) {
  highp uvec4 b = uvec4(texelFetch(uKeptPic, ivec3(ivec2(gl_FragCoord.xy - uAt - uKept.yz), colour), 0) * 255.0 + 0.5);
  return uintBitsToFloat(b.x | b.y << 8 | b.z << 16 | b.w << 24);
}
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = gl_FragCoord.xy - uAt;
  if (pre) fc *= uFrostPass.y;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  float cover = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
  }
#else
  if (uNever > 0.0) cover *= uNever;
#endif
  bool bare = !pre && mask * cover < 1.0;

  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float stacked = 0.0;
#ifdef NEAR
  if (bare && uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
  }
#endif
  float sh = 0.0;
  bool shaded = bare && (uShadow > 0.0 || uNearCount > 0.0);
#ifdef FACE
  if (faced && !blends) shaded = false;
#endif
  if (shaded) {
    float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
    float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
    float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
    float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
    sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced && bare) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5 && uFaceLight.z > 0.0) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
#ifdef FRAME
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif
#endif

  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  if (uNearCount > 0.0) {
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (uKept.x > 3.5) frost = vec3(kept(0), kept(1), kept(2));
    else if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    if (uKept.x > 0.5 && uKept.x < 3.5) {
      outColor = spelled(uKept.x < 1.5 ? frost.r : uKept.x < 2.5 ? frost.g : frost.b);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
#ifdef LIT
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
#else
      outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
      return;
#endif
    }
  }
#endif

#ifdef LIT
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  float mirrorShare = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }
#endif

  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  vec4 fg = texture(uFront, (gl_FragCoord.xy - uAt) / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
#endif
}
`;function Sr(){let f=document.createElement("canvas"),a=f.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!a)return null;let H=(e,t)=>{let o=a.createShader(e);return o?(a.shaderSource(o,t),a.compileShader(o),o):null},j=a.getExtension("KHR_parallel_shader_compile"),J=H(a.VERTEX_SHADER,Er);if(!J)return null;let U=0;a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW),a.enableVertexAttribArray(U),a.vertexAttribPointer(U,2,a.FLOAT,!1,0,0);let te=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},Te=e=>{a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,e?a.LINEAR_MIPMAP_LINEAR:a.LINEAR)},fe=e=>{let t=a.createTexture();return a.bindTexture(a.TEXTURE_2D,t),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4)),Te(e),e&&a.generateMipmap(a.TEXTURE_2D),t},L={clear:te(),face:te()},ae=(e,t,o,r)=>e.tex&&e.w===t&&e.h===o?(a.bindTexture(a.TEXTURE_2D,e.tex),!1):(e.tex&&a.deleteTexture(e.tex),e.tex=a.createTexture(),a.bindTexture(a.TEXTURE_2D,e.tex),Te(r),a.texStorage2D(a.TEXTURE_2D,r?Math.floor(Math.log2(Math.max(t,o)))+1:1,a.RGBA8,t,o),e.w=t,e.h=o,!0),me=(e,t,o,r,s=o,i=L.clear)=>{let n=t.width,c=t.height;if(ae(e,n,c,o)&&(r=null),r&&i.ctx){let u=Math.min(n,Math.max(i.canvas.width,r.w)),p=Math.min(c,Math.max(i.canvas.height,r.h));(i.canvas.width!==u||i.canvas.height!==p)&&(i.canvas.width=u,i.canvas.height=p),r={x:Math.min(r.x,n-u),y:Math.min(r.y,c-p),w:u,h:p};let g=i.ctx;g.globalCompositeOperation="copy",g.imageSmoothingEnabled=!1,g.drawImage(t,r.x,r.y,r.w,r.h,0,0,r.w,r.h),a.texSubImage2D(a.TEXTURE_2D,0,r.x,c-r.y-r.h,a.RGBA,a.UNSIGNED_BYTE,i.canvas)}else r=null,a.texSubImage2D(a.TEXTURE_2D,0,0,0,a.RGBA,a.UNSIGNED_BYTE,t);return s&&a.generateMipmap(a.TEXTURE_2D),r??null},pe=te(),qe=te();if(!pe.ctx||!qe.ctx)return null;let G=12,q=new Map,et=0,yt=(e,t)=>{let o=te();return o.canvas.width=e,o.canvas.height=t,o},Gt=(e,t,o,r,s)=>{let i=`${e}x${t}|${o}x${r}`,n=q.get(i);if(!n){if(q.size>=G){let c="",u=1/0;for(let[g,y]of q)y.used<u&&([c,u]=[g,y.used]);let p=q.get(c);for(let g of p?[p.back,p.front]:[])g&&(g.canvas.width=g.canvas.height=0);q.delete(c)}q.set(i,n={back:yt(e,t),front:null,used:0,of:s})}return o&&!n.front&&(n.front=yt(o,r)),n.used=++et,n},Wt={most:2},de=(e,t)=>{let o=e.refraction;if(!o||e.blob?.material||S(o.blurMix??1)<1)return 0;let r=Math.max(0,o.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t;return r>0?S(Math.floor(Math.log2(r*.8)-.5),0,Wt.most):0},xe=(e,t,o)=>{let r=e.refraction;return r.tab?!0:o||e.face||e.frame||(r.blur??0)>0||e.blob||(e.droplet?.r??0)>0||e.droplets?.length||(r.radial??0)>0||(r.bezel?.depth??0)>0?!1:Math.max(r.blurCenter,r.blurEdge)+Math.log2(Math.max(e.unit*t/2.27,.001))<-.01},se=new Map,E=te();if(!E.ctx)return null;let N=[],D=new Map,$=.5,b=new Set,M=.25,O=2,v=document.createElement("canvas"),F=v.getContext("2d",{willReadFrequently:!0}),V=e=>{if(!F)return null;let t=Math.max(1,Math.round(e.width*M)),o=Math.max(1,Math.round(e.height*M));return(v.width<t||v.height<o)&&(v.width=Math.max(v.width,t),v.height=Math.max(v.height,o)),F.globalCompositeOperation="copy",F.imageSmoothingQuality="high",F.drawImage(e,0,0,e.width,e.height,0,0,t,o),F.getImageData(0,0,t,o).data},Z=(e,t)=>{if(e.length!==t.length)return!0;for(let o=0;o<e.length;o++)if(Math.abs(e[o]-t[o])>O)return!0;return!1},Y,ge=()=>{if(Y!==void 0)return Y;Y=null;let e=H(a.FRAGMENT_SHADER,Tr),t=a.createProgram(),o=a.createFramebuffer();return!e||!t||!o?null:(a.attachShader(t,J),a.attachShader(t,e),a.bindAttribLocation(t,U,"a"),a.linkProgram(t),Y={program:t,at:null,fbo:o,sure:!1})},De=()=>{let e=ge();if(!e||e.sure)return!!e;if(a.getProgramParameter(e.program,a.LINK_STATUS)){a.useProgram(e.program),a.uniform1i(a.getUniformLocation(e.program,"uWas"),4),a.uniform1i(a.getUniformLocation(e.program,"uNext"),5),e.at=a.getUniformLocation(e.program,"uMix");let t={tex:null,w:0,h:0};a.activeTexture(a.TEXTURE5),ae(t,1,1,!1),a.bindFramebuffer(a.FRAMEBUFFER,e.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t.tex,0),e.sure=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE;for(let o of[a.TEXTURE4,a.TEXTURE5])a.activeTexture(o),a.bindTexture(a.TEXTURE_2D,ze.front);e.sure&&(a.viewport(0,0,1,1),a.drawArrays(a.TRIANGLES,0,3)),a.deleteTexture(t.tex),a.bindFramebuffer(a.FRAMEBUFFER,null),a.useProgram(ne?.program??null)}return e.sure||(Y=null),e.sure},Le=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},Nt=(e,t)=>{if(!De())return Le(e);let o=Y;a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,e.was.tex),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,e.next.tex),a.activeTexture(a.TEXTURE2),ae(e.pic,e.w,e.h,!0),a.bindFramebuffer(a.FRAMEBUFFER,o.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e.pic.tex,0),a.viewport(0,0,e.w,e.h),a.useProgram(o.program),a.uniform4f(o.at,e.dx,e.dy,t,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.useProgram(ne?.program??null),a.generateMipmap(a.TEXTURE_2D)},Mt=400,Et=2e3,tt=!1,Dt=!1,ze={back:fe(!0),front:fe(!1)};for(let e of[a.TEXTURE1,a.TEXTURE2,a.TEXTURE3])a.activeTexture(e),a.bindTexture(a.TEXTURE_2D,ze.front);let Tt=a.createTexture();a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,Tt),a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,1,1,3),a.activeTexture(a.TEXTURE0);let qt=120,Ot={reach:48,after:600};a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let Rt={area:15e4,sigma:5,texel:2.5,most:3},A={tex:null,fbo:null,w:0,h:0,broken:!1},Vt=(e,t)=>{if(A.broken)return!1;if(A.tex&&A.w>=e&&A.h>=t)return!0;let o=Math.max(A.w,e),r=Math.max(A.h,t);A.tex&&a.deleteTexture(A.tex),A.tex=a.createTexture(),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,A.tex),Te(!1),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,o,r);let s=!A.fbo;return A.fbo??=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,A.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,A.tex,0),s&&(A.broken=a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE),a.bindFramebuffer(a.FRAMEBUFFER,null),A.w=o,A.h=r,!A.broken},B={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},mt=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],bt=511,it=B.face|B.tab|B.frame,Yt=e=>j?e|(e&it?B.face:B.lit)|(e&B.frame?B.lit:0)|(e&B.bend?B.pass:0):e&it?bt:bt&~it,ke=B.drops|B.blob|B.near,X=new Map,we=new Map,ne=null,ie=e=>{let t=0;for(;e;e&=e-1)t++;return t},he=e=>{let t=X.get(e);if(t)return t;let o=H(a.FRAGMENT_SHADER,Rr.replace(`
`,`
${mt.map((i,n)=>e&1<<n?`#define ${i}
`:"").join("")}`)),r=a.createProgram();if(!o||!r)return;a.attachShader(r,J),a.attachShader(r,o),a.bindAttribLocation(r,U,"a"),a.linkProgram(r);let s={parts:e,started:r,shader:o};return X.set(e,s),s},Pe=e=>!j||!!a.getProgramParameter(e,j.COMPLETION_STATUS_KHR),Ve=e=>e.ready!==void 0||Pe(e.started),Xt=e=>{if(e.ready!==void 0)return e.ready;if(!a.getProgramParameter(e.started,a.LINK_STATUS))return a.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[J,e.shader].map(o=>a.getShaderInfoLog(o)).join(" ")),e.ready=null;we.clear();let t=e.started;return a.useProgram(t),a.uniform1i(a.getUniformLocation(t,"uBack"),0),a.uniform1i(a.getUniformLocation(t,"uFront"),1),a.uniform1i(a.getUniformLocation(t,"uAround"),2),a.uniform1i(a.getUniformLocation(t,"uFrostPic"),3),a.uniform1i(a.getUniformLocation(t,"uKeptPic"),6),ne=e.ready={program:t,at:new Map,held:new Map,frostPassAt:a.getUniformLocation(t,"uFrostPass"),frostPassHeld:0,keptAt:a.getUniformLocation(t,"uKept"),reads:!1,origin:a.getUniformLocation(t,"uAt"),warm:!1}},ve=(e,t)=>{let o,r=1/0;for(let s of X.values()){if((s.parts&e)!==e||(s.parts^e)&B.face||!t(s))continue;let i=16*ie(s.parts&~e&ke)+ie(s.parts&~e);i<r&&([o,r]=[s,i])}return o},Oe=e=>(e.sync&&a.getSyncParameter(e.sync,a.SYNC_STATUS)===a.SIGNALED&&(a.deleteSync(e.sync),e.sync=null,we.clear()),e.ready===null||!!e.ready?.warm&&!e.sync),$t=e=>{let t=we.get(e);if(t)return t;let o=ve(e,s=>!!s.ready&&Oe(s))??ve(e,s=>!!s.ready);for(;!o?.ready&&(o=ve(e,s=>s.ready===void 0&&Pe(s.started))??ve(e,s=>s.ready===void 0)??(X.has(e)?void 0:he(e)),!!o);)Xt(o);let r=o?.ready??(e&it?$t(Yt(e&~it)):null);return r&&(we.set(e,r),j&&ma(e)),r},bn=e=>{ne!==e&&(ne=e,a.useProgram(e.program))},Na=(e,t)=>{let o=e.refraction,r=o&&!e.blob?.material?Math.max(0,o.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t:0,s=r>=Rt.sigma&&4*e.hx*e.hy*t*t>=Rt.area?Math.min(Rt.most,Math.floor(r/Rt.texel)):0;return s>=2?s:0},fa=(e,t,o)=>{let r=e.refraction,s=0;e.face&&(s|=B.face),r?.tab&&(s|=B.tab),e.frame&&(s|=B.frame);let i=e.face?.bezel??0,n=i>0&&(e.face?.share??1)>=1;return!(n&&e.face?.kitLight===void 0)&&!(i>0&&(r?.tab?.lift??0)>0)&&(s|=B.lit),!n&&((r?.radial??0)>0||(r?.bezel?.depth??0)>0)&&(s|=B.bend),o&&(s|=B.pass),((e.droplet?.r??0)>0||e.droplets?.length)&&(s|=B.drops),e.blob&&(s|=B.blob),t&&(s|=B.near),Yt(s)},pn=[bt,bt&~it],Da=new Set,Oa=!1,St=[],at={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3},Kt=0,da=!1,xn=e=>!!ve(e,t=>t.ready!==null&&!(t.parts&~e&ke)),Xa=e=>{let t=Xt(e);if(t){bn(t);for(let o of[a.TEXTURE2,a.TEXTURE1,a.TEXTURE0])a.activeTexture(o),a.bindTexture(a.TEXTURE_2D,ze.front);a.viewport(0,0,1,1),a.drawArrays(a.TRIANGLES,0,3),e.sync=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),t.warm=!0,we.clear()}},jt=0,_a=0,gn=e=>{let{pointerType:t,buttons:o}=e;e.type==="pointermove"&&t==="mouse"&&!o?_a=performance.now():jt=performance.now()},Bo=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],wn=e=>{for(let t of Bo)e?window.addEventListener(t,gn,{passive:!0,capture:!0}):window.removeEventListener(t,gn,{capture:!0})},_t=e=>pn.includes(e.parts),vn=0,yn=()=>{let e=[...X.values()].filter(t=>t.sync||t.ready!==null&&!t.ready?.warm&&(vn<at.tries||!_t(t)));return e.find(t=>t.sync)??e.find(t=>!_t(t)&&Ve(t))??e.find(t=>!_t(t))??e[0]},Mn=()=>j?pn.filter(e=>!X.has(e)):[],Jt=()=>[...Re.keys()].some(e=>e.visible),En=!1,Po=()=>!!document.getAnimations?.().some(e=>e.playState==="running"&&e.playbackRate!==0),Tn,ha=0,Rn=0,Sn=!1,Ft=()=>{if(Ye||Jt())return;if(Kt){if(!da||!St.length)return;clearTimeout(Kt)}Kt=0;let e=yn();if(e!==Tn&&([Tn,ha]=[e,performance.now()]),Sn!==!!e&&wn(Sn=!!e),!e&&!St.length&&!Mn().length)return;let t=()=>{if(Kt=0,Ye)return wn(!1);if(Jt())return;if(document.hidden)return document.addEventListener("visibilitychange",Ft,{once:!0});Y&&!Y.sure&&Pe(Y.program)&&De();let r=Mn();if(St.length){for(let s of St.splice(0))xn(s)||he(s);a.flush()}else if(r.length&&[...X.values()].every(Ve))r.forEach(he),a.flush();else{let s=performance.now(),i=yn();if(i?.sync)Oe(i);else if(i&&Ve(i)){Rn||=s;let n=s-(_t(i)?Math.max(jt,_a):jt)>at.calm;n&&s-ha>at.calm&&!xt&&!Po()?Xa(i):_t(i)?vn+=n?1:0:(n&&s-ha>at.most||!kn()&&s-Rn<at.load&&!xt&&s-jt>at.wait)&&Xa(i)}}Ft()};da=!St.length&&!!e&&_t(e)&&!e.sync&&Ve(e);let o=at.calm+Math.max(jt,_a,ha)-performance.now();Kt=window.setTimeout(()=>{da=!1,typeof requestIdleCallback=="function"?requestIdleCallback(t,{timeout:1e3}):t()},da?o>0?o+at.wait:at.last:at.wait)},ma=e=>{!St.includes(e)&&!xn(e)&&St.push(e),Ft()},Fn=e=>Yt(e.reduce((t,o)=>t|B[o],0)),ba=(e=["face","tab","lit"],t=!1)=>{let o=Fn(e);if(t)return ma(o);Da.add(o),!Oa&&(Oa=!0,queueMicrotask(()=>{Oa=!1;let r=[...Da];if(Da.clear(),!Ye){for(let s of[B.face,0]){let i=r.filter(c=>(c&B.face)===s),n=i.reduce((c,u)=>c|u,0);i.length&&!ve(n,c=>c.ready!==null)&&he(n)}C.fade>0&&ge(),a.flush(),j&&r.forEach(ma),Ft()}}))},za={most:2e4,after:5e3},Re=new Map,Zt=new Map,Ia=!1,Qt=!1,Ln=e=>{e.type==="pointerdown"&&(Ia=!0);let t=e.target;if(t instanceof Node&&[...Re.keys()].some(o=>Se(o)?.contains(t))&&(Qt=!0,I()),Ia&&!Re.size)for(let o of["pointerdown","keydown"])window.removeEventListener(o,Ln,{capture:!0})};for(let e of["pointerdown","keydown"])window.addEventListener(e,Ln,{passive:!0,capture:!0});let kn=()=>Ia||navigator.userActivation?.hasBeenActive!==!1,Uo=e=>{if(!j||kn()||e.parts?.includes("frame"))return!1;let t=performance.getEntriesByType("navigation")[0];return!t?.loadEventEnd||performance.now()-t.loadEventEnd<za.after},pa=e=>ve(e,t=>!!t.ready&&Oe(t))??ve(e,t=>t.ready!==null),Ha=e=>Re.get(e)?.need??Fn(e.parts),Wa=e=>{let t=pa(e);return!!t&&!Oe(t)},Cn=()=>[...Re.keys()].some(e=>e.visible&&Wa(Ha(e))),Go=(e,t)=>{let o=Re.get(e);return!o||!e.visible?!1:(o.since||=t||1,!Qt&&(Wa(Ha(e))||Cn())&&t-o.since<za.most?!0:(Re.delete(e),Zt.set(e,o),Jt()||Ft(),!1))},No=(e,t)=>{let o=Zt.get(e);return!o||(Zt.delete(e),Qt||performance.now()-o.since>=za.most)||(!pa(t)&&he(t)&&a.flush(),!Wa(t)&&!Cn())?!1:(o.need=t,Re.set(e,o),e.dirty=!0,I(),!0)},Do=({at:e,program:t},o)=>(e.has(o)||e.set(o,a.getUniformLocation(t,o)),e.get(o)??null),Ue=[],lt=[],ea=[],d=(e,t,o,r,s)=>{lt.push(e),ea.push(o===void 0?1:r===void 0?2:s===void 0?3:4),Ue.push(t,o??0,r??0,s??0)},Oo=e=>{let{held:t}=e;for(let o=0;o<lt.length;o++){let r=o*4,s=Ue[r],i=Ue[r+1],n=Ue[r+2],c=Ue[r+3],u=t.get(lt[o]);if(u&&u[0]===s&&u[1]===i&&u[2]===n&&u[3]===c)continue;u?[u[0],u[1],u[2],u[3]]=[s,i,n,c]:t.set(lt[o],u=[s,i,n,c]);let p=Do(e,lt[o]);p&&(ea[o]===1?a.uniform1f(p,s):ea[o]===2?a.uniform2f(p,s,i):ea[o]===3?a.uniform3f(p,s,i,n):a.uniform4f(p,s,i,n,c))}},xa=new WeakMap,Ce=new Set,Ie={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},Lt=[],ye={x:0,y:0,row:0},ga=[],wa=0,qa=0,ut=null,va=!1,Va=!1,Ya=e=>{e.canvas.shows={}},ta=()=>{for(let{v:e,x:t,y:o,w:r,h:s,only:i}of Lt){delete e.canvas.settle,Ya(e),e.ctx.clearRect(0,0,r,s);for(let n of i)e.ctx.drawImage(f,t+n.x,f.height-o-s+n.y,n.w,n.h,n.x,n.y,n.w,n.h)}Lt.length=0,ye.x=ye.y=ye.row=0},$a=(e,t)=>{va||=e>f.width||t>f.height,f.width!==e&&(f.width=e),f.height!==t&&(f.height=t)},pt=(e,t=Ie.step)=>Math.ceil(e/t)*t,ya=(e,t)=>$a(Math.max(f.width,pt(e)),Math.max(f.height,pt(t))),Ka=(e,t=1,o=f.width,r=Ie.step)=>{let s=0,i=o;for(let p=0;p<e.length;p+=2)s+=e[p]*e[p+1]*t,i=Math.max(i,e[p]);i=pt(Math.max(i,Math.min(Ie.side,Math.sqrt(s))),r);let n=0,c=0,u=0;for(let p=0;p<e.length*t;p+=2){let g=p%e.length;n+e[g]>i&&(c+=u,n=u=0),n+=e[g],u=Math.max(u,e[g+1])}return{w:i,h:Math.min(c+u,Ie.side,Math.floor(Ie.most/i/r)*r)}},Xo=()=>{let e=[...Ce].filter(r=>r.visible&&xa.get(r)?.clear===!1).map(({canvas:r})=>({w:r.width,h:r.height,b:r.getBoundingClientRect()})),t=[],o=0;for(;e.length;){let r=e.splice(-1),s=0;for(let{w:i,h:n,b:c}of r){s+=i*n;for(let u=e.length;u--;){let p=e[u].b;p.left<c.right&&p.right>c.left&&p.top<c.bottom&&p.bottom>c.top&&r.push(...e.splice(u,1))}}s<=o||(o=s,t=r.flatMap(({w:i,h:n})=>[i+i%2,n+n%2]))}return t},_o=(e,t)=>{let o=e+e%2,r=t+t%2;if(ga.push(o,r),ye.x+o>f.width&&(ye.y+=ye.row,ye.x=ye.row=0),o>f.width||ye.y+r>f.height){if(Lt.length&&(ta(),++wa>1&&!tt)){let{w:i,h:n}=Ka(ga,2);ya(i,n)}ye.x=ye.y=ye.row=0,ya(o,r)}Lt.length||a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR]);let s={x:ye.x,y:ye.y};return ye.x+=o,ye.row=Math.max(ye.row,r),s},zo=e=>{ta(),wa&&e&&(ut=Ka(ga)),va&&!e&&(Va=!0),va=!1,qa=wa?qa+1:0,ut&&qa>=Ie.patience&&(ya(ut.w,ut.h),ut=null),wa=ga.length=0},ja=0,Io=()=>{if(ja=0,Ye||xt)return;let e=2,t=2,o=new Set;for(let{canvas:r}of Ce)e=Math.max(e,r.width),t=Math.max(t,r.height),o.add(`${r.width}x${r.height}`);if(Va&&Ce.size){let r=Ka(Xo(),1,e,Ie.fit),s=pt(Math.max(t,r.h),Ie.fit);(!(r.w<=f.width&&s<=f.height)||r.w*s<f.width*f.height*(1-Ie.spare))&&$a(r.w,s)}else ut&&ya(ut.w,ut.h);ut=null,Va=va=!1,(!Ce.size||f.width*f.height>Ie.most&&pt(e)*pt(t)<=Ie.most)&&$a(pt(e),pt(t));for(let[r,s]of q)if(!o.has(s.of)){for(let i of[s.back,s.front])i&&(i.canvas.width=i.canvas.height=0);q.delete(r)}for(let[r,s]of se)xa.get(r)?.clear&&(a.deleteTexture(s.back.tex),a.deleteTexture(s.front.tex),se.delete(r));for(let r of kt.keys())nn(r);for(let r of D.values())if(!r.since)for(let s of[r.was,r.next])a.deleteTexture(s.tex),s.tex=null,s.w=s.h=0;if(!Ce.size){for(let r of[L.clear,L.face,E])r.canvas.width=r.canvas.height=1;v.width=v.height=1,A.tex&&a.deleteTexture(A.tex),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ze.front),A.tex=null,A.w=A.h=0}},An=()=>{ja||(ja=window.setTimeout(Io,Ie.rest))},Bn=window.matchMedia("(prefers-reduced-motion: reduce)"),Ye=!1,Ja=document.createElement("canvas");Ja.width=Ja.height=1;let aa=Ja.getContext("2d",{willReadFrequently:!0}),Ho=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Ma=new Map,Wo=e=>{if(!aa)return[1,1,1,1];let t=Ho.test(e)&&!/currentcolor/i.test(e),o=t?Ma.get(e):void 0;if(o)return[o[0],o[1],o[2],o[3]];let r=document.createElement("span");r.style.color=e,document.body.appendChild(r);let s=getComputedStyle(r).color;r.remove(),aa.clearRect(0,0,1,1),aa.fillStyle=s,aa.fillRect(0,0,1,1);let[i,n,c,u]=aa.getImageData(0,0,1,1).data;return t&&(Ma.size>400&&Ma.clear(),Ma.set(e,[i/255,n/255,c/255,u/255])),[i/255,n/255,c/255,u/255]},z={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},K={x:0,y:0,over:null,id:-1},He=new Map,Za=!1,Se=e=>e.canvas.parentElement,Pn=e=>!!e.blob&&Math.abs(K.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(K.y-(e.sy+e.blob.y))<=e.blob.hy,Un=(e,t)=>{if((Math.abs(K.x-t.sx)>t.hx||Math.abs(K.y-t.sy)>t.hy)&&!Pn(t))return!1;if(t.free)return!0;let o=Se(e);return!!o&&K.over instanceof Node&&o.contains(K.over)&&!o.matches(':disabled, [data-disabled], [aria-disabled="true"]')},qo=e=>{let t=Se(e);for(let[o,r]of He){let s=Se(o);if(o!==e&&!r.free&&o.visible&&t&&s&&s!==t&&t.contains(s)&&Un(o,r))return!1}return!0},Vo=e=>{let t=He.get(e);return!t||e.follows||t.free||t.lent||t.press||t.key||z.mix>0||D.get(e)?.due?!1:!(K.over instanceof Node&&Se(e)?.contains(K.over))},Yo=(e,t,o)=>{let r=He.get(e);if(!r)return!1;let s=r.press||r.key,i=Fe.on&&s?Fe.press:0;if(o){let n=r.glow.x!==i;return r.glow.x=i,r.glow.v=0,n}return ua(r.glow,i,s?{omega:2*Math.PI/Math.max(Fe.rise,.01),zeta:S(1-Fe.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Fe.fade,.01),zeta:1},t)},Gn=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ct=new Map,Ea=(e,t=!1)=>{if(t)return{...Ea(e),...vr};if(e<=0)return ca;if(e>=1)return mn;let o={...ca};for(let r of Object.keys(o))o[r]=ko(ca[r],mn[r],e);return o},na=(e,t,o,r,s,i=!1,n=!1)=>{let c=Se(e);if(!c)return null;let u=ct.get(e);u||ct.set(e,u={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let p=c.getBoundingClientRect();u.glow.x<.08&&(u.spread.x=u.spread.v=0),u.x=t===void 0?0:S(t-(p.left+p.width/2),-p.width/2,p.width/2),u.y=o===void 0?0:S(o-(p.top+p.height/2),-p.height/2,p.height/2),u.choice=!!r,u.halo=i,u.brief=n,u.height=(r??s??c).offsetHeight,u.small=r?0:1-Ua(2,2.4,(s??c).offsetWidth/Math.max(u.height,1));let g=Ea(u.small,u.brief),y=e.button===!0?1:e.flash??1;return u.level=Math.min(Math.max(u.glow.x,0)+(r?g.select:y),g.stack*y),u.hold=g.hold,I(),u},$o=(e,t,o)=>{let r=ct.get(e);if(!r)return!1;if(o){let p=r.glow.x!==0;return r.glow.x=r.glow.v=r.spread.x=r.spread.v=r.hold=0,p}let s=r.by!==-1||r.key||r.hold>0,i=r.hold>0;r.hold=Math.max(0,r.hold-t);let n=Ea(r.small,r.brief),c=ua(r.glow,s?r.level:0,{omega:s?n.riseSpeed:n.fadeSpeed,zeta:1},t),u=ua(r.spread,s||r.glow.x>.004?1:0,{omega:n.spreadSpeed,zeta:1},t);return i||c||u&&r.glow.x>.004},Nn=e=>{let t=ct.get(e);if(!t||t.glow.x<=.004)return;let o=Ea(t.small,t.brief),r=Math.max(.5,e.grow??1),s=S(t.spread.x),i=t.choice?o.selectReach+o.selectSpread*s:o.reach+o.spread*s;return{x:t.x/r,y:t.y/r,r:t.height*i,amount:Math.max(0,t.glow.x)*o.amount,blob:1,halo:t.halo?{around:"body",amount:o.halo}:void 0}},nt=new Map,Dn=e=>{let t=nt.get(e);return t||nt.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),t},On=(e,t)=>{let o=e.getBoundingClientRect();return{x:o.left+o.width/2-t.x.x,y:o.top+o.height/2-t.y.x}},Xn=(e,t)=>{t.by=null,e.held=!1},Ko=(e,t,o)=>{let r=nt.get(e);if(!r&&e.grow===void 0)return!1;let s=Se(e);if(!s)return!1;let i=r??Dn(e);i.by&&(e.pull!==!0||!ee.on)&&Xn(e,i);let n=1,c=1,u=!1;if(o)i.x.x=i.x.v=i.y.x=i.y.v=i.driftX=i.driftY=0;else if(i.by||i.x.x!==0||i.y.x!==0||i.x.v!==0||i.y.v!==0||i.driftX!==0||i.driftY!==0){let T=Math.max(s.offsetWidth,1),le=Math.max(s.offsetHeight,1),_=Math.max(T,le),Q=_<=ee.smallUntil,$e=0,Ae=0,P=i.by;if(P){let k=On(s,i),ot=Q?P.nowX-P.x-(k.x-P.cx):P.nowX-S(P.nowX,k.x-T/2,k.x+T/2),It=Q?P.nowY-P.y-(k.y-P.cy):P.nowY-S(P.nowY,k.y-le/2,k.y+le/2),gt=Q?ee.smallReach+ee.smallReachPerPx*_:Math.min(ee.reachMax,ee.reach+ee.reachPerPx*_);$e=Lo(ot,gt,ee.resistance),Ae=Lo(It,gt,ee.resistance),t>0&&(i.driftX+=((k.x-P.lastX)/t-i.driftX)*Math.min(1,t*ee.driftIn),i.driftY+=((k.y-P.lastY)/t-i.driftY)*Math.min(1,t*ee.driftIn)),P.lastX=k.x,P.lastY=k.y}else i.driftX=Math.abs(i.driftX)<1?0:i.driftX*Math.exp(-t*ee.driftOut),i.driftY=Math.abs(i.driftY)<1?0:i.driftY*Math.exp(-t*ee.driftOut);let Me=P?{omega:2*Math.PI/(ee.follow+ee.followPerPx*P.size),zeta:1}:{omega:2*Math.PI/ee.release,zeta:1-ee.releaseBounce},ce=ua(i.x,$e,Me,t),Ke=ua(i.y,Ae,Me,t),_e=Q?ee.smallStretchMax:ee.stretchMax,ft=(k,ot,It)=>Math.min(_e,ee.stretch*Math.abs(k.x)/ot+ee.stretchPerSpeed*Math.abs(k.v)+ee.stretchPerDrift*Math.abs(It)),Ct=ft(i.x,T,i.driftX),Be=ft(i.y,le,i.driftY);n=(1+Ct)/Math.sqrt(1+Be),c=(1+Be)/Math.sqrt(1+Ct),u=!!P||ce||Ke||i.driftX!==0||i.driftY!==0}let p=Math.abs(i.x.x)>.01||Math.abs(i.y.x)>.01,g=`${i.x.x.toFixed(3)}px`,y=`${i.y.x.toFixed(3)}px`,m=p?i.own?`calc(${i.own[0]} + ${g}) calc(${i.own[1]??"0px"} + ${y})`:`${g} ${y}`:"",x=e.grow??1,h=Math.abs(n-1)<1e-4&&Math.abs(c-1)<1e-4,w=h?x===1?"":x.toFixed(4):`${(x*n).toFixed(5)} ${(x*c).toFixed(5)}`;(m!==i.moved||w!==i.scaled)&&(u=!0),m!==i.moved&&(s.style.translate=i.moved=m),w!==i.scaled&&(s.style.scale=i.scaled=w);let R=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return R.x=p?i.x.x:0,R.y=p?i.y.x:0,R.sx=h?1:n,R.sy=h?1:c,u},Qa=e=>{let t=z.x-e.screenX,o=z.y-e.screenY,r=Math.hypot(t,o),s=e.cursorLight||e.face?.follow?z.mix:0;return{aim:s>0&&r>.5?Math.round(Math.atan2(o,t)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:s}},_n=(e,t)=>{let o=Fe.on&&t.pointerLight!==!1?S(e.glow.x):0;if(o<=0)return null;let r=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],s=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy),i=S(Fe.size*2*s,Fe.sizeMin,Math.max(Fe.sizeMin,Fe.sizeMax));return[e.x,e.y,i,o*S(ko(Fe.strengthDark,Fe.strength,Ua(.25,.6,r)))]},Ta=4,Ra=Array.from({length:Ta},(e,t)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(o=>`${o}[${t}]`)),jo=Array.from({length:Ta},(e,t)=>`uNearPair[${t}]`),zt=Ra[0].length*4+2,en=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*S((1-(e.face?.kitLight??e.refraction.frost))/.4):0,Jo=e=>{let t=e.reflection?S(e.reflection.height*C.reach,C.reachMin,Math.max(C.reachMin,C.reachMax)):0;return{deep:Math.max(.01,C.depth)*Math.max(1,Math.min(e.hx,e.hy,t||1/0)),reach:en(e)>0&&e.reflection?t:0,soft:Math.max(0,C.soft)*t}},zn=28,In=new Set,We=new Map,tn=new Set,Sa=!1,Zo=(e,t)=>{let o=Se(e);if(!o||!t||t.width<2||t.height<2)return null;let r=t.scale&&t.scale>0?t.scale:1,s=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),i=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:o,g:r,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*r,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*r,hy:Math.max(t.hy,.5*t.unit)*r,r:s*r,fr:Math.min(Math.max(s,i),Math.max(0,Math.min(t.hx,t.hy)-.5))*r,rest:Mr*t.unit*r,du:t.unit*r}},Hn=e=>e.dialog===void 0?e.dialog=e.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):e.dialog,Wn=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,Qo=(e,t,o,r,s)=>{let i=1/e.du,n=t.m,c=n.refraction,u=n.border?Math.max(0,n.borderWidth??1):0,p=n.border??n.color;s.push((t.x-e.sx)*i,(t.y-e.sy)*i,t.hx*i,t.hy*i),s.push(t.r*i,t.fr*i,Math.max(o*i,.001),Math.max(n.bevel,2)*t.du*i),s.push(n.color[0],n.color[1],n.color[2],c?S(c.frost):0),s.push(p[0],p[1],p[2],u>0?S(n.borderAlpha??1):0),s.push((c?.refract??0)*t.du*i,c?1:0,u*t.g*i,Qa(n).aim),s.push(n.shadow*n.strength,n.shadowSoftness*t.du*i,n.shadowOffset*t.du*i,t.du*i);let g=Jo(n),y=en(e.m);s.push(g.deep*t.g*i,g.reach*t.g*i,g.soft*t.g*i,y>0?en(n)/y:0);let m=n.glow??Nn(t.v);m?s.push((t.sx+m.x*t.g-e.sx)*i,(t.sy+m.y*t.g-e.sy)*i,m.r*t.g*i,Math.max(0,m.amount)):s.push(0,0,1,0);let x=He.get(t.v),h=x?_n(x,n):null;h?s.push((t.sx+h[0]*t.g-e.sx)*i,(t.sy+h[1]*t.g-e.sy)*i,h[2]*t.g*i,h[3]):s.push(0,0,1,0);let[w,R]=[Wn(e.host),Wn(t.host)];s.push((w!==R?R>w:e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,r)},er=e=>{let t=[],o=new Set;for(let n of Ce){if(n.button!==!0||!n.visible)continue;o.add(n);let c=e.get(n);c===void 0&&e.set(n,c=n.lens(!1));let u=Zo(n,c);u&&t.push(u)}tn=o;let r=new Set,s=new Set,i=new Set;for(let n of t){let c=[];for(let x of t){if(x===n)continue;let h=yr(Math.min(n.rest,x.rest));if(h<=0)continue;let w=Math.max(Math.abs(x.x-n.x)-n.hx-x.hx,Math.abs(x.y-n.y)-n.hy-x.hy);if(w>=Math.max(h,zn)||Hn(n)!==Hn(x)||n.host.contains(x.host)||x.host.contains(n.host))continue;if(w<zn){let T=fa(n.m,!0,!1);In.has(T)||(In.add(T),ma(T))}let R=h*(1-Ua(.5,1,w/h));R>.05&&c.push({b:x,gap:w,k:R,join:(1-Ua(h/4,h/2,w))*S(st.light)})}c.sort((x,h)=>x.gap-h.gap);let u=c.length?Re.get(n.v):void 0;u&&(u.need=fa(n.m,!0,Na(n.m,Math.min(window.devicePixelRatio||1,2))>0),!pa(u.need)&&he(u.need)&&a.flush());let p=[],g=[];for(let{b:x,k:h,join:w}of c.slice(0,Ta))Qo(n,x,h,w,p),g.push(x.host);let y=We.get(n.v);((y?.length??0)!==p.length||p.some((x,h)=>x!==y[h]))&&r.add(n.v),p.length?(We.set(n.v,p),i.add(n.v)):We.delete(n.v);let m=n.v.near??[];(m.length!==g.length||g.some(x=>!m.includes(x)))&&(n.v.near=g.length?g:void 0,s.add(n.v))}for(let n of[...We.keys()])i.has(n)||(We.delete(n),r.add(n));return{changed:r,regrouped:s}},an={grain:32,most:.85},tr=(e,t,o,r,s,i)=>{let n=t.refraction;if(!n?.part||i||n.tab||(n.blur??0)>0||(n.radial??0)>0||n.bezel&&n.bezel.depth>0||n.magnify<=-1||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length||e.button===!0&&st.on&&We.get(e)?.length)return null;let c=t.unit,u=n.magnify>=0?1:1/(1+n.magnify),p=Math.max(t.hx,c/2)+2,g=Math.max(t.hy,c/2)+2,y=Math.abs(n.refract)*(1+.35*Math.abs(n.dispersion))*c,m=Math.log2(Math.max(c*o/2.27,.001)),x=Math.max(n.blurCenter,n.blurEdge)+m;if(t.face){let Q=Math.max(0,t.face.frost??0);y=Math.max(y,Math.max(16,Math.min(p,g)/2)+2.5*Q),x=Math.max(x,Math.log2(Math.max(Q*.8*o,1))-.5,Math.max(m,0)+1.4)}let h=2**(Math.ceil(Math.max(x,0))+2)+4,w=(Q,$e,Ae)=>{let P=Math.max(0,Math.floor(S(Q*o,0,Ae)-h)),Me=Math.min(Ae,Math.ceil(S($e*o,0,Ae)+h)),ce=Math.min(Ae,Math.ceil((Me-P)/an.grain)*an.grain);return[Math.max(0,Math.min(P,Ae-ce)),ce]},[R,T]=w(t.cx+Math.min(0,u*(t.bodyX-p))-y,t.cx+Math.max(0,u*(t.bodyX+p))+y,r),[le,_]=w(t.cy-u*g-y,t.cy+u*g+y,s);return T*_<an.most*r*s?{x:R,y:le,w:T,h:_}:null},ar=(e,t)=>!e||!!t&&e.x<=t.x&&e.y<=t.y&&e.x+e.w>=t.x+t.w&&e.y+e.h>=t.y+t.h,oa={pad:3,most:.85},nr=(e,t,o,r,s,i)=>{if(s||i||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let n=e.unit,c=Math.max(e.hx/n,.5),u=Math.max(e.hy/n,.5),p=c,g=u,y=u;if(e.face){let _=(2.6*e.face.shadow.sigma+e.face.shadow.y+3)/n;p=c+_,g=u+_,y=u+_}if((!e.face||(e.face.share??1)<1)&&e.shadow*e.strength>0){let _=e.shadowSoftness,Q=e.shadowOffset;if(!(_>0)||!Number.isFinite(Q))return null;p=Math.max(p,c+1.5*_),g=Math.max(g,u+Math.max(0,_-Q,1.5*_-1.6*Q)),y=Math.max(y,u+Math.max(0,_+Q,1.5*_+1.6*Q))}let m=n*t,x=(e.cx+e.bodyX)/n,h=e.cy/n,w=Math.max(0,Math.floor((x-p)*m)-oa.pad),R=Math.min(o,Math.ceil((x+p)*m)+oa.pad),T=Math.max(0,Math.floor((h-g)*m)-oa.pad),le=Math.min(r,Math.ceil((h+y)*m)+oa.pad);return R>w&&le>T&&(R-w)*(le-T)<oa.most*o*r?{x:w,y:T,w:R-w,h:le-T}:null},or=(e,t,o)=>{let r=(s,i,n)=>S(Math.round(s*o),i,i+n);return e.map(s=>{let i=r(s.x,t.x,t.w),n=r(s.y,t.y,t.h);return{x:i,y:n,w:r(s.x+s.w,t.x,t.w)-i,h:r(s.y+s.h,t.y,t.h)-n}}).filter(s=>s.w>0&&s.h>0)},qn={after:3,most:25e5},kt=new Map,Vn=a.createFramebuffer(),rr=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...Ra.flatMap(e=>e.filter(t=>/Glow|Light/.test(t)))]),sr=new Set([...Ra.flatMap(e=>e.filter(t=>/Look/.test(t)))]),ir=e=>{if(e.length!==Ue.length)return!1;for(let t=0;t<lt.length;t++){let o=t*4;if(!(e[o]===Ue[o]&&e[o+1]===Ue[o+1]&&e[o+2]===Ue[o+2]&&(e[o+3]===Ue[o+3]||sr.has(lt[t])))&&!rr.has(lt[t]))return!1}return!0},nn=e=>{let t=kt.get(e);t&&(a.bindFramebuffer(a.FRAMEBUFFER,Vn),a.framebufferTextureLayer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,null,0,0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,Tt),a.deleteTexture(t.tex),kt.delete(e))},lr=(e,t,o,r,s,i)=>{let n=i>0||!!t.blob||(t.droplet?.r??0)>0||!!t.droplets?.length,c=Math.max(t.hx,t.unit/2),u=Math.max(t.hy,t.unit/2),p=R=>Math.max(0,2*Math.floor(R/2)-2),g=n?0:p((t.cx+t.bodyX-c)*o),y=n?0:p(s-(t.cy+u)*o),m=(n?r:Math.min(r,Math.ceil((t.cx+t.bodyX+c)*o)+2))-g,x=(n?s:Math.min(s,Math.ceil(s-(t.cy-u)*o)+2))-y;if(!(m>0&&x>0))return;let h=kt.get(e);if(h&&(h.w!==m||h.h!==x))nn(e);else if(h)return h.x=g,h.y=y,h;let w=m*x;for(let R of kt.values())w+=R.w*R.h;if(!(w>qn.most))return h={tex:a.createTexture(),x:g,y,w:m,h:x,colours:0},a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,h.tex),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,m,x,3),kt.set(e,h),h},ur=(e,t,o,r,s=!1,i=!1)=>{if(Ye)return;e.canvas.settle&&ta();let n=r!==void 0?r:e.lens(t),c=xa.get(e);if(c||xa.set(e,c={sent:[],box:"",still:0}),!n||n.width<2||n.height<2){c.clear||(Ya(e),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height)),c.clear=!0,c.sent.length=0;return}if(!e.parts&&!Qt&&Jt())return Qt=e.dirty=!0,I();let u=Math.min(window.devicePixelRatio||1,2);if(Zt.has(e)&&No(e,fa(n,e.button===!0&&!!We.get(e)?.length,Na(n,u)>0)))return;let p=`${n.left}|${n.top}|${n.width}|${n.height}`;if(p!==c.box){c.box=p;let l=e.canvas.style;l.left=`${n.left}px`,l.top=`${n.top}px`,l.width=`${n.width}px`,l.height=`${n.height}px`}let g=Math.max(2,Math.round(n.width*u)),y=Math.max(2,Math.round(n.height*u));(e.canvas.width!==g||e.canvas.height!==y)&&(Ya(e),e.canvas.width=g,e.canvas.height=y,c.sent.length=0);let m=n.unit,x=n.refraction,h=!0,w,R,T=!1,le=!!x&&x.front!==!1&&x.paint.length>1,_=de(n,u),Q=x?.part?tr(e,n,u,g,y,_):null;if(x){w=se.get(e),w||se.set(e,w={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});let l=performance.now(),re=w.w===g&&w.h===y&&w.skip===_,be=ar(w.held,Q);z.active&&Math.abs(z.x-n.screenX)<=n.width/2+Ot.reach&&Math.abs(z.y-n.screenY)<=n.height/2+Ot.reach&&(w.near=l);let Ne=i&&l-w.near>Ot.after;if(h=!o&&re&&be&&(s||Ne||l-w.at<qt),!h){let Je=_?Math.max(2,Math.ceil(g/2**_)):g,Ze=_?Math.max(2,Math.ceil(y/2**_)):y,ue=Gt(Je,Ze,le?g:0,le?y:0,`${g}x${y}`);ue.back.ctx.setTransform(1,0,0,1,0,0),ue.back.ctx.clearRect(0,0,Je,Ze),_?ue.back.ctx.setTransform(Je/n.width,0,0,Ze/n.height,0,0):ue.back.ctx.setTransform(u,0,0,u,0,0),le&&ue.front&&(ue.front.ctx.setTransform(1,0,0,1,0,0),ue.front.ctx.clearRect(0,0,g,y),ue.front.ctx.setTransform(u,0,0,u,0,0));let ia=re&&be&&(!le||!!w.front.tex&&w.front.w===g&&w.front.h===y),Ut=x.paint(ue.back.ctx,(ue.front??qe).ctx,ia);h=(Ut===!1||Ut==="same")&&re&&be,Ut==="same"&&(w.at=l),h||(R=ue,T=le&&!(ia&&Ut==="back"),w.w=g,w.h=y,w.skip=_,w.at=l)}}Ue.length=lt.length=ea.length=0;let $e=x?S((1-(n.face?.kitLight??x.frost))/.4):0,Ae=n.strength*Math.max(0,n.tune?.mirror??1)*$e,P=!!n.face&&n.face.kitLight===void 0,Me=P||Ae>.001?n.reflection:void 0;if(t&&n.reflection&&!Me){let l=D.get(e);l&&(l.due=!0)}let ce,Ke=!1,_e,ft=-1;if(Me){let l=D.get(e);l||(C.fade>0&&ge(),D.set(e,l={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),_e=l;let re=l,be=S(Me.height*C.reach,P?84:C.reachMin,Math.max(C.reachMin,C.reachMax,P?84:0)),Ne=Math.max(2,Math.ceil((n.width+2*be)*$)),Je=Math.max(2,Math.ceil((n.height+2*be)*$)),Ze=performance.now();if((t||Me.live&&o||l.w!==Ne||l.h!==Je||l.reach!==be)&&(l.due=!0),!(l.due&&l.w&&e.around==="moving"&&!Me.live)){if(l.due&&l.w&&tt&&!Me.live&&Ze-l.at<Et)l.busy=!0;else if(l.due&&l.w&&Ze-l.at<Mt)l.timer||(l.timer=window.setTimeout(()=>{re.timer=0,D.get(e)===re&&(e.repaint=!0,I())},Mt-(Ze-l.at)));else if(l.due){l.due=!1,(E.canvas.width!==Ne||E.canvas.height!==Je)&&(E.canvas.width=Ne,E.canvas.height=Je);let ue=E.ctx;ue.setTransform(1,0,0,1,0,0),ue.clearRect(0,0,Ne,Je),ue.setTransform($,0,0,$,be*$,be*$),Me.paint(ue,be),ce=l,l.since&&Ze-l.since>=l.over&&Le(l);let ia=Math.max(0,Me.live?Math.min(C.fade,Mt):C.fade),Ut=l.pic.tex!==null&&l.w===Ne&&l.h===Je&&l.reach===be,cn=ia>0?V(E.canvas):null;Ut&&cn&&l.glance&&Z(cn,l.glance)&&ge()?(Ke=!0,l.since=Ze,l.over=ia,l.even=!!Me.live,l.dx=(n.left-l.left)*$/Ne,l.dy=-(n.top-l.top)*$/Je):Ut||(l.since=0),l.glance=cn,l.w=Ne,l.h=Je,l.at=Ze,l.left=n.left,l.top=n.top,l.reach=be,N.push(l),h=!1}}if(l.since){h=!1;let ue=(Ze-l.since)/l.over;ft=ue>=1?1:l.even?ue:.5-.5*Math.cos(Math.PI*ue),ue<1&&b.add(e)}d("uAroundBox",(l.left-n.left-l.reach)/m,(l.top-n.top-l.reach)/m,l.w/$/m,l.h/$/m),d("uAroundScale",$*m),d("uReach",be/m)}else d("uAroundBox",0,0,1,1),d("uAroundScale",1),d("uReach",0);d("uTextured",x?1:0),d("uRefract",x?.refract??0),d("uMag",x?.magnify??0),d("uDisp",x?.dispersion??0),d("uBlurCenter",x?.blurCenter??0),d("uBlurEdge",x?.blurEdge??0),d("uBlurShift",Math.log2(Math.max(m*u/2.27,.001))),d("uFrost",x?.frost??0),d("uBackSkip",_),d("uFrostBlur",Math.max(0,x?.blur??0)/m),d("uFrostMix",S(x?.blurMix??1));let Ct=Math.max(0,x?.radial??0);d("uRadial",Ct&&Ct*window.innerWidth/m,Ct&&Ct*window.innerHeight/m);let Be=x?.bezel&&x.bezel.depth>0?x.bezel:void 0;d("uBezel",Be?Be.depth/m:0,Be?Be.bend/m:0,Be?S(Be.zoom??1,.25,8):1,Be?Math.max(0,Be.split??0):0),d("uBezelShine",Be?S(Be.shine??0):0);let k=n.face;if(k||x?.tab||n.frame){let l=n.frame;d("uFrame",l?.shine??0,l?.sheen??0,l?.hairline??0,l?.hairlineCap??0),d("uFrameOn",S(l?.body??0),l?1:0),d("uTab",x?.tab?.lift??0,x?.tab?.size??0,x?.tab?.zoom??1,x?.tab?.dark?1:0),d("uFace",k?.lift??0,k?.gain??0,k?.curve??0,k?.saturation??0),d("uFaceBend",k?.bezel??0,k?.pull??0,S(k?.dim??0),k?.gamma??1),d("uFaceLight",k?.shine??0,k?.sheen??0,k?.hairline??0,k?.hairlineCap??0),d("uFaceMore",S(k?.share??1),Math.max(0,k?.frost??x?.blur??0)/m,Math.max(1,k?.spread??3)/m);let re=k?.tint;d("uFaceTint",re?.color[0]??0,re?.color[1]??0,re?.color[2]??0,S(re?.alpha??0)),d("uFaceMade",k?.split??0,k?.squircle?1:S(l?.body??0)),d("uFaceAim",k?.kitLight!==void 0?-1:(k?.follow??0)*Qa(n).mix),d("uFaceCast",k?.shadow.y??0,k?.shadow.sigma??1,k?.shadow.alpha??0,x?.tab?.px??1)}d("uCssPx",1/m),d("uSize",g,y),d("uRoom",Math.max(0,n.room?.x??0)*u,Math.max(0,n.room?.top??0)*u),d("uUnit",m*u),d("uDevicePx",1/(m*u)),d("uCenter",n.cx/m,n.cy/m),d("uHalf",Math.max(n.hx/m,.5),Math.max(n.hy/m,.5));let ot=Math.max(0,Math.min(n.radius,n.hx-.5,n.hy-.5)/m);d("uRadius",ot);let It=x?Be?Be.depth/m:n.band??0:0;d("uBand",It);let gt=l=>Math.min(Math.max(l,It),Math.max(0,(Math.min(n.hx,n.hy)-.5)/m));d("uFieldRadius",gt(ot));let[uo,co,fo,ho]=n.corners?n.corners.map(l=>Math.max(0,Math.min(l,n.hx-.5,n.hy-.5)/m)):[ot,ot,ot,ot];d("uCorners",uo,co,fo,ho),d("uFieldCorners",gt(uo),gt(co),gt(fo),gt(ho)),d("uBodyX",n.bodyX/m),d("uDrop",(n.droplet?.x??0)/m,(n.droplet?.r??0)/m,(n.droplet?.k??0)/m);let Ht=n.droplets,mo=Ht?Math.min(Co.length,Ht.length):0;d("uDropCount",mo);for(let l=0;l<mo;l++)d(Co[l],Ht[l].x/m,Ht[l].y/m,Ht[l].r/m,Ht[l].k/m);let Ee=n.blob;d("uBlob",(Ee?.x??0)/m,(Ee?.y??0)/m,(Ee?.hx??0)/m,(Ee?.hy??0)/m),d("uBlobShape",(Ee?.r??0)/m,(Ee?.k??0)/m),d("uBlobNeck",(Ee?.neck?.x??0)/m,(Ee?.neck?.w??0)/m),d("uBlobFade",Ee?.fade?.amount??0,Ee?.fade?.reach??.5);let rt=Ee?.material;d("uBlobMat",S(rt?.frost??0),Math.max(0,rt?.blur??0)/m,Math.max(.05,rt?.bendCurve??1.6),.35*Math.max(.05,rt?.bendDepth??1)),d("uBlobLine",Math.max(0,rt?.borderWidth??0)/m,S(rt?.borderAlpha??0),rt?1:0,S(rt?.borderShade??1));let sn=rt?.color??n.color;d("uBlobLook",sn[0],sn[1],sn[2],Math.max(0,rt?.saturation??n.tune?.saturation??1)),d("uBevel",Math.max(n.bevel,2));let je=n.tune??{};d("uRim",.55*n.strength*(je.rim??1)),d("uCaustic",.08*n.strength*(je.caustic??1)),d("uInner",.1*n.strength*(je.inner??1)),d("uTopRefl",.3*n.strength*(je.reflection??1)),d("uTopBase",.02*n.strength*(je.reflection??1)),d("uRimWidth",Math.max(.05,je.rimWidth??1)),d("uFresnel",.02*(je.fresnel??1));let bo=n.reflection?S(n.reflection.height*C.reach,C.reachMin,Math.max(C.reachMin,C.reachMax)):0,fr=Math.max(.01,C.depth)*Math.max(1,Math.min(n.hx,n.hy,bo||1/0))/m;d("uMirror",S(C.line)*Ae,C.band*Ae,fr,S(C.dim)),d("uSoft",Math.max(0,C.soft)*bo/m);let ln=Math.max(C.near+C.mid+C.far,.001);d("uSeen",C.near/ln,C.mid/ln,C.far/ln,Math.max(0,C.gain)),d("uBounce",Math.max(0,C.bounce),S(C.tint)*$e),d("uFall",Math.max(.05,C.fall)),d("uUnder",Math.max(0,C.under),Math.max(C.under+.001,C.underFull)),d("uBendCurve",Math.max(.05,je.bendCurve??1.6)),d("uEdgeBand",.35*Math.max(.05,je.bendDepth??1)),d("uSaturation",Math.max(0,je.saturation??1)),d("uFrostEdge",Math.max(.05,je.frostEdge??1)),d("uShadow",n.shadow*n.strength),d("uShadowSoft",n.shadowSoftness),d("uShadowOffset",n.shadowOffset),d("uShadowFlush",n.shadowFlush?1:0),d("uSurface",...n.surface),d("uColor",...n.color),d("uEdgeClear",n.edgeClear),d("uBorder",...n.border??n.color);let un=n.outline&&n.outline.alpha>0?Math.max(0,n.outline.width):0;d("uBorderWidth",n.border?(Math.max(0,n.borderWidth??1)+un)/m:0),d("uOutline",...n.outline?.color??n.color,un?S(n.outline.alpha):0),d("uOutlineWidth",un/m),d("uBorderAlpha",S(n.borderAlpha??1));let{aim:po,mix:dr}=Qa(n);d("uLightDir",Math.cos(po),Math.sin(po)),d("uLightMix",dr);let dt=n.glow??Nn(e);d("uGlow",(dt?.x??0)/m,(dt?.y??0)/m,(dt?.r??0)/m,Math.max(0,dt?.amount??0)),d("uGlowHalo",dt?.halo?dt.halo.around==="blob"&&Ee?2:1:0,S(dt?.halo?.amount??0)),d("uGlowBlob",S(dt?.blob??1));let W=He.get(e),wt=n.lightOf&&n.lightOf!==e?He.get(n.lightOf):void 0;if(W&&(W.lent=!!wt),wt)W={...wt,x:wt.x+wt.sx-wt.bodyX-n.screenX,y:wt.y+wt.sy-n.screenY};else if(Fe.on&&n.pointerLight!==!1){if(!W){let re=Se(e);W={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!re&&getComputedStyle(re).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},He.set(e,W)}W.sx=n.screenX+n.bodyX,W.sy=n.screenY,W.hx=n.hx,W.hy=n.hy,W.bodyX=n.bodyX,W.blob=Ee?{x:Ee.x,y:Ee.y,hx:Ee.hx,hy:Ee.hy}:null;let l=W.press||K.id!==-1&&Un(e,W)&&qo(e);l!==W.press&&(Za=!0,l&&(W.x=K.x-n.screenX,W.y=K.y-n.screenY,W.onBlob=Pn(W)&&(Math.abs(K.x-W.sx)>W.hx||Math.abs(K.y-W.sy)>W.hy))),W.press=l}let sa=W?_n(W,n):null;sa?d("uLight",sa[0]/m,sa[1]/m,sa[2]/m,sa[3]):d("uLight",0,0,1,0);let vt=e.button===!0&&st.on?We.get(e):void 0,At=vt?Math.min(Ta,vt.length/zt):0;d("uNearCount",At),At&&d("uNearFade",Math.max(.01,st.lightFade));for(let l=0;l<At;l++){let re=Ra[l];for(let be=0;be<re.length;be++){let Ne=l*zt+be*4;d(re[be],vt[Ne],vt[Ne+1],vt[Ne+2],vt[Ne+3])}d(jo[l],vt[l*zt+zt-2],vt[l*zt+zt-1])}for(let l of n.shows??[])d("uShows",l.x,l.y,l.w,l.h);if(h&&c.sent.length===Ue.length&&Ue.every((l,re)=>l===c.sent[re]))return;c.still=!R&&n.face&&n.face.bezel>0&&(n.face.share??1)>=1&&!((x?.tab?.lift??0)>0)&&ir(c.sent)?c.still+1:0,c.sent=Ue.slice(),c.clear=!1;let Bt=_o(g,y);a.activeTexture(a.TEXTURE0);let Aa=!!x&&!xe(n,u,At);w&&R?w.held=me(w.back,R.back.canvas,!0,Q,Aa,n.face?L.face:L.clear):a.bindTexture(a.TEXTURE_2D,w?.back.tex??ze.back),w?.back.tex&&(Aa&&!R&&!w.levels&&(a.generateMipmap(a.TEXTURE_2D),c.still=0),(Aa||R)&&(w.levels=Aa)),a.activeTexture(a.TEXTURE1),w&&R?.front&&T?me(w.front,R.front.canvas,!1):a.bindTexture(a.TEXTURE_2D,le&&w?.front.tex||ze.front),ce&&Ke?([ce.pic,ce.was]=[ce.was,ce.pic],a.activeTexture(a.TEXTURE5),me(ce.next,E.canvas,!0)):ce&&(a.activeTexture(ce.since?a.TEXTURE5:a.TEXTURE2),me(ce.since?ce.next:ce.pic,E.canvas,!0)),_e?.since&&(ft>=1?Le(_e):Nt(_e,ft)),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,_e?.pic.tex||ze.back);let ht=Na(n,u),xo=ht?Math.ceil(g/ht)+1:0,go=ht?Math.ceil(y/ht)+1:0,wo=ht>0&&Vt(xo,go),oe=$t(fa(n,At>0,wo));if(!oe)return lo(a.isContextLost()?void 0:null);bn(oe),Oo(oe);let vo=kt.get(e);vo&&!c.still&&(vo.colours=0);let Ge=c.still>=qn.after&&oe.keptAt?lr(e,n,u,g,y,At):void 0,Pt=Ge?.colours===3;if(oe.reads&&!Pt&&(a.uniform3f(oe.keptAt,0,0,0),oe.reads=!1),wo&&!Pt){let l=1/(ht*A.w),re=1/(ht*A.h);a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ze.front),a.bindFramebuffer(a.FRAMEBUFFER,A.fbo),a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),a.viewport(0,0,xo,go),a.uniform4f(oe.frostPassAt,1,ht,l,re),a.uniform2f(oe.origin,0,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindTexture(a.TEXTURE_2D,A.tex),a.uniform4f(oe.frostPassAt,2,ht,l,re),oe.frostPassHeld=2}else oe.frostPassHeld&&(a.uniform4f(oe.frostPassAt,0,1,0,0),oe.frostPassHeld=0);Ge&&!Pt&&(a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,Tt),a.bindFramebuffer(a.FRAMEBUFFER,Vn),a.framebufferTextureLayer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,Ge.tex,0,Ge.colours++),a.viewport(-Ge.x,-Ge.y,g,y),a.uniform3f(oe.keptAt,Ge.colours,Ge.x,Ge.y),a.uniform2f(oe.origin,-Ge.x,-Ge.y),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),oe.reads=!0),(Pt||oe.reads)&&(Pt&&(a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,Ge.tex)),a.uniform3f(oe.keptAt,Pt?4:0,Ge?.x??0,Ge?.y??0),oe.reads=Pt);let yo=nr(n,u,g,y,At,!!dt?.halo)??{x:0,y:0,w:g,h:y},Mo=n.shows?or(n.shows,yo,u):[yo];a.uniform2f(oe.origin,Bt.x,Bt.y),a.viewport(Bt.x,Bt.y,g,y),a.enable(a.SCISSOR_TEST);for(let l of Mo)a.scissor(Bt.x+l.x,Bt.y+y-l.y-l.h,l.w,l.h),a.drawArrays(a.TRIANGLES,0,3);a.disable(a.SCISSOR_TEST),oe.warm=!0,Lt.push({v:e,...Bt,w:g,h:y,only:Mo}),e.canvas.settle=ta,e.drawn?.()},Yn=new WeakSet,on=(...e)=>{try{ur(...e)}catch(t){Yn.has(e[0])||console.error("[liquid-glass] a glass could not be drawn",t),Yn.add(e[0]);let o=[L.clear.canvas,L.face.canvas,E.canvas,v];for(let r of q.values())for(let s of[r.back,r.front])s&&o.push(s.canvas);for(let r of o)r.width=r.height=0;L.clear=te(),L.face=te(),E=te(),v=document.createElement("canvas"),F=v.getContext("2d",{willReadFrequently:!0}),q.clear()}},ra=new Set,$n=e=>{let t=!1;for(let o of[...ra])o(e)?t=!0:ra.delete(o);return t},Fa=!1,La=0,Kn=e=>{let t=La?Math.min((e-La)/1e3,.03333333333333333):.016666666666666666;La=e,Fa=$n(t),Fa?requestAnimationFrame(Kn):La=0},jn=()=>{Fa||!ra.size||(Fa=!0,requestAnimationFrame(Kn))},xt=0,ka=0,cr=e=>{if(xt=0,Ye)return;for(let h of Re.keys()){let w=h.visible?pa(Ha(h)):void 0;w?.ready===void 0&&w&&Ve(w)&&Xa(w)}Zt.clear();let t=ka?Math.min((e-ka)/1e3,1/30):1/60;ka=e;let o=Bn.matches,r=z.active&&!o?1:0,s=z.mix;z.mix+=(r-z.mix)*Math.min(1,t*6),Math.abs(z.mix-r)<.002&&(z.mix=r);let i=z.moved||z.mix!==s,n=z.slid;z.moved=z.slid=!1;let c=z.mix!==r;tt=Dt||c,$n(t)&&(c=tt=!0);let u=st.on;if(!u&&We.size){for(let h of We.keys())h.near=void 0,h.dirty=!0;We.clear()}let p=[],g=!1,y=!1,m=Sa;Sa=!1;for(let h of Ce){if(Re.size&&Go(h,e)){h.visible&&(y=!0);continue}let w=h.step(t,o),R=Ko(h,t,o),T=w||R,le=Yo(h,t,o),_=$o(h,t,o),Q=le||_;(T||Q)&&(c=tt=!0);let $e=u&&h.button===!0;$e&&h.visible!==tn.has(h)&&(m=!0);let Ae=b.delete(h);if(!h.visible)continue;let P=h.repaint===!0;if(h.around==="changed"){let Ke=D.get(h);Ke&&g?y=!0:(h.around=void 0,Ke&&(g=Ae=Ke.due=!0))}let Me=n&&!i&&Vo(h),ce=i||n&&!Me;if(Me&&$e&&(m=!0),T||Q||h.dirty||P||ce||Ae){let Ke=!(T||Q||h.dirty||P||ce),_e=h.dirty;h.dirty=!1,h.repaint=!1;let ft=!(T||Q||_e||P);if($e?p.push({v:h,refresh:_e,repaint:T||_e||P,kept:Ke,lightOnly:ft}):on(h,_e,T||_e||P,void 0,Ke,ft),Ye)return}}if(u&&(p.length||m)){let h=new Map;for(let T of p)h.set(T.v,T.v.lens(T.refresh));let{changed:w,regrouped:R}=er(h);for(let T of p)on(T.v,T.refresh,T.repaint||R.has(T.v),h.get(T.v),T.kept,T.lightOnly&&!w.has(T.v)&&!R.has(T.v));for(let T of w)T.visible&&!Re.has(T)&&!p.some(le=>le.v===T)&&on(T,!1,R.has(T),h.get(T))}if(zo(c),Za&&(c=!0),Za=!1,c)for(let h of N)h.busy=!0;if(N.length=0,Dt=c,c)I();else{xt||(ka=0);let h=!1;for(let[w,R]of D)R.busy&&(R.busy=!1,R.due=!0,R.at=0,w.repaint=!0,h=!0);h&&I()}(b.size||y)&&I(),xt||An();let x=Re.size>0&&Jt();En&&!x&&Ft(),En=x},I=()=>{!xt&&!Ye&&(xt=requestAnimationFrame(cr))},Ca=()=>{for(let e of Ce)e.dirty=!0;I()},Jn=120,Xe={at:0,timer:0,boxes:new Set,beside:new Set},Zn=()=>{let e=Jn-(performance.now()-Xe.at);if(e>1){Xe.timer=window.setTimeout(Zn,e);return}Xe.timer=0,Xe.boxes.clear();let t=!1;for(let o of Xe.beside)Ce.has(o)&&(o.around="changed",t=!0);Xe.beside.clear(),t&&I()};window.addEventListener("scroll",e=>{let t=e.target instanceof Element?e.target:null;if(!(!t||!D.size)){if(!Xe.boxes.has(t)){Xe.boxes.add(t);let o;for(let[r,s]of D){if(!r.visible||!s.w||Xe.beside.has(r)||t.contains(r.canvas))continue;o??=t.getBoundingClientRect();let i=r.canvas.getBoundingClientRect();o.right>i.left-s.reach&&o.left<i.right+s.reach&&o.bottom>i.top-s.reach&&o.top<i.bottom+s.reach&&(Xe.beside.add(r),r.around="moving")}}Xe.at=e.timeStamp,Xe.timer||(Xe.timer=window.setTimeout(Zn,Jn))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(z.x=e.clientX,z.y=e.clientY,z.active=!0,z.moved=!0,I())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{z.active=!1,z.moved=!0,I()}),window.addEventListener("pointerdown",e=>{if(!ee.on||e.button!==0||Bn.matches||!(e.target instanceof Node)||hn.has(e))return;let t=null,o=null;for(let i of Ce){let n=Se(i);if(!(i.pull!==!0||!n||!n.contains(e.target)||n.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(nt.get(i)?.by)return;(!o||o.contains(n))&&(t=i,o=n)}}if(!t||!o)return;let r=Dn(t);if(!r.moved){let i=getComputedStyle(o).translate;r.own=!i||i==="none"?null:i.split(" ")}let s=On(o,r);r.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:s.x,cy:s.y,lastX:s.x,lastY:s.y,size:Math.max(o.offsetWidth,o.offsetHeight)},r.driftX=r.driftY=0,t.held=!0,I()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let t of nt.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,I())},{passive:!0,capture:!0});let Qn=e=>{for(let[t,o]of nt)o.by?.id===e.pointerId&&(Xn(t,o),I())};window.addEventListener("pointerup",Qn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Qn,{passive:!0,capture:!0});let eo=()=>{z.moved=!0,I()};window.addEventListener("pointermove",e=>{!Fe.on||e.pointerId!==K.id||(K.x=e.clientX,K.y=e.clientY,K.over=e.target,z.slid=!0,I())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!Fe.on||e.button!==0||hn.has(e)||(K.x=e.clientX,K.y=e.clientY,K.over=e.target,K.id=e.pointerId,eo())},{passive:!0,capture:!0});let to=e=>{if(e.pointerId===K.id){K.id=-1,K.over=null;for(let t of He.values())t.press=!1;eo()}};window.addEventListener("pointerup",to,{passive:!0,capture:!0}),window.addEventListener("pointercancel",to,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||hn.has(e)||!(e.target instanceof Node))return;let t=e.target instanceof Element?e.target.closest(Gn):null,o=t&&!t.matches('[data-disabled], [aria-disabled="true"]')?t:null,r=null,s=null;for(let n of Ce){let c=Se(n);!c||c.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(n.button===!0||!!n.flash?!(n.pressArea??c).contains(e.target):!o||n.choices===!1||!n.visible||!c.contains(o))||(!s||s.contains(c))&&(r=n,s=c)}let i=r&&na(r,e.clientX,e.clientY,r.button===!0||r.flash?void 0:o??void 0);i&&(i.by=e.pointerId)},{passive:!0,capture:!0});let ao=e=>{for(let t of ct.values())t.by===e.pointerId&&(t.by=-1,I())};window.addEventListener("pointerup",ao,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ao,{passive:!0,capture:!0});let no=e=>{if(e.key!==" "&&e.key!=="Enter")return;let t=e.type==="keydown";if(t&&e.repeat)return;if(!t){for(let c of ct.values())c.key=!1;return I()}let o=document.activeElement;if(!o)return;let r=o.closest(Gn),s=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,i=null,n=null;for(let c of Ce){let u=Se(c);if(!(!u||u.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(c.button===!0){if(!o.contains(c.canvas))continue;let p=na(c);p&&(p.key=!0)}else s&&c.choices!==!1&&c.visible&&u.contains(s)&&(!n||n.contains(u))&&(i=c,n=u)}if(i&&s){let c=s.getBoundingClientRect(),u=na(i,c.left+c.width/2,c.top+c.height/2,s);u&&(u.key=!0)}I()};window.addEventListener("keydown",no,!0),window.addEventListener("keyup",no,!0),window.addEventListener("focusout",()=>{for(let e of ct.values())e.key=!1;I()},!0);let oo=e=>{if(e.key!==" "&&e.key!=="Enter")return;let t=e.type==="keydown";if(t&&(!Fe.on||e.repeat))return;let o=document.activeElement;for(let[r,s]of He){let i=t&&!s.free&&!!o&&o.contains(r.canvas);i&&!s.key&&!s.press&&(s.x=s.bodyX,s.y=0),s.key=i}I()};window.addEventListener("keydown",oo,!0),window.addEventListener("keyup",oo,!0),window.addEventListener("focusout",()=>{for(let e of He.values())e.key=!1;I()},!0),new MutationObserver(Ca).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Ca).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Ca),window.addEventListener("resize",Ca,{passive:!0});let ro=new WeakSet,so=()=>{let e=te();return e.canvas.width=e.canvas.height=1,e},rn=so(),io=null;Ao=e=>{if(ro.has(e))return!0;let t=a.getParameter(a.ACTIVE_TEXTURE);a.activeTexture(a.TEXTURE7),io||a.bindTexture(a.TEXTURE_2D,io=a.createTexture());try{return rn.ctx.drawImage(e,0,0,1,1,0,0,1,1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,rn.canvas),!a.isContextLost()}catch{return rn=so(),!1}finally{a.activeTexture(t)}};let lo=e=>{if(!Ye){Ye=!0,Ao=null;for(let{v:t}of Lt)delete t.canvas.settle;Lt.length=0;for(let t of Ce)t.lost(),t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height);for(let[t,o]of nt){let r=Se(t);t.held=!1,r&&o.moved&&(r.style.translate=""),r&&o.scaled&&(r.style.scale="")}nt.clear(),jn(),Ga=e}};f.addEventListener("webglcontextlost",()=>lo(void 0));for(let e of Fr.splice(0))ba(e,!0);return j||ba([]),{prepare:ba,add:e=>{Ce.add(e),ro.add(e.canvas),Sa=!0,e.parts&&(ba(e.parts),Uo(e)&&Re.set(e,{since:0})),I()},remove:e=>{e.canvas.settle&&ta(),delete e.canvas.shows,Ce.delete(e),An(),Re.delete(e)&&Ft(),He.delete(e),ct.delete(e),e.button===!0&&(Sa=!0,I()),We.delete(e),tn.delete(e),e.near=void 0;let t=nt.get(e);if(t){nt.delete(e),e.held=!1;let s=Se(e);s&&t.moved&&(s.style.translate=""),s&&t.scaled&&(s.style.scale="")}let o=D.get(e);o&&(D.delete(e),b.delete(e),clearTimeout(o.timer),a.deleteTexture(o.pic.tex),a.deleteTexture(o.was.tex),a.deleteTexture(o.next.tex)),nn(e);let r=se.get(e);r&&(se.delete(e),a.deleteTexture(r.back.tex),a.deleteTexture(r.front.tex))},wake:I,light:(e,t)=>{e.button===!0||t?.press?na(e,void 0,void 0,void 0,t?.on,t?.press===!0&&e.button!==!0,t?.brief):na(e,void 0,void 0,t?.on??Se(e)??void 0,void 0,!1,t?.brief)},lit:e=>(ct.get(e)?.glow.x??0)>.004||(He.get(e)?.glow.x??0)>.004,drive:e=>(ra.add(e),Ye?jn():I(),()=>{ra.delete(e)}),awaits:e=>[...Re.keys()].some(t=>t.visible&&Se(t)===e),resolveColor:Wo}}var Ga,Ao=null,Fr=[];function Lr(){return typeof window>"u"?null:(Ga===void 0&&(Ga=Sr()),Ga)}var Dr=f=>So(f,dn);export{Dr as contours,Lr as getGlassEngine};
