// A slow gradient plane in the manner of ShaderGradient: its noise displaces a plane,
// and three colours mix across the displaced position.
import * as THREE from './vendor/three.module.js';
import { noise } from './vendor/shadergradient-noise.js';

export function background(canvas) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas, preserveDrawingBuffer:true}); } catch { return null; }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const uniforms = {uTime:{value:8}, c1:{value:new THREE.Color()}, c2:{value:new THREE.Color()}, c3:{value:new THREE.Color()}};
  const material = new THREE.ShaderMaterial({uniforms,
    vertexShader: `${noise}
      uniform float uTime; varying vec3 vPos;
      void main(){ float d = 0.75 * cnoise(0.43 * position * 1.3 + uTime * 0.05);
        vPos = position + normal * d * 2.4; gl_Position = projectionMatrix * modelViewMatrix * vec4(vPos,1.0); }`,
    fragmentShader: `uniform vec3 c1, c2, c3; varying vec3 vPos;
      void main(){ vec3 g = mix(c1, c2, smoothstep(-3.0, 3.0, vPos.x));
        gl_FragColor = vec4(mix(g, c3, clamp(vPos.z, 0.0, 1.0)), 1.0); }`});
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, .1, 100);
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(14, 14, 120, 120), material));
  camera.position.set(0, -2.5, 6); camera.lookAt(0, 0, 0);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const paint = () => renderer.render(scene, camera);
  let last = 0;
  // A soft field needs few pixels and few frames: half resolution, 20 a second, none when hidden.
  (function tick(t) {
    requestAnimationFrame(tick);
    if (calm.matches || document.hidden || t - last < 50) return;
    uniforms.uTime.value += Math.min(.1, (t - last)/1000); last = t; paint();
  })(0);
  return {
    theme() {
      const css = getComputedStyle(document.documentElement);
      ['c1','c2','c3'].forEach((k,i) => uniforms[k].value.setStyle(css.getPropertyValue(`--field-${i+1}`).trim(), THREE.LinearSRGBColorSpace));
      paint();
    },
    resize(w, h) { renderer.setPixelRatio(.5); renderer.setSize(w, h, false); camera.aspect = w/h; camera.updateProjectionMatrix(); paint(); }
  };
}
