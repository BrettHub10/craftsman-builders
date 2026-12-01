// =============================================
//  Craftsman Builders LLC: isometric x-ray house
//  No libraries. If WebGL is missing, the service list stays as plain text.
// =============================================
(function () {
  const root = document.getElementById('model');
  if (!root) return;
  const canvas = root.querySelector('canvas');
  const stage = root.querySelector('.stage');
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false });
  if (!gl) return;

  // ---------- Geometry ----------
  // x = right, y = up, z = toward the street.
  const parts = {};
  let cur;
  const part = (name) => { cur = parts[name] = parts[name] || { tri: [], line: [], h: 0 }; };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const line = (a, b) => cur.line.push(...a, ...b);
  const tri = (a, b, c) => { const n = norm(cross(sub(b, a), sub(c, a))); for (const p of [a, b, c]) cur.tri.push(...p, ...n); };
  const loop = (...p) => p.forEach((a, i) => line(a, p[(i + 1) % p.length]));
  function hex(p) {
    for (const f of [[0, 1, 2, 3], [4, 7, 6, 5], [3, 2, 6, 7], [1, 0, 4, 5], [2, 1, 5, 6], [0, 3, 7, 4]]) {
      tri(p[f[0]], p[f[1]], p[f[2]]); tri(p[f[0]], p[f[2]], p[f[3]]);
    }
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; line(p[i], p[j]); line(p[i + 4], p[j + 4]); line(p[i], p[i + 4]); }
  }
  const box = (x0, y0, z0, x1, y1, z1) => hex([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]);
  // gable roof, ridge along x
  function gable(x0, x1, z0, z1, y, yr, o, t) {
    const zc = (z0 + z1) / 2, s = (yr - y) / (z1 - zc), e = y - o * s, a = x0 - o, b = x1 + o;
    const up = (p) => [p[0], p[1] + t, p[2]];
    const F = [[a, yr, zc], [b, yr, zc], [b, e, z1 + o], [a, e, z1 + o]];
    const B = [[a, e, z0 - o], [b, e, z0 - o], [b, yr, zc], [a, yr, zc]];
    hex([...F, ...F.map(up)]); hex([...B, ...B.map(up)]);
    tri([x1, y, z1], [x1, y, z0], [x1, yr, zc]); tri([x0, y, z0], [x0, y, z1], [x0, yr, zc]);
  }
  // glass and doors, lit by the windows and doors service
  function pane(axis, at, u0, y0, u1, y1) {
    const keep = cur, a = at + Math.sign(at) * 0.03, P = (u, y) => (axis === 'z' ? [u, y, a] : [a, y, u]);
    const q = (axis === 'z') === (at > 0) ? [P(u0, y0), P(u1, y0), P(u1, y1), P(u0, y1)] : [P(u1, y0), P(u0, y0), P(u0, y1), P(u1, y1)];
    part('glass'); tri(q[0], q[1], q[2]); tri(q[0], q[2], q[3]); loop(...q); cur = keep;
  }
  // window drawn on a wall: axis 'z' (front/back) or 'x' (sides)
  function win(axis, at, u0, y0, u1, y1, cols) {
    const P = (u, y) => (axis === 'z' ? [u, y, at] : [at, y, u]);
    loop(P(u0, y0), P(u1, y0), P(u1, y1), P(u0, y1)); pane(axis, at, u0, y0, u1, y1);
    for (let i = 1; i < cols; i++) { const u = u0 + (u1 - u0) * i / cols; line(P(u, y0), P(u, y1)); }
    line(P(u0, (y0 + y1) / 2), P(u1, (y0 + y1) / 2));
  }

  part('site');
  loop([-16, 0, -12], [15, 0, -12], [15, 0, 10], [-16, 0, 10]);
  loop([-2, 0.02, 5.5], [0, 0.02, 5.5], [0, 0.02, 10], [-2, 0.02, 10]);

  part('main');
  box(-7, 0.5, -5, 5, 4.3, 5);
  win('z', 5.02, -5.8, 1.7, -3.4, 3.4, 3); win('z', 5.02, 1.4, 1.7, 3.8, 3.4, 3);
  loop([-1.8, 0.6, 5.02], [-0.2, 0.6, 5.02], [-0.2, 3.3, 5.02], [-1.8, 3.3, 5.02]);
  box(-2.6, 0, 5, 0.6, 0.5, 6.6); box(-2.1, 0, 6.6, 0.1, 0.25, 7.2);

  part('upper');
  box(-7, 4.3, -5, 5, 7.9, 5);
  win('z', 5.02, -5.8, 5.3, -3.6, 7, 2); win('z', 5.02, -2.0, 5.3, 0, 7, 2); win('z', 5.02, 1.6, 5.3, 3.8, 7, 2);
  win('z', -5.02, 1.4, 5.3, 3.6, 7, 2); win('x', -7.02, -1.2, 5.3, 1.2, 7, 2); win('x', 5.02, -1.2, 5.3, 1.2, 7, 2);

  part('roof');
  gable(-7, 5, -5, 5, 7.9, 11.4, 0.6, 0.25);
  box(2.4, 8.6, -2.6, 3.6, 12.2, -1.4);

  part('addition');
  box(5, 0.5, -4, 11.2, 4.3, 3.4);
  win('z', 3.42, 6.6, 1.5, 9.8, 3.6, 4); win('x', 11.22, -2, 1.5, 1.4, 3.6, 3);
  loop([6.6, 0.6, -4.02], [9.6, 0.6, -4.02], [9.6, 3.5, -4.02], [6.6, 3.5, -4.02]); line([8.1, 0.6, -4.02], [8.1, 3.5, -4.02]);
  gable(5.2, 11.2, -4, 3.4, 4.3, 6.6, 0.4, 0.2);

  part('inlaw');
  box(-13.4, 0.3, -4.2, -7, 3.9, 2.6);
  win('z', 2.62, -12.4, 1.4, -10.6, 3.1, 2);
  loop([-9.6, 0.4, 2.62], [-8.2, 0.4, 2.62], [-8.2, 3, 2.62], [-9.6, 3, 2.62]);
  box(-10, 0, 2.6, -7.8, 0.3, 3.8);
  win('x', -13.42, -2.4, 1.4, 0.6, 3.1, 3); win('z', -4.22, -11.6, 1.4, -9.2, 3.1, 2);
  gable(-13.4, -7.2, -4.2, 2.6, 3.9, 6.1, 0.4, 0.2);

  part('deck');
  box(-5.4, 1.1, -9.6, 3, 1.4, -5);
  for (let i = 1; i < 11; i++) { const x = -5.4 + i * 8.4 / 11; line([x, 1.41, -9.6], [x, 1.41, -5]); }
  for (const x of [-5.2, -1.2, 2.8]) box(x - 0.15, 0, -9.5, x + 0.15, 2.6, -9.2);
  box(-5.4, 2.45, -9.6, 3, 2.6, -9.4); box(-5.4, 2.45, -9.6, -5.2, 2.6, -5); box(2.8, 2.45, -9.6, 3, 2.6, -7.4);
  for (let x = -4.8; x < 2.8; x += 0.5) line([x, 1.4, -9.5], [x, 2.45, -9.5]);
  for (let z = -9; z < -5; z += 0.5) line([-5.3, 1.4, z], [-5.3, 2.45, z]);
  box(3, 0.7, -7.3, 3.7, 1, -5.3); box(3.7, 0.3, -7.3, 4.4, 0.6, -5.3);

  part('patio');
  box(5.4, 0, -10.6, 12.4, 0.16, -4.6);
  for (let i = 1; i < 6; i++) { line([5.4 + i * 7 / 6, 0.17, -10.6], [5.4 + i * 7 / 6, 0.17, -4.6]); line([5.4, 0.17, -10.6 + i], [12.4, 0.17, -10.6 + i]); }
  box(7.6, 1.05, -8.6, 10.2, 1.2, -6.8); box(8.7, 0.16, -7.9, 9.1, 1.05, -7.5);
  box(6.5, 0.16, -8.1, 7.2, 0.75, -7.3); box(10.6, 0.16, -8.1, 11.3, 0.75, -7.3); box(8.5, 0.16, -9.8, 9.3, 0.75, -9.1);

  pane('z', 5.02, -1.8, 0.6, -0.2, 3.3); pane('z', 2.62, -9.6, 0.4, -8.2, 3); pane('z', -4.02, 6.6, 0.6, 9.6, 3.5);

  part('kitchen');
  box(0, 0.55, -4.8, 4.8, 1.7, -3.6); box(3.6, 0.55, -3.6, 4.8, 1.7, 0); box(0, 2.6, -4.8, 4.8, 3.8, -4.2);
  box(0.4, 0.55, -2.2, 2.8, 1.75, -0.9); box(3.5, 0.55, 0, 4.8, 3.4, 1.2);
  line([1.2, 1.75, -1.6], [2, 1.75, -1.6]); win('z', -3.58, 0.2, 0.7, 3.4, 1.5, 4);

  part('bath');
  box(-6.8, 4.4, -4.8, -5.2, 5.5, -1.4); loop([-6.6, 5.52, -4.6], [-5.4, 5.52, -4.6], [-5.4, 5.52, -1.6], [-6.6, 5.52, -1.6]);
  box(-4.6, 4.4, -4.8, -2.6, 5.7, -3.8); box(-2.2, 4.4, -4.8, -1.4, 5.2, -3.4); box(-2.2, 5.2, -4.8, -1.4, 6, -4.4);
  loop([-4.4, 6, -4.75], [-2.8, 6, -4.75], [-2.8, 7.3, -4.75], [-4.4, 7.3, -4.75]);

  part('basement');
  box(-6.9, -3.6, -4.9, 4.9, 0.45, 4.9);
  for (let i = 0; i < 6; i++) { const y = -3.6 + (i + 1) * 0.6, x = -5 + i * 0.75; line([x, y, 1.5], [x + 0.75, y, 1.5]); line([x, y, 3.2], [x + 0.75, y, 3.2]); line([x, y, 1.5], [x, y - 0.6, 1.5]); line([x, y, 3.2], [x, y - 0.6, 3.2]); line([x, y, 1.5], [x, y, 3.2]); }
  box(1.4, -3.6, -2.4, 4, -2.2, -0.8);

  // ---------- Services ----------
  // on = parts that light up, pin = where the pointer lands
  const items = {
    additions: { on: ['addition'], pin: [8.1, 6.6, -0.3] },
    second:    { on: ['upper', 'roof'], pin: [-1, 7.9, 5] },
    inlaw:     { on: ['inlaw'], pin: [-10.2, 6.1, -0.8] },
    decks:     { on: ['deck'], pin: [-1.2, 2.5, -9.5] },
    patios:    { on: ['patio'], pin: [8.9, 1.2, -7.7] },
    roofing:   { on: ['roof'], pin: [-3, 9.9, 2.6] },
    siding:    { on: ['main', 'upper'], pin: [-4.6, 4.5, 5] },
    windows:   { on: ['glass'], pin: [2.7, 6.1, 5] },
    kitchens:  { on: ['kitchen'], pin: [2.4, 1.75, -2.4] },
    bathrooms: { on: ['bath'], pin: [-4.2, 5.7, -3.2] },
    basements: { on: ['basement'], pin: [-1, -1.5, 4.9] },
    custom:    { on: ['main', 'upper', 'roof', 'addition', 'inlaw'], pin: [-1, 11.6, 0] },
  };
  // hover areas, most specific first: in an x-ray the smallest thing under the pointer wins
  const pick = {
    custom: [-7, 9.6, -1.4, 5, 11.8, 1.4], bathrooms: [-6.8, 4.4, -4.8, -1.4, 6, -1.4], kitchens: [0, 0.5, -4.8, 4.8, 1.8, 0.6],
    additions: [5, 0, -4, 11.2, 6.4, 3.4], patios: [5.4, 0, -10.6, 12.4, 1.2, -4.6], decks: [-5.4, 0.8, -9.6, 4.4, 2.6, -5],
    second: [-7, 4.3, -5, 5, 8.6, 5], inlaw: [-13.4, 0, -4.2, -7, 5.8, 2.6], basements: [-6.9, -3.6, -4.9, 4.9, 0.2, 4.9],
  };
  const order = Object.keys(items);
  const buttons = {};
  root.querySelectorAll('[data-part]').forEach((b) => { buttons[b.dataset.part] = b; });

  // ---------- GL ----------
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, 'attribute vec3 p;attribute vec3 n;uniform mat4 m;uniform float flatLit;varying float l;void main(){gl_Position=m*vec4(p,1.);l=mix(.62+.38*dot(n,normalize(vec3(.35,.85,.4))),1.,flatLit);}'));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, 'precision mediump float;uniform vec4 c;varying float l;void main(){gl_FragColor=vec4(c.rgb*l,c.a);}'));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  const U = (n) => gl.getUniformLocation(prog, n);
  const uM = U('m'), uC = U('c'), uF = U('flatLit'), aP = gl.getAttribLocation(prog, 'p'), aN = gl.getAttribLocation(prog, 'n');
  const buffer = (d) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; };
  for (const k in parts) { const p = parts[k]; p.tb = buffer(p.tri); p.lb = buffer(p.line); p.tn = p.tri.length / 6; p.ln = p.line.length / 3; }
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.polygonOffset(1, 1); gl.enable(gl.POLYGON_OFFSET_FILL); gl.enableVertexAttribArray(aP);

  // ---------- Camera (orthographic) ----------
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rad = Math.PI / 180;
  const cam = { az: 38, el: 33, view: 10, x: -0.6, y: 2.4, z: -1.6 };   // one fixed isometric view
  let active = null, M, R, held = false, auto = !still, visible = false, lastSwitch = 0, resumeAt = 0, raf = 0, prev = 0, W = 1, H = 1;

  function matrices() {
    const a = cam.az * rad, e = cam.el * rad;
    const f = [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)];     // toward the viewer
    const r = [Math.cos(a), 0, -Math.sin(a)];
    const u = cross(f, r);
    const t = [cam.x, cam.y, cam.z], asp = W / H, v = Math.max(cam.view, 15.2 / asp), dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    const sx = 1 / (v * asp), sy = 1 / v, sz = -1 / 60;
    R = { f, r, u, t, v, asp };
    M = new Float32Array([r[0] * sx, u[0] * sy, f[0] * sz, 0, r[1] * sx, u[1] * sy, f[1] * sz, 0, r[2] * sx, u[2] * sy, f[2] * sz, 0, -dot(r, t) * sx, -dot(u, t) * sy, -dot(f, t) * sz, 1]);
  }
  function project(p) {
    const x = M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12], y = M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13];
    return [(x + 1) / 2 * W, (1 - y) / 2 * H];
  }
  function hit(mx, my) {
    const px = (mx / W * 2 - 1) * R.v * R.asp, py = (1 - my / H * 2) * R.v;
    const o = [0, 1, 2].map((i) => R.t[i] + R.r[i] * px + R.u[i] * py + R.f[i] * 80), d = R.f.map((v) => -v);
    for (const k in pick) {
      const b = pick[k]; let t0 = -1e9, t1 = 1e9;
      for (let i = 0; i < 3; i++) {
        if (Math.abs(d[i]) < 1e-6) { if (o[i] < b[i] || o[i] > b[i + 3]) t1 = -1e9; continue; }
        const p = (b[i] - o[i]) / d[i], q = (b[i + 3] - o[i]) / d[i];
        t0 = Math.max(t0, Math.min(p, q)); t1 = Math.min(t1, Math.max(p, q));
      }
      if (t0 <= t1) return k;
    }
    return null;
  }

  // ---------- Pointer line ----------
  const svg = root.querySelector('.pointer'), path = svg.querySelector('path'), dot = svg.querySelector('circle'), tag = root.querySelector('.tag');
  function point() {
    const it = items[active], box = root.getBoundingClientRect(), st = stage.getBoundingClientRect(), b = buttons[active].getBoundingClientRect();
    const [x, y] = project(it.pin), px = st.left - box.left + x, py = st.top - box.top + y;
    dot.setAttribute('cx', px); dot.setAttribute('cy', py);
    if (st.left >= b.right) {
      const bx = b.right - box.left + 10, by = b.top - box.top + b.height / 2, knee = st.left - box.left + 24;
      path.setAttribute('d', `M${bx} ${by}H${knee}L${px} ${py}`);
    } else path.setAttribute('d', '');
    tag.style.transform = `translate(${Math.min(Math.max(x, 70), W - 70)}px,${y}px)`;
  }

  // ---------- Draw ----------
  const CH = [0.863, 0.749, 0.541], LN = [0.93, 0.9, 0.84];
  function fill(p, c, a) {
    gl.bindBuffer(gl.ARRAY_BUFFER, p.tb); gl.enableVertexAttribArray(aN);
    gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, 24, 12);
    gl.uniform1f(uF, 0); gl.uniform4f(uC, c[0], c[1], c[2], a); gl.drawArrays(gl.TRIANGLES, 0, p.tn);
  }
  function wire(p, c, a) {
    gl.bindBuffer(gl.ARRAY_BUFFER, p.lb); gl.disableVertexAttribArray(aN); gl.vertexAttrib3f(aN, 0, 1, 0);
    gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 12, 0);
    gl.uniform1f(uF, 1); gl.uniform4f(uC, c[0], c[1], c[2], a); gl.drawArrays(gl.LINES, 0, p.ln);
  }
  function draw() {
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(uM, false, M);
    for (const k in parts) { const p = parts[k]; if (p.h > 0.02 && p.tn) { gl.depthMask(p.h > 0.5 && k !== 'basement'); fill(p, CH, p.h * (k === 'basement' ? 0.5 : 0.94)); } }
    gl.depthMask(false);
    for (const k in parts) { const p = parts[k]; if (p.h < 0.98 && p.tn) fill(p, LN, 0.05 * (1 - p.h)); }
    for (const k in parts) { const p = parts[k]; if (p.h < 0.98) wire(p, LN, (k === 'site' ? 0.3 : k === 'basement' ? 0.34 : 0.68) * (1 - p.h)); }
    for (const k in parts) { const p = parts[k]; if (p.h > 0.02) wire(p, k === 'basement' ? CH : [0.11, 0.1, 0.09], p.h * 0.85); }
    gl.depthMask(true);
  }
  function frame(now) {
    raf = 0;
    const dt = Math.min((now - prev) / 1000 || 0, 0.3); prev = now;
    if (auto && !held && now > resumeAt && now - lastSwitch > 2800) select(order[(order.indexOf(active) + 1) % order.length], now);
    const it = items[active];
    let moving = false;
    for (const n in parts) { const p = parts[n], g = it.on.includes(n) ? 1 : 0; p.h += (g - p.h) * (still ? 1 : 1 - Math.exp(-dt * 8)); if (Math.abs(g - p.h) > 0.01) moving = true; }
    matrices(); draw(); point();
    if (visible && (moving || auto)) kick();
  }
  const kick = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };
  function select(name, now) {
    lastSwitch = now || performance.now();
    if (name !== active) {
      active = name;
      for (const n in buttons) { buttons[n].classList.toggle('on', n === name); buttons[n].setAttribute('aria-pressed', n === name); }
      tag.textContent = buttons[name].textContent;
    }
    kick();
  }
  const release = () => { held = false; resumeAt = lastSwitch = performance.now() + 900; kick(); };

  for (const n in buttons) {
    const b = buttons[n];
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { held = true; select(n); } });
    b.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') release(); });
    b.addEventListener('focus', () => { if (b.matches(':focus-visible')) { held = true; select(n); } });
    b.addEventListener('blur', release);
    b.addEventListener('click', () => { select(n); resumeAt = performance.now() + 6000; });
  }
  const under = (e) => { const r = canvas.getBoundingClientRect(); return hit(e.clientX - r.left, e.clientY - r.top); };
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const n = under(e);
    canvas.style.cursor = n ? 'pointer' : '';
    if (n) { held = true; if (n !== active) select(n); } else if (held) release();
  });
  canvas.addEventListener('click', (e) => { const n = under(e); if (n) { select(n); resumeAt = performance.now() + 6000; } });
  canvas.addEventListener('pointerleave', () => { if (held) release(); });

  function size() {
    W = stage.clientWidth; H = stage.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (active) { matrices(); frame(performance.now()); }
  }
  canvas.addEventListener('webglcontextlost', () => root.classList.remove('live'));
  root.classList.add('live');
  new ResizeObserver(size).observe(stage);
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; prev = lastSwitch = performance.now(); kick(); }, { threshold: 0.15 }).observe(stage);
  size();
  select(order[0]);
  for (const n of items[active].on) parts[n].h = 1;
  frame(performance.now());
})();
