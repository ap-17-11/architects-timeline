// The header mark as liquid metal: liquid-logo's fragment shader (MIT, Alan Ang), masked to assets/mark.svg.
export async function liquidMark(canvas) {
  const gl = canvas.getContext('webgl', {premultipliedAlpha:false});
  if (!gl) return;                      // the plain blue mark underneath stays
  const [frag, image] = await Promise.all([
    fetch('vendor/liquid-logo.glsl').then(r => r.text()),
    new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = 'assets/mark.svg'; })]);
  const program = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }'], [gl.FRAGMENT_SHADER, frag]]) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const shape = document.createElement('canvas'); shape.width = 400; shape.height = 300;
  shape.getContext('2d').drawImage(image, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, shape);
  for (const k of ['TEXTURE_MIN_FILTER','TEXTURE_MAG_FILTER']) gl.texParameteri(gl.TEXTURE_2D, gl[k], gl.LINEAR);
  for (const k of ['TEXTURE_WRAP_S','TEXTURE_WRAP_T']) gl.texParameteri(gl.TEXTURE_2D, gl[k], gl.CLAMP_TO_EDGE);
  canvas.width = 240; canvas.height = 180; gl.viewport(0, 0, 240, 180);
  const set = (name, ...v) => gl[`uniform${v.length}f`](gl.getUniformLocation(program, name), ...v);
  set('u_resolution', 240, 180);
  Object.entries({speed:.6, iterations:13, scale:.05, dotFactor:.1, vOffset:6.4, intensityFactor:.23, expFactor:.6, dotMultiplier:.3,
    noiseIntensity:4, colorShift:0, logoOpacity:1, logoScale:1, logoAspectRatio:4/3, logoInteractStrength:.6}).forEach(([k,v]) => set('u_'+k, v));
  set('u_colorFactors', 0, 0, 0);
  const paint = t => { set('u_time', t/1000); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  paint(4000);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let last = 0;
  (function tick(t) { requestAnimationFrame(tick); if (document.hidden || t - last < 50) return; last = t; paint(t); })(0);
}
