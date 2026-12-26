/* ============================================================
   Abdul Basit Ali — Interactive 3D Hero Scene (Three.js + Fallback)
   Pure ES Module via CDN import map (no build step required)
   ============================================================ */

(function initHeroSceneModule() {
  const container = document.getElementById('hero-canvas-wrap');
  const fallbackCanvas = document.getElementById('hero-fallback-canvas');
  if (!container || !fallbackCanvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isNarrowViewport = () => window.innerWidth < 768;

  /* ----------------------------------------------------------
     Lightweight 2D Canvas Fallback (WebGL missing / CDN offline)
     ---------------------------------------------------------- */
  function startFallback2D() {
    const ctx = fallbackCanvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const nodes = Array.from({ length: 58 }, (_, i) => ({
      angle: (i / 58) * Math.PI * 2,
      radius: 90 + (i % 5) * 44 + Math.random() * 28,
      speed: (0.0008 + Math.random() * 0.0014) * (i % 2 === 0 ? 1 : -1),
      size: 1 + (i % 3) * 0.7,
      color: i % 2 === 0 ? 'rgba(66, 133, 255, 0.75)' : 'rgba(136, 85, 255, 0.7)',
    }));

    function resize() {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      fallbackCanvas.width = Math.floor(width * dpr);
      fallbackCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(t) {
      ctx.clearRect(0, 0, width, height);
      const cx = width >= 960 ? width * 0.68 : width * 0.5;
      const cy = height * 0.48;

      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.min(width, height) * 0.36);
      grad.addColorStop(0, 'rgba(66, 133, 255, 0.16)');
      grad.addColorStop(0.55, 'rgba(136, 85, 255, 0.08)');
      grad.addColorStop(1, 'rgba(8, 10, 16, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(width, height) * 0.36, 0, Math.PI * 2);
      ctx.fill();

      // Subtle concentric orbital ellipses
      ctx.strokeStyle = 'rgba(66, 133, 255, 0.18)';
      ctx.lineWidth = 1;
      for (let r = 0; r < 3; r++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * 0.00018 * (r % 2 === 0 ? 1 : -1) + r * 0.6);
        ctx.beginPath();
        ctx.ellipse(0, 0, 135 + r * 48, 48 + r * 20, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      nodes.forEach((node) => {
        const a = node.angle + t * node.speed;
        const x = cx + Math.cos(a) * node.radius;
        const y = cy + Math.sin(a) * node.radius * 0.62;
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(x, y, node.size, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      isVisible = !document.hidden;
    });

    if (prefersReducedMotion) {
      drawFrame(0);
      return;
    }

    function loop(ts) {
      if (isVisible) drawFrame(ts);
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    window.addEventListener('beforeunload', () => cancelAnimationFrame(rafId));
  }

  /* ----------------------------------------------------------
     Detect Software WebGL to adjust pixel ratio & pacing only
     ---------------------------------------------------------- */
  function detectSoftwareWebGL() {
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) return { supported: false, isSoftware: true };
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const rendererParam = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpuName = String(gl.getParameter(rendererParam) || '');
      const loseExt = gl.getExtension('WEBGL_lose_context');
      if (loseExt) loseExt.loseContext();
      return {
        supported: true,
        isSoftware: /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpuName),
      };
    } catch {
      return { supported: false, isSoftware: true };
    }
  }

  /* ----------------------------------------------------------
     Procedural Canvas Textures (Zero external image requests)
     ---------------------------------------------------------- */
  function createGlowTexture(THREE) {
    const size = 64;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255, 255, 255, 1)');
    g.addColorStop(0.28, 'rgba(180, 210, 255, 0.72)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createSymbolSpriteTexture(THREE, label, accentColor) {
    const w = 160;
    const h = 72;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(16, 21, 34, 0.62)';
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2;

    const r = 14;
    ctx.beginPath();
    ctx.moveTo(r + 6, 8);
    ctx.lineTo(w - r - 6, 8);
    ctx.quadraticCurveTo(w - 6, 8, w - 6, r + 8);
    ctx.lineTo(w - 6, h - r - 8);
    ctx.quadraticCurveTo(w - 6, h - 8, w - r - 6, h - 8);
    ctx.lineTo(r + 6, h - 8);
    ctx.quadraticCurveTo(6, h - 8, 6, h - r - 8);
    ctx.lineTo(6, r + 8);
    ctx.quadraticCurveTo(6, 8, r + 6, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F5F7FF';
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, w / 2, h / 2 + 1);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /* ----------------------------------------------------------
     Initialize Full Three.js Scene
     ---------------------------------------------------------- */
  async function bootThreeScene() {
    const glCheck = detectSoftwareWebGL();
    if (!glCheck.supported) {
      startFallback2D();
      return;
    }

    let THREE;
    let RoomEnvironment;
    try {
      THREE = await import('three');
      const envMod = await import('three/addons/environments/RoomEnvironment.js');
      RoomEnvironment = envMod.RoomEnvironment;
    } catch {
      startFallback2D();
      return;
    }

    const isSoftwareGl = glCheck.isSoftware;
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x080a10, 0);

    // Replace fallback canvas cleanly
    fallbackCanvas.style.display = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080a10, 0.052);

    // Studio environment map for crisp metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 8.6);

    // Balanced lighting rig (warm key, cool sky/ground fill, blue + violet rim)
    const hemiLight = new THREE.HemisphereLight(0x7caaff, 0x161224, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.35);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const bluePoint = new THREE.PointLight(0x4285ff, 14, 22, 1.6);
    bluePoint.position.set(-4.5, 2.5, 3.5);
    scene.add(bluePoint);

    const violetPoint = new THREE.PointLight(0x8855ff, 14, 22, 1.6);
    violetPoint.position.set(4.8, -2.2, 2.5);
    scene.add(violetPoint);

    // Root hero centerpiece positioned to frame the right portrait cleanly
    const heroRig = new THREE.Group();
    scene.add(heroRig);

    function applyResponsiveRigOffset(w) {
      if (w >= 1120) {
        heroRig.position.set(2.35, 0.05, 0);
        heroRig.scale.setScalar(1.0);
      } else if (w >= 860) {
        heroRig.position.set(1.65, 0.05, -0.4);
        heroRig.scale.setScalar(0.86);
      } else {
        heroRig.position.set(0, 0.35, -1.2);
        heroRig.scale.setScalar(0.72);
      }
    }
    applyResponsiveRigOffset(width);

    // 1. Primary sculpted obsidian core
    const coreGroup = new THREE.Group();
    heroRig.add(coreGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.18, 2);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0d1324,
      emissive: 0x162e66,
      emissiveIntensity: 0.45,
      metalness: 0.88,
      roughness: 0.24,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // 2. Inner translucent energy shell
    const innerShellGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const innerShellMat = new THREE.MeshBasicMaterial({
      color: 0x4285ff,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const innerShell = new THREE.Mesh(innerShellGeo, innerShellMat);
    coreGroup.add(innerShell);

    // 3. Outer geodesic precision lattice
    const latticeGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.9, 1));
    const latticeMat = new THREE.LineBasicMaterial({
      color: 0x4285ff,
      transparent: true,
      opacity: 0.48,
    });
    const latticeLines = new THREE.LineSegments(latticeGeo, latticeMat);
    coreGroup.add(latticeLines);

    // 4. Secondary violet structural cage
    const cageGeo = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(2.38, 0));
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x8855ff,
      transparent: true,
      opacity: 0.34,
    });
    const cageLines = new THREE.LineSegments(cageGeo, cageMat);
    heroRig.add(cageLines);

    // 5. Three tilted machined orbital rings
    const ringsGroup = new THREE.Group();
    heroRig.add(ringsGroup);

    const ringDefs = [
      { radius: 2.28, tube: 0.022, color: 0x4285ff, emissive: 0x1f49a6, rx: 1.15, ry: 0.32, rz: 0.1 },
      { radius: 2.66, tube: 0.017, color: 0x8855ff, emissive: 0x452299, rx: -0.78, ry: 0.65, rz: 0.45 },
      { radius: 3.04, tube: 0.012, color: 0xbac8e8, emissive: 0x1e2a45, rx: 0.38, ry: -0.82, rz: -0.25 },
    ];
    const ringMeshes = ringDefs.map((d) => {
      const g = new THREE.TorusGeometry(d.radius, d.tube, 12, 96);
      const m = new THREE.MeshStandardMaterial({
        color: d.color,
        emissive: d.emissive,
        emissiveIntensity: 0.72,
        metalness: 0.9,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(g, m);
      mesh.rotation.set(d.rx, d.ry, d.rz);
      ringsGroup.add(mesh);
      return mesh;
    });

    // 6. Instanced satellite nodes orbiting around the core
    const satCount = 20;
    const satGeo = new THREE.OctahedronGeometry(0.068, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0xf5f7ff,
      emissive: 0x4285ff,
      emissiveIntensity: 1.1,
      metalness: 0.4,
      roughness: 0.25,
    });
    const satMesh = new THREE.InstancedMesh(satGeo, satMat, satCount);
    satMesh.frustumCulled = false;

    const satData = Array.from({ length: satCount }, (_, i) => {
      const ringIndex = i % 3;
      const baseR = ringDefs[ringIndex].radius;
      return {
        angle: (i / satCount) * Math.PI * 2,
        radius: baseR,
        tiltX: ringDefs[ringIndex].rx,
        tiltY: ringDefs[ringIndex].ry,
        speed: (0.18 + (i % 4) * 0.05) * (ringIndex === 1 ? -1 : 1),
        scale: 0.8 + (i % 3) * 0.22,
        colorHex: i % 2 === 0 ? 0x4285ff : 0x8855ff,
      };
    });

    const _color = new THREE.Color();
    satData.forEach((s, i) => {
      _color.setHex(s.colorHex);
      satMesh.setColorAt(i, _color);
    });
    if (satMesh.instanceColor) satMesh.instanceColor.needsUpdate = true;
    heroRig.add(satMesh);

    // 7. Ambient dual-tone particle field (optimized count)
    const particleCount = isNarrowViewport() ? 150 : 280;
    const posArray = new Float32Array(particleCount * 3);
    const colArray = new Float32Array(particleCount * 3);
    const cBlue = new THREE.Color(0x4285ff);
    const cViolet = new THREE.Color(0x8855ff);
    const cWhite = new THREE.Color(0xd9e3ff);

    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + Math.random() * 8.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      posArray[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      posArray[i * 3 + 1] = (Math.random() - 0.5) * 9;
      posArray[i * 3 + 2] = r * Math.cos(phi) - 2.2;

      const pick = i % 5 === 0 ? cWhite : i % 2 === 0 ? cBlue : cViolet;
      colArray[i * 3] = pick.r;
      colArray[i * 3 + 1] = pick.g;
      colArray[i * 3 + 2] = pick.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colArray, 3));
    const glowTex = createGlowTexture(THREE);
    const pMat = new THREE.PointsMaterial({
      size: 0.14,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // 8. Subtle floating technology symbol sprites (HTML, CSS, JS, code)
    const symbolSpecs = [
      { label: 'HTML', color: 'rgba(66, 133, 255, 0.55)', x: -2.9, y: 1.85, z: -0.6, phase: 0.2 },
      { label: 'CSS', color: 'rgba(136, 85, 255, 0.55)', x: 2.85, y: 1.55, z: -0.3, phase: 1.7 },
      { label: 'JS', color: 'rgba(66, 133, 255, 0.55)', x: -2.45, y: -1.75, z: 0.4, phase: 3.1 },
      { label: '</>', color: 'rgba(136, 85, 255, 0.52)', x: 2.55, y: -1.65, z: -0.4, phase: 4.5 },
    ];

    const symbolSprites = symbolSpecs.map((spec) => {
      const tex = createSymbolSpriteTexture(THREE, spec.label, spec.color);
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(spec.x, spec.y, spec.z);
      sprite.scale.set(0.95, 0.43, 1);
      sprite.userData = { baseY: spec.y, phase: spec.phase };
      heroRig.add(sprite);
      return sprite;
    });

    // Pre-allocated math helpers (zero GC inside animation loop)
    const _dummy = new THREE.Object3D();
    const _pos = new THREE.Vector3();
    const _euler = new THREE.Euler();
    const _quat = new THREE.Quaternion();

    function updateSatellites(elapsed) {
      for (let i = 0; i < satCount; i++) {
        const s = satData[i];
        const a = s.angle + elapsed * s.speed;
        _pos.set(Math.cos(a) * s.radius, Math.sin(a) * s.radius, 0);
        _euler.set(s.tiltX, s.tiltY, 0);
        _quat.setFromEuler(_euler);
        _pos.applyQuaternion(_quat);
        _dummy.position.copy(_pos);
        _dummy.rotation.set(elapsed * 0.7 + i, elapsed * 0.5, 0);
        _dummy.scale.setScalar(s.scale);
        _dummy.updateMatrix();
        satMesh.setMatrixAt(i, _dummy.matrix);
      }
      satMesh.instanceMatrix.needsUpdate = true;
    }

    // Mouse parallax state
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    const onPointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Resize handling
    const handleResize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      applyResponsiveRigOffset(w);
      if (prefersReducedMotion) renderer.render(scene, camera);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Visibility & offscreen pausing
    let isTabVisible = !document.hidden;
    let isHeroInView = true;
    let contextLost = false;
    let frameId = 0;

    document.addEventListener('visibilitychange', () => {
      isTabVisible = !document.hidden;
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          isHeroInView = entries[0] ? entries[0].isIntersecting : true;
        },
        { threshold: 0.02 }
      );
      io.observe(container);
    }

    renderer.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      contextLost = true;
    });
    renderer.domElement.addEventListener('webglcontextrestored', () => {
      contextLost = false;
    });

    function afterDraw(cb) {
      const gl = renderer.getContext();
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    // Initial deterministic pose
    updateSatellites(0);
    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return;
    }

    if (!isSoftwareGl && typeof renderer.compile === 'function') {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let elapsed = 0;

    function tick() {
      const delta = Math.min(clock.getDelta(), 0.05);
      if (isTabVisible && isHeroInView && !contextLost) {
        elapsed += delta;

        // Smooth exponential damping for mouse parallax
        const damp = 1 - Math.exp(-3.2 * delta);
        pointer.x += (pointer.targetX - pointer.x) * damp;
        pointer.y += (pointer.targetY - pointer.y) * damp;

        coreGroup.rotation.y = elapsed * 0.19 + pointer.x * 0.35;
        coreGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.12 - pointer.y * 0.22;

        cageLines.rotation.y = -elapsed * 0.11;
        cageLines.rotation.z = elapsed * 0.06;

        ringMeshes[0].rotation.z = 0.1 + elapsed * 0.16;
        ringMeshes[1].rotation.x = -0.78 + elapsed * 0.12;
        ringMeshes[2].rotation.y = -0.82 - elapsed * 0.09;

        updateSatellites(elapsed);

        symbolSprites.forEach((sp) => {
          sp.position.y = sp.userData.baseY + Math.sin(elapsed * 0.9 + sp.userData.phase) * 0.14;
        });

        particles.rotation.y = elapsed * 0.022 + pointer.x * 0.08;
        particles.rotation.x = pointer.y * 0.05;

        // Subtle emissive breath on core
        coreMat.emissiveIntensity = 0.42 + Math.sin(elapsed * 1.4) * 0.12;

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    frameId = requestAnimationFrame(tick);

    window.addEventListener('beforeunload', () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', handleResize);
      coreGeo.dispose();
      coreMat.dispose();
      innerShellGeo.dispose();
      innerShellMat.dispose();
      latticeGeo.dispose();
      latticeMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringMeshes.forEach((m) => {
        m.geometry.dispose();
        m.material.dispose();
      });
      satGeo.dispose();
      satMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      glowTex.dispose();
      symbolSprites.forEach((s) => {
        if (s.material.map) s.material.map.dispose();
        s.material.dispose();
      });
      envTarget.dispose();
      renderer.dispose();
    });
  }

  bootThreeScene();
})();
