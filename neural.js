/* =========================================================================
   Connexa — neural.js
   Lightweight ambient particle field. Self-initialising classic script
   (no ES module syntax) so it runs under both http:// and file://.
   ========================================================================= */
(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lowPower = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
  const saveData = navigator.connection && navigator.connection.saveData;

  function initNeuralField(canvasId) {
    canvasId = canvasId || 'neuralCanvas';
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    if (reducedMotion || saveData) { canvas.remove(); return; }
    if (!window.THREE) {
      /* THREE not yet loaded — retry once more after window load */
      window.addEventListener('load', () => {
        if (window.THREE) initNeuralField(canvasId);
      }, { once: true });
      return;
    }

    const THREE = window.THREE;
    const isMobile = window.matchMedia('(max-width: 820px)').matches;
    const isMinimal = document.body.classList.contains('minimal');

    const POINT_COUNT = isMobile ? 60 : (lowPower ? 110 : 180);
    const CONNECT_DIST = isMobile ? 1.5 : 1.8;
    const MAX_FPS = isMobile ? 28 : 45;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const positions = new Float32Array(POINT_COUNT * 3);
    const baseOffsets = new Float32Array(POINT_COUNT * 3);
    for (let i = 0; i < POINT_COUNT; i++) {
      const x = (Math.random() - 0.5) * 12;
      const y = (Math.random() - 0.5) * 7;
      const z = (Math.random() - 0.5) * 3;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      baseOffsets[i * 3] = x;
      baseOffsets[i * 3 + 1] = y;
      baseOffsets[i * 3 + 2] = z;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const pointColor = isMinimal ? 0xffffff : 0x6B8CFF;
    const lineColor  = isMinimal ? 0xffffff : 0x6B8CFF;
    const pointBaseOpacity = isMinimal ? 0.7 : 0.55;
    const lineBaseOpacity  = isMinimal ? 0.16 : 0.12;

    const pointMat = new THREE.PointsMaterial({
      color: pointColor,
      size: 0.028,
      transparent: true,
      opacity: pointBaseOpacity,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const points = new THREE.Points(geom, pointMat);
    scene.add(points);

    const MAX_LINES = POINT_COUNT * 3;
    const linePositions = new Float32Array(MAX_LINES * 2 * 3);
    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: lineColor,
      transparent: true,
      opacity: lineBaseOpacity,
      depthWrite: false,
    });
    const lines = new THREE.LineSegments(lineGeom, lineMat);
    scene.add(lines);

    const mouseTarget = new THREE.Vector2(0, 0);
    const mouse = new THREE.Vector2(0, 0);
    if (!isMobile) {
      window.addEventListener('mousemove', e => {
        mouseTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouseTarget.y = -((e.clientY / window.innerHeight) * 2 - 1);
      }, { passive: true });
    }

    let scrollFade = 1;
    let isInView = true;
    if (!isMinimal) {
      window.addEventListener('scroll', () => {
        const y = window.scrollY;
        scrollFade = Math.max(0, 1 - y / 600);
        isInView = scrollFade > 0.02;
      }, { passive: true });
    }

    let dprResize = 0;
    window.addEventListener('resize', () => {
      clearTimeout(dprResize);
      dprResize = setTimeout(() => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight, false);
      }, 120);
    });

    const clock = new THREE.Clock();
    const frameInterval = 1 / MAX_FPS;
    let acc = 0;
    let running = true;

    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) clock.start();
    });

    const cell = CONNECT_DIST;
    const buckets = new Map();

    function animate() {
      if (!running) { requestAnimationFrame(animate); return; }
      requestAnimationFrame(animate);
      const dt = clock.getDelta();
      acc += dt;
      if (acc < frameInterval) return;
      acc = 0;
      if (!isInView) return;

      mouse.x += (mouseTarget.x - mouse.x) * 0.04;
      mouse.y += (mouseTarget.y - mouse.y) * 0.04;

      const posAttr = points.geometry.attributes.position;
      const posArr = posAttr.array;
      const t = clock.elapsedTime;

      for (let i = 0; i < POINT_COUNT; i++) {
        const bx = baseOffsets[i * 3];
        const by = baseOffsets[i * 3 + 1];
        const wave = Math.sin(t * 0.3 + i * 0.014) * 0.05;
        posArr[i * 3]     = bx + mouse.x * 0.15 + wave;
        posArr[i * 3 + 1] = by + mouse.y * 0.15 + wave;
      }
      posAttr.needsUpdate = true;

      buckets.clear();
      for (let i = 0; i < POINT_COUNT; i++) {
        const cx = Math.floor(posArr[i * 3] / cell);
        const cy = Math.floor(posArr[i * 3 + 1] / cell);
        const key = cx * 73856093 ^ cy * 19349663;
        let arr = buckets.get(key);
        if (!arr) { arr = []; buckets.set(key, arr); }
        arr.push(i);
      }

      let li = 0;
      const sD = CONNECT_DIST * CONNECT_DIST;
      for (let i = 0; i < POINT_COUNT && li < MAX_LINES; i++) {
        const ix = posArr[i * 3];
        const iy = posArr[i * 3 + 1];
        const iz = posArr[i * 3 + 2];
        const cx = Math.floor(ix / cell);
        const cy = Math.floor(iy / cell);
        for (let dx = 0; dx <= 1; dx++) {
          for (let dy = -1; dy <= 1; dy++) {
            if (dx === 0 && dy < 0) continue;
            const key = (cx + dx) * 73856093 ^ (cy + dy) * 19349663;
            const arr = buckets.get(key);
            if (!arr) continue;
            for (let k = 0; k < arr.length; k++) {
              const j = arr[k];
              if (j <= i) continue;
              const ddx = posArr[j * 3] - ix;
              const ddy = posArr[j * 3 + 1] - iy;
              const ddz = posArr[j * 3 + 2] - iz;
              const d2 = ddx * ddx + ddy * ddy + ddz * ddz;
              if (d2 < sD && li < MAX_LINES) {
                const o = li * 6;
                linePositions[o]     = ix;
                linePositions[o + 1] = iy;
                linePositions[o + 2] = iz;
                linePositions[o + 3] = posArr[j * 3];
                linePositions[o + 4] = posArr[j * 3 + 1];
                linePositions[o + 5] = posArr[j * 3 + 2];
                li++;
              }
            }
          }
        }
      }
      for (let k = li * 6; k < linePositions.length; k++) linePositions[k] = 0;
      lineGeom.attributes.position.needsUpdate = true;
      lineGeom.setDrawRange(0, li * 2);

      const fade = Math.max(0.0, scrollFade);
      pointMat.opacity = pointBaseOpacity * fade;
      lineMat.opacity = lineBaseOpacity * fade;

      renderer.render(scene, camera);
    }
    animate();
  }

  window.initNeuralField = initNeuralField;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initNeuralField());
  } else {
    initNeuralField();
  }
})();
