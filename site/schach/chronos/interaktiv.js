'use strict';

const quiz = document.querySelector('#quiz');
if (quiz) {
  quiz.addEventListener('submit', event => {
    event.preventDefault();
    let correct = 0;
    const questions = quiz.querySelectorAll('fieldset');
    for (const question of questions) {
      const answer = question.querySelector('input:checked');
      const solved = answer?.value === question.dataset.answer;
      correct += Number(solved);
      question.querySelector('output').textContent =
        (solved ? 'Richtig. ' : 'Lösung. ') + question.dataset.explanation;
    }
    quiz.querySelector('#ergebnis').textContent = correct + ' von ' + questions.length + ' richtig';
  });
}

const viewer = document.querySelector('.viewer');
if (viewer) {
  const canvas = viewer.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const message = viewer.querySelector('[role=status]');
  let mesh, request = 0, yaw = 0, pitch = 0.18, zoom = 1, drag, pending;

  function draw() {
    pending = false;
    ctx.fillStyle = '#1a2829';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!mesh) return;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const scale = 334 * zoom;
    const triangles = [];
    for (let i = 0; i < mesh.length; i += 9) {
      const points = [];
      for (let j = i; j < i + 9; j += 3) {
        const x = mesh[j] / 30000;
        const y = mesh[j+1] / 30000;
        const z = mesh[j+2] / 30000;
        const depth = x * sy + y * cy;
        points.push([x * cy - y * sy, z * cp - depth * sp, depth * cp + z * sp]);
      }
      const [a,b,c] = points;
      const ux = b[0]-a[0], uy = b[1]-a[1], uz = b[2]-a[2];
      const vx = c[0]-a[0], vy = c[1]-a[1], vz = c[2]-a[2];
      const nx = uy*vz-uz*vy, ny = uz*vx-ux*vz, nz = ux*vy-uy*vx;
      if (nz >= 0) continue;
      const light = Math.max(0, (nx * -0.3 + ny * 0.5 - nz * 0.8) / Math.hypot(nx,ny,nz));
      triangles.push({points, depth: a[2]+b[2]+c[2], light});
    }
    triangles.sort((a,b) => b.depth-a.depth);
    for (const {points,light} of triangles) {
      ctx.beginPath();
      for (const [x,y] of points) ctx.lineTo(canvas.width/2+x*scale, canvas.height/2-y*scale);
      ctx.closePath();
      ctx.fillStyle = 'rgb(' + [114+115*light,89+113*light,64+101*light].map(Math.round).join(',') + ')';
      ctx.fill();
    }
  }

  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(draw);
    }
  }

  function turn(dx, dy) {
    yaw += dx;
    pitch = Math.max(-1.35, Math.min(1.35, pitch + dy));
    schedule();
  }

  async function readPreviewBinary(response) {
    const buffer = await response.arrayBuffer();
    if (buffer.byteLength === 0 || buffer.byteLength % 18 !== 0) throw new Error('Ungültiges Modell');
    return new Int16Array(buffer);
  }

  async function readPreviewCoordinates(response) {
    const {vertices, triangles} = await response.json();
    const vector = v => Array.isArray(v) && v.length === 3;
    if (!Array.isArray(vertices) || vertices.length === 0 || vertices.length > 20000 ||
        !vertices.every(v => vector(v) && v.every(n => Number.isInteger(n) && Math.abs(n) <= 30000)) ||
        !Array.isArray(triangles) || triangles.length === 0 || triangles.length > 30000 ||
        !triangles.every(t => vector(t) && t.every(i => Number.isInteger(i) && i >= 0 && i < vertices.length))) {
      throw new Error('Ungültige Vorschaukoordinaten');
    }
    return Int16Array.from(triangles.flatMap(triangle => triangle.flatMap(index => vertices[index])));
  }

  for (const button of document.querySelectorAll('[data-mesh]')) {
    button.addEventListener('click', async () => {
      const current = ++request;
      viewer.hidden = false;
      viewer.querySelector('h3').textContent = button.dataset.title;
      message.textContent = '3D-Modell wird geladen …';
      canvas.focus();
      mesh = undefined;
      schedule();
      try {
        const response = await fetch(button.dataset.mesh);
        if (!response.ok) throw new Error('Modell fehlt');
        const model = button.dataset.mesh.endsWith('.json')
          ? await readPreviewCoordinates(response)
          : await readPreviewBinary(response);
        if (current !== request) return;
        mesh = model;
        yaw = 0; pitch = 0.18; zoom = 1;
        message.textContent = button.dataset.credit || 'Vorschau aus der Druckgeometrie';
        viewer.dataset.ready = 'true';
        schedule();
      } catch {
        if (current === request) message.textContent = 'Die 3D-Daten konnten nicht geladen werden. Die Setbilder findest du in der Galerie.';
      }
    });
  }

  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX,e.clientY];
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag) return;
    turn((e.clientX-drag[0])*0.012, (e.clientY-drag[1])*0.012);
    drag = [e.clientX,e.clientY];
  });
  canvas.addEventListener('lostpointercapture', () => { drag = undefined; });
  const commands = {
    ArrowLeft: () => turn(-0.2,0), ArrowRight: () => turn(0.2,0),
    ArrowUp: () => turn(0,-0.15), ArrowDown: () => turn(0,0.15),
    '+': () => { zoom = Math.min(2.2, zoom+0.15); schedule(); },
    '-': () => { zoom = Math.max(0.65, zoom-0.15); schedule(); }
  };
  canvas.addEventListener('keydown', e => {
    if (!commands[e.key]) return;
    e.preventDefault();
    commands[e.key]();
  });
  for (const button of viewer.querySelectorAll('[data-command]')) {
    button.addEventListener('click', () => commands[button.dataset.command]());
  }
}
