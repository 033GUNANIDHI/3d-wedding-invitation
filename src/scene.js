import * as THREE from 'three';
import {
  createCrestTexture,
  createGlowTexture,
  createKolamTexture,
  createOrnateDoorTexture,
  createPetalTexture,
  createPillarsBumpTexture,
  createStoneFloorTexture
} from './textures.js';
import { INVITATION_CONFIG } from './config.js';

export class WeddingScene {
  constructor(container) {
    this.container = container;
    this.width = container.clientWidth || window.innerWidth;
    this.height = container.clientHeight || window.innerHeight;

    this.scrollTarget = 0;
    this.scrollCurrent = 0;
    this.pointer = new THREE.Vector2(0, 0);
    this.pointerSmooth = new THREE.Vector2(0, 0);

    this.flames = [];
    this.pointLightsToFlicker = [];
    this.swayingBells = [];
    this.floatingDiyas = [];
    this.skyLanterns = [];
    this.fireworks = [];
    this.fireworkTimer = 0.8;

    this.doorLeftPivot = null;
    this.doorRightPivot = null;
    this.ringsGroup = null;
    this.orbitRing = null;
    this.crestMesh = null;
    this.petalsInstanced = null;
    this.petalData = [];
    this.dustPoints = null;

    this._posVec = new THREE.Vector3();
    this._tgtVec = new THREE.Vector3();
    this._dummy = new THREE.Object3D();
    this._marigoldMatrices = [];
    this._jasmineMatrices = [];
    this.isLowPower = false;

    this.initRenderer();
    this.initTexturesAndMaterials();
    this.initSkyAndLighting();
    this.buildWorld();
    this.initParticlesAndLanterns();
    this.initCameraCurves();

    this.onResize = this.handleResize.bind(this);
    window.addEventListener('resize', this.onResize);
  }

  getTargetPixelRatio() {
    const dpr = window.devicePixelRatio || 1;
    if (this.isLowPower) return 1.0;
    // Keep desktop rendering sharp without 4x pixel explosion on high-DPI laptops
    return this.width > 1500 ? Math.min(dpr, 1.25) : Math.min(dpr, 1.5);
  }

  initRenderer() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0c0818');
    this.scene.fog = new THREE.FogExp2('#150c22', 0.0175);

    this.isPortrait = this.width / Math.max(1, this.height) < 0.95;
    this.camera = new THREE.PerspectiveCamera(48, this.width / this.height, 0.2, 180);
    this.updateCameraProjection();
    this.camera.position.set(0, 3.1, 27.5);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false
    });

    // Detect software WebGL renderers (e.g., SwiftShader / embedded browsers)
    try {
      const gl = this.renderer.getContext();
      const dbg = gl && gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        const rendererStr = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
        if (/swiftshader|llvmpipe|software/i.test(rendererStr)) {
          this.isLowPower = true;
        }
      }
    } catch {
      // ignore detection failures
    }

    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(this.getTargetPixelRatio());
    this.renderer.shadowMap.enabled = false;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.container.appendChild(this.renderer.domElement);
  }

  initTexturesAndMaterials() {
    this.glowTex = createGlowTexture('rgba(255,244,195,1)', 'rgba(255,175,65,0.52)');
    this.warmGlowTex = createGlowTexture('rgba(255,220,145,1)', 'rgba(255,120,30,0.45)');
    this.stoneTex = createStoneFloorTexture();
    this.pillarBump = createPillarsBumpTexture();
    this.kolamTex = createKolamTexture();
    this.petalTex = createPetalTexture();
    this.crestTex = createCrestTexture(
      INVITATION_CONFIG.monogram,
      `${INVITATION_CONFIG.groomTamil}  &  ${INVITATION_CONFIG.brideTamil}`
    );

    this.matStone = new THREE.MeshStandardMaterial({
      map: this.stoneTex,
      roughness: 0.78,
      metalness: 0.08
    });

    this.matSandstone = new THREE.MeshStandardMaterial({
      color: '#6b3e33',
      roughness: 0.72,
      metalness: 0.1,
      bumpMap: this.pillarBump,
      bumpScale: 0.06
    });

    this.matDarkMaroon = new THREE.MeshStandardMaterial({
      color: '#460d18',
      roughness: 0.56,
      metalness: 0.18
    });

    this.matGold = new THREE.MeshStandardMaterial({
      color: '#e6b852',
      roughness: 0.24,
      metalness: 0.9,
      emissive: '#3e2706',
      emissiveIntensity: 0.25
    });

    this.matBrass = new THREE.MeshStandardMaterial({
      color: '#cf9b3c',
      roughness: 0.3,
      metalness: 0.85,
      emissive: '#2c1904',
      emissiveIntensity: 0.2
    });

    this.matDiamond = new THREE.MeshStandardMaterial({
      color: '#fffdf7',
      roughness: 0.04,
      metalness: 0.92,
      emissive: '#fff0c4',
      emissiveIntensity: 0.95
    });

    this.matWater = new THREE.MeshStandardMaterial({
      color: '#0e1932',
      roughness: 0.1,
      metalness: 0.88,
      emissive: '#0c1026',
      emissiveIntensity: 0.3
    });

    this.matMarigold = new THREE.MeshStandardMaterial({
      color: '#ff961c',
      roughness: 0.68,
      emissive: '#4d1f00',
      emissiveIntensity: 0.2
    });

    this.matJasmine = new THREE.MeshStandardMaterial({
      color: '#fff4df',
      roughness: 0.6,
      emissive: '#382a18',
      emissiveIntensity: 0.2
    });

    this.matMangoLeaf = new THREE.MeshStandardMaterial({
      color: '#1f6a34',
      roughness: 0.62,
      side: THREE.DoubleSide
    });

    // Shared geometries & materials for lamps and floating diyas
    this.geoFlameTall = new THREE.ConeGeometry(0.06, 0.22, 8);
    this.matFlameTall = new THREE.MeshBasicMaterial({ color: '#ffdf78' });
    this.geoDiyaBowl = new THREE.CylinderGeometry(0.18, 0.08, 0.09, 10);
    this.geoDiyaFlame = new THREE.ConeGeometry(0.045, 0.14, 7);
    this.matDiyaFlame = new THREE.MeshBasicMaterial({ color: '#ffe585' });
    this.matWarmHalo = new THREE.SpriteMaterial({
      map: this.warmGlowTex,
      color: '#ffba42',
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.matLanternGlow = new THREE.SpriteMaterial({
      map: this.warmGlowTex,
      color: '#ffae42',
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.matUplightGlow = new THREE.SpriteMaterial({
      map: this.warmGlowTex,
      color: '#ffb44f',
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.matBulbGlow = new THREE.SpriteMaterial({
      map: this.warmGlowTex,
      color: '#ffd27d',
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.matChandelierGlow = new THREE.SpriteMaterial({
      map: this.warmGlowTex,
      color: '#ffe092',
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.geoGarlandBead = new THREE.SphereGeometry(0.14, 7, 7);
  }

  initSkyAndLighting() {
    // Sky dome gradient shader
    const skyGeo = new THREE.SphereGeometry(140, 32, 24);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color('#060512') },
        midColor: { value: new THREE.Color('#190d2e') },
        horizonColor: { value: new THREE.Color('#3b1a30') }
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = mix(horizonColor, midColor, smoothstep(-0.08, 0.28, h));
          col = mix(col, topColor, smoothstep(0.24, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skyMesh);

    // Twinkling stars
    const starCount = this.isLowPower ? 450 : 750;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 75 + Math.random() * 52;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.48;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = 6 + r * Math.cos(phi);
      starPos[i * 3 + 2] = -10 + r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.72,
      map: this.glowTex,
      color: '#fff1d1',
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this.stars = new THREE.Points(starGeo, starMat);
    this.scene.add(this.stars);

    // Glowing moon high behind the palace
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(2.8, 24, 24),
      new THREE.MeshBasicMaterial({
        color: '#f7e5be',
        transparent: true,
        opacity: 0.88
      })
    );
    moon.position.set(16, 26, -78);
    this.scene.add(moon);

    const moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: '#ffdca0',
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    moonHalo.position.copy(moon.position);
    moonHalo.scale.set(19, 19, 1);
    this.scene.add(moonHalo);

    // Base lighting
    const hemi = new THREE.HemisphereLight('#8d7bc9', '#4a1c19', 0.62);
    this.scene.add(hemi);

    const moonDir = new THREE.DirectionalLight('#b9c6ff', 0.55);
    moonDir.position.set(15, 32, -20);
    this.scene.add(moonDir);

    const warmFront = new THREE.DirectionalLight('#ffd08a', 0.52);
    warmFront.position.set(-10, 14, 28);
    this.scene.add(warmFront);
  }

  buildWorld() {
    // Ground floor plane
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(110, 130), this.matStone);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, 0, -14);
    this.scene.add(ground);

    this.buildApproachWalkway();
    this.buildRoyalGateAndDoors();
    this.buildReflectionColonnade();
    this.buildSacredMandapam();
    this.buildLotusPondCourtyard();
    this.buildGrandPalaceFacade();
    this.flushGarlandInstances();
  }

  flushGarlandInstances() {
    if (this._marigoldMatrices.length > 0) {
      const mInst = new THREE.InstancedMesh(
        this.geoGarlandBead,
        this.matMarigold,
        this._marigoldMatrices.length
      );
      this._marigoldMatrices.forEach((mat, i) => mInst.setMatrixAt(i, mat));
      mInst.instanceMatrix.needsUpdate = true;
      this.scene.add(mInst);
    }
    if (this._jasmineMatrices.length > 0) {
      const jInst = new THREE.InstancedMesh(
        this.geoGarlandBead,
        this.matJasmine,
        this._jasmineMatrices.length
      );
      this._jasmineMatrices.forEach((mat, i) => jInst.setMatrixAt(i, mat));
      jInst.instanceMatrix.needsUpdate = true;
      this.scene.add(jInst);
    }
    this._marigoldMatrices = [];
    this._jasmineMatrices = [];
  }

  createKuthuVilakku(x, z, scale = 1) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.scale.setScalar(scale);

    // Base
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 0.18, 16), this.matBrass);
    base.position.y = 0.09;
    group.add(base);

    // Tapered stem with decorative nodes
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.11, 1.85, 12), this.matGold);
    stem.position.y = 1.05;
    group.add(stem);

    [0.55, 1.05, 1.55].forEach((y) => {
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), this.matBrass);
      node.scale.set(1.2, 0.65, 1.2);
      node.position.y = y;
      group.add(node);
    });

    // Oil bowl (Agal)
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.14, 0.18, 16), this.matGold);
    bowl.position.y = 2.02;
    group.add(bowl);

    // Top kalasam spire
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.45, 12), this.matGold);
    spire.position.y = 2.34;
    group.add(spire);

    // 5 wicks / flames
    const wickOffsets = [
      [0.34, 0],
      [-0.34, 0],
      [0, 0.34],
      [0, -0.34]
    ];
    wickOffsets.forEach(([ox, oz]) => {
      const flame = new THREE.Mesh(this.geoFlameTall, this.matFlameTall);
      flame.position.set(ox, 2.2, oz);
      group.add(flame);

      const halo = new THREE.Sprite(this.matWarmHalo);
      halo.position.set(ox, 2.24, oz);
      halo.scale.set(0.95, 0.95, 1);
      group.add(halo);
      this.flames.push({ mesh: flame, sprite: halo, phase: Math.random() * 10 });
    });

    this.scene.add(group);
    return group;
  }

  createGarlandSwag(start, end, sag = 0.55, count = 11, withJasmine = true) {
    const curve = new THREE.QuadraticBezierCurve3(
      start,
      new THREE.Vector3(
        (start.x + end.x) / 2,
        Math.min(start.y, end.y) - sag,
        (start.z + end.z) / 2
      ),
      end
    );
    const dummy = this._dummy;
    for (let i = 0; i <= count; i++) {
      const p = curve.getPoint(i / count);
      dummy.position.copy(p);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(0.88 + Math.sin(i * 1.4) * 0.16);
      dummy.updateMatrix();
      const targetList = withJasmine && i % 3 === 1 ? this._jasmineMatrices : this._marigoldMatrices;
      targetList.push(dummy.matrix.clone());
    }
  }

  createCarvedPillar(x, z, height = 7.0, scale = 1) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.set(scale, 1, scale);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.55, 1.15), this.matDarkMaroon);
    plinth.position.y = 0.275;
    g.add(plinth);

    const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.22, 0.98), this.matGold);
    baseTrim.position.y = 0.66;
    g.add(baseTrim);

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.42, height - 1.9, 12),
      this.matSandstone
    );
    shaft.position.y = 0.77 + (height - 1.9) / 2;
    g.add(shaft);

    // Mid decorative gold ring
    [height * 0.36, height * 0.72].forEach((ry) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 8, 16), this.matGold);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = ry;
      g.add(ring);
    });

    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.32, 0.96), this.matGold);
    neck.position.y = height - 0.95;
    g.add(neck);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.55, 1.38), this.matDarkMaroon);
    cap.position.y = height - 0.5;
    g.add(cap);

    const capTrim = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.14, 1.48), this.matGold);
    capTrim.position.y = height - 0.16;
    g.add(capTrim);

    this.scene.add(g);
    return g;
  }

  createHangingBell(x, y, z, scale = 1) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);
    pivot.scale.setScalar(scale);

    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.9, 6), this.matGold);
    chain.position.y = -0.45;
    pivot.add(chain);

    const bell = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.38, 14), this.matGold);
    bell.position.y = -1.04;
    pivot.add(bell);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 14), this.matBrass);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -1.22;
    pivot.add(rim);

    const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), this.matBrass);
    clapper.position.y = -1.28;
    pivot.add(clapper);

    this.scene.add(pivot);
    this.swayingBells.push({ pivot, phase: Math.random() * Math.PI * 2 });
    return pivot;
  }

  buildApproachWalkway() {
    // Royal carpet runner leading to the gates
    const carpet = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.05, 19),
      new THREE.MeshStandardMaterial({ color: '#6c101d', roughness: 0.92 })
    );
    carpet.position.set(0, 0.025, 22);
    this.scene.add(carpet);

    // Gold runner borders
    [-2.12, 2.12].forEach((bx) => {
      const border = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 19), this.matGold);
      border.position.set(bx, 0.03, 22);
      this.scene.add(border);
    });

    // Twin pairs of Kuthu Vilakku lamps
    this.createKuthuVilakku(-3.65, 16.0, 1.08);
    this.createKuthuVilakku(3.65, 16.0, 1.08);
    this.createKuthuVilakku(-3.95, 22.8, 0.95);
    this.createKuthuVilakku(3.95, 22.8, 0.95);

    // Warm approach lamp glow (single centered PointLight for better GPU performance)
    const l1 = new THREE.PointLight('#ffa245', 8.2, 20, 1.35);
    l1.position.set(0, 3.0, 16.4);
    this.scene.add(l1);
    this.pointLightsToFlicker.push({ light: l1, base: 8.2, phase: 1.2 });

    // Side low sandstone balustrades & marigold swags
    [-5.2, 5.2].forEach((bx) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.72, 18), this.matDarkMaroon);
      wall.position.set(bx, 0.36, 21.5);
      this.scene.add(wall);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.14, 18), this.matGold);
      cap.position.set(bx, 0.76, 21.5);
      this.scene.add(cap);

      for (let z = 14; z <= 28; z += 4.5) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 1.6, 10), this.matGold);
        post.position.set(bx, 1.15, z);
        this.scene.add(post);

        const bulb = new THREE.Sprite(this.matBulbGlow);
        bulb.position.set(bx, 2.05, z);
        bulb.scale.set(0.9, 0.9, 1);
        this.scene.add(bulb);

        if (z < 27) {
          this.createGarlandSwag(
            new THREE.Vector3(bx, 1.85, z),
            new THREE.Vector3(bx, 1.85, z + 4.5),
            0.55,
            9
          );
        }
      }
    });
  }

  buildRoyalGateAndDoors() {
    // Side wing walls framing the grand entrance so opening doors truly feel like entering!
    [-8.5, 8.5].forEach((wx) => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(9.6, 7.6, 1.15), this.matDarkMaroon);
      wing.position.set(wx, 3.8, 12);
      this.scene.add(wing);

      const trimTop = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.35, 1.35), this.matGold);
      trimTop.position.set(wx, 7.75, 12);
      this.scene.add(trimTop);

      const trimMid = new THREE.Mesh(new THREE.BoxGeometry(9.7, 0.2, 1.3), this.matGold);
      trimMid.position.set(wx, 3.6, 12);
      this.scene.add(trimMid);

      // Decorative wall sconces
      const sx = wx > 0 ? 5.8 : -5.8;
      const sconce = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.warmGlowTex,
          color: '#ffbe55',
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      sconce.position.set(sx, 4.4, 12.85);
      sconce.scale.set(2.2, 2.2, 1);
      this.scene.add(sconce);
    });

    // Main gateway pillars
    this.createCarvedPillar(-3.75, 12, 7.8, 1.25);
    this.createCarvedPillar(3.75, 12, 7.8, 1.25);

    // Sculpted lintel & gopuram crown
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(9.8, 1.15, 1.7), this.matDarkMaroon);
    lintel.position.set(0, 7.2, 12);
    this.scene.add(lintel);

    const lintelGold = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.28, 1.85), this.matGold);
    lintelGold.position.set(0, 6.62, 12);
    this.scene.add(lintelGold);

    const tier2 = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.2, 1.45), this.matSandstone);
    tier2.position.set(0, 8.35, 12);
    this.scene.add(tier2);

    const tier2Gold = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.24, 1.6), this.matGold);
    tier2Gold.position.set(0, 7.78, 12);
    this.scene.add(tier2Gold);

    // Central golden curved dome arch crown
    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(2.3, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
      this.matGold
    );
    crown.scale.set(1.2, 0.9, 0.55);
    crown.position.set(0, 8.92, 12);
    this.scene.add(crown);

    // Kalasam finials
    [-2.4, 0, 2.4].forEach((kx, i) => {
      const kh = i === 1 ? 1.25 : 0.78;
      const ky = i === 1 ? 11.45 : 9.35;
      const kalasam = new THREE.Mesh(new THREE.ConeGeometry(i === 1 ? 0.26 : 0.16, kh, 12), this.matGold);
      kalasam.position.set(kx, ky, 12);
      this.scene.add(kalasam);
    });

    // Ornate Mango Leaf & Marigold Thoranam hanging across doorway top
    this.createGarlandSwag(
      new THREE.Vector3(-3.0, 6.38, 12.68),
      new THREE.Vector3(3.0, 6.38, 12.68),
      0.65,
      15,
      true
    );
    for (let x = -2.6; x <= 2.6; x += 0.48) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.55, 4), this.matMangoLeaf);
      leaf.rotation.x = Math.PI;
      leaf.scale.set(1, 1, 0.2);
      leaf.position.set(x, 6.08 - Math.cos((x / 3) * 1.4) * 0.18, 12.68);
      this.scene.add(leaf);
    }

    // Twin hanging brass temple bells
    this.createHangingBell(-2.45, 6.42, 12.45, 0.9);
    this.createHangingBell(2.45, 6.42, 12.45, 0.9);

    // Double Doors on left & right hinges (width 3.0 each, meeting at x = 0)
    const doorGeo = new THREE.BoxGeometry(3.05, 6.45, 0.22);
    const leftTex = createOrnateDoorTexture(false);
    const rightTex = createOrnateDoorTexture(true);

    const leftMat = new THREE.MeshStandardMaterial({
      map: leftTex,
      roughness: 0.42,
      metalness: 0.35
    });
    const rightMat = new THREE.MeshStandardMaterial({
      map: rightTex,
      roughness: 0.42,
      metalness: 0.35
    });

    this.doorLeftPivot = new THREE.Group();
    this.doorLeftPivot.position.set(-3.05, 0, 12.0);
    const leftDoor = new THREE.Mesh(doorGeo, leftMat);
    leftDoor.position.set(1.525, 3.225, 0);
    this.doorLeftPivot.add(leftDoor);
    this.scene.add(this.doorLeftPivot);

    this.doorRightPivot = new THREE.Group();
    this.doorRightPivot.position.set(3.05, 0, 12.0);
    const rightDoor = new THREE.Mesh(doorGeo, rightMat);
    rightDoor.position.set(-1.525, 3.225, 0);
    this.doorRightPivot.add(rightDoor);
    this.scene.add(this.doorRightPivot);

    // Warm golden glow radiating right behind the doors (also softly washes the colonnade)
    const gateGlow = new THREE.PointLight('#ffbb5e', 10.5, 28, 1.3);
    gateGlow.position.set(0, 4.2, 6.2);
    this.scene.add(gateGlow);
    this.pointLightsToFlicker.push({ light: gateGlow, base: 10.5, phase: 2.0 });
  }

  buildReflectionColonnade() {
    // Shallow reflection channel down the center
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 17.5), this.matWater);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, 0.04, 1.2);
    this.scene.add(pool);

    // Gold water curbs
    [-1.88, 1.88].forEach((cx) => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 17.5), this.matGold);
      curb.position.set(cx, 0.07, 1.2);
      this.scene.add(curb);
    });

    // Floating glowing brass diyas along the channel
    for (let z = 8.4; z >= -6.2; z -= 2.4) {
      this.createFloatingDiya(-1.2, z, 0.06);
      this.createFloatingDiya(1.2, z - 0.6, 0.06);
    }

    // Symmetrical colonnade pillars lining the avenue
    const pillarZ = [8, 3, -2, -7];
    pillarZ.forEach((z, idx) => {
      this.createCarvedPillar(-4.75, z, 7.0, 1.0);
      this.createCarvedPillar(4.75, z, 7.0, 1.0);

      // Warm uplight sprite at each pillar base
      [-4.1, 4.1].forEach((lx) => {
        const uplight = new THREE.Sprite(this.matUplightGlow);
        uplight.position.set(lx, 1.1, z);
        uplight.scale.set(2.2, 2.2, 1);
        this.scene.add(uplight);
      });

      //Overhead garland arch across avenue
      if (idx % 2 === 0) {
        this.createGarlandSwag(
          new THREE.Vector3(-4.5, 6.4, z),
          new THREE.Vector3(4.5, 6.4, z),
          0.95,
          19,
          true
        );
      }

      // Side connecting garlands
      if (idx < pillarZ.length - 1) {
        const nz = pillarZ[idx + 1];
        this.createGarlandSwag(
          new THREE.Vector3(-4.75, 5.9, z),
          new THREE.Vector3(-4.75, 5.9, nz),
          0.75,
          11
        );
        this.createGarlandSwag(
          new THREE.Vector3(4.75, 5.9, z),
          new THREE.Vector3(4.75, 5.9, nz),
          0.75,
          11
        );
      }
    });

  }

  createFloatingDiya(x, z, y = 0.06) {
    const g = new THREE.Group();
    g.position.set(x, y, z);

    const bowl = new THREE.Mesh(this.geoDiyaBowl, this.matBrass);
    g.add(bowl);

    const flame = new THREE.Mesh(this.geoDiyaFlame, this.matDiyaFlame);
    flame.position.y = 0.1;
    g.add(flame);

    const sprite = new THREE.Sprite(this.matWarmHalo);
    sprite.position.y = 0.12;
    sprite.scale.set(0.82, 0.82, 1);
    g.add(sprite);

    this.scene.add(g);
    this.floatingDiyas.push({ group: g, baseY: y, phase: Math.random() * Math.PI * 2 });
    this.flames.push({ mesh: flame, sprite, phase: Math.random() * 10 });
  }

  buildSacredMandapam() {
    const cz = -16;

    // Stepped octagonal/round dais
    const step1 = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.5, 0.22, 32), this.matDarkMaroon);
    step1.position.set(0, 0.11, cz);
    this.scene.add(step1);

    const step1Rim = new THREE.Mesh(new THREE.TorusGeometry(6.25, 0.06, 8, 48), this.matGold);
    step1Rim.rotation.x = Math.PI / 2;
    step1Rim.position.set(0, 0.22, cz);
    this.scene.add(step1Rim);

    const step2 = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.4, 0.2, 32), this.matSandstone);
    step2.position.set(0, 0.32, cz);
    this.scene.add(step2);

    // Ornate South Indian Kolam / Rangoli center medallion
    const kolam = new THREE.Mesh(
      new THREE.CircleGeometry(4.95, 48),
      new THREE.MeshStandardMaterial({
        map: this.kolamTex,
        roughness: 0.62,
        metalness: 0.18
      })
    );
    kolam.rotation.x = -Math.PI / 2;
    kolam.position.set(0, 0.43, cz);
    this.scene.add(kolam);

    // 4 spacious corner pillars (clear of camera orbit path!)
    const corners = [
      [-5.1, cz + 5.1],
      [5.1, cz + 5.1],
      [-5.1, cz - 5.1],
      [5.1, cz - 5.1]
    ];
    corners.forEach(([px, pz]) => {
      this.createCarvedPillar(px, pz, 7.6, 1.15);
      this.createKuthuVilakku(px * 0.78, cz + (pz - cz) * 0.78, 0.85);
    });

    // Overhead beam ring & marigold swags
    const beamRing = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.5, 11.4), this.matDarkMaroon);
    beamRing.position.set(0, 7.65, cz);
    this.scene.add(beamRing);

    const beamGold = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.2, 11.8), this.matGold);
    beamGold.position.set(0, 7.36, cz);
    this.scene.add(beamGold);

    // Garlands between all 4 corners
    for (let i = 0; i < 4; i++) {
      const [x1, z1] = corners[i];
      const next = [corners[1], corners[3], corners[0], corners[2]][i];
      this.createGarlandSwag(
        new THREE.Vector3(x1, 6.85, z1),
        new THREE.Vector3(next[0], 6.85, next[1]),
        0.85,
        18,
        true
      );
    }

    // Grand ribbed gold dome
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(5.6, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({
        color: '#5a1220',
        roughness: 0.42,
        metalness: 0.35
      })
    );
    dome.scale.set(1, 0.72, 1);
    dome.position.set(0, 7.85, cz);
    this.scene.add(dome);

    for (let r = 0; r < 8; r++) {
      const rib = new THREE.Mesh(
        new THREE.TorusGeometry(5.63, 0.09, 8, 28, Math.PI),
        this.matGold
      );
      rib.scale.set(1, 0.72, 1);
      rib.rotation.y = (r * Math.PI) / 4;
      rib.position.set(0, 7.85, cz);
      this.scene.add(rib);
    }

    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.8, 14), this.matGold);
    finial.position.set(0, 12.6, cz);
    this.scene.add(finial);

    // Soft volumetric light beam cone onto the wedding rings
    const beamCone = new THREE.Mesh(
      new THREE.ConeGeometry(4.2, 7.4, 32, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#ffd782',
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    beamCone.position.set(0, 4.0, cz);
    this.scene.add(beamCone);

    // Central lotus pedestal
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.5, 0.68, 20), this.matDarkMaroon);
    pedestal.position.set(0, 0.76, cz);
    this.scene.add(pedestal);

    const pedGold = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.06, 8, 28), this.matGold);
    pedGold.rotation.x = Math.PI / 2;
    pedGold.position.set(0, 1.1, cz);
    this.scene.add(pedGold);

    // Lotus petals around pedestal top
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const p = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 10, 8),
        new THREE.MeshStandardMaterial({ color: '#e67892', roughness: 0.55 })
      );
      p.scale.set(0.75, 0.35, 1.7);
      p.position.set(Math.cos(a) * 1.12, 1.12, cz + Math.sin(a) * 1.12);
      p.rotation.y = -a + Math.PI / 2;
      p.rotation.x = -0.35;
      this.scene.add(p);
    }

    // Hero Centerpiece: Interlocked 3D Golden Wedding Rings + Diamond Solitaire
    this.ringsGroup = new THREE.Group();
    this.ringsGroup.position.set(0, 3.05, cz);

    const ringGeo = new THREE.TorusGeometry(0.88, 0.125, 24, 64);
    const ring1 = new THREE.Mesh(ringGeo, this.matGold);
    ring1.position.set(-0.42, 0.08, 0);
    ring1.rotation.set(0.25, 0.35, 0);
    this.ringsGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, this.matGold);
    ring2.position.set(0.42, -0.06, 0.12);
    ring2.rotation.set(-0.32, -0.45, 0.9);
    this.ringsGroup.add(ring2);

    // Sparkling diamond solitaire mounted on ring1
    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), this.matDiamond);
    diamond.position.set(-0.42, 1.05, 0.24);
    diamond.rotation.set(0.3, 0.6, 0.2);
    this.ringsGroup.add(diamond);

    const diamondGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: '#fff6d6',
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    diamondGlow.position.copy(diamond.position);
    diamondGlow.scale.set(1.5, 1.5, 1);
    this.ringsGroup.add(diamondGlow);

    // Delicate orbiting stardust halo around rings
    const orbitPts = [];
    for (let i = 0; i < 64; i++) {
      const a = (i * Math.PI * 2) / 64;
      orbitPts.push(new THREE.Vector3(Math.cos(a) * 1.75, Math.sin(i * 0.5) * 0.12, Math.sin(a) * 1.75));
    }
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPts);
    this.orbitRing = new THREE.Points(
      orbitGeo,
      new THREE.PointsMaterial({
        color: '#ffe38d',
        size: 0.18,
        map: this.glowTex,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.ringsGroup.add(this.orbitRing);
    this.scene.add(this.ringsGroup);

    // Strong warm spotlight-like point light illuminating the Mandapam
    const sanctuaryLight = new THREE.PointLight('#ffcb78', 11.5, 24, 1.25);
    sanctuaryLight.position.set(0, 5.2, cz);
    this.scene.add(sanctuaryLight);
    this.pointLightsToFlicker.push({ light: sanctuaryLight, base: 11.5, phase: 0.4 });
  }

  buildLotusPondCourtyard() {
    const cz = -30.5;

    // Broad reflective pond
    const pond = new THREE.Mesh(new THREE.PlaneGeometry(24, 14), this.matWater);
    pond.rotation.x = -Math.PI / 2;
    pond.position.set(0, 0.05, cz);
    this.scene.add(pond);

    // Pond perimeter border on all 4 sides
    const curbFront = new THREE.Mesh(new THREE.BoxGeometry(24.4, 0.25, 0.4), this.matDarkMaroon);
    curbFront.position.set(0, 0.12, cz + 7.1);
    const curbBack = curbFront.clone();
    curbBack.position.set(0, 0.12, cz - 7.1);
    const curbLeft = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.25, 14.6), this.matDarkMaroon);
    curbLeft.position.set(-12.1, 0.12, cz);
    const curbRight = curbLeft.clone();
    curbRight.position.set(12.1, 0.12, cz);
    this.scene.add(curbFront, curbBack, curbLeft, curbRight);

    // Lotus flowers & lily pads
    const padMat = new THREE.MeshStandardMaterial({ color: '#1b5d36', roughness: 0.65 });
    const lotusMat = new THREE.MeshStandardMaterial({
      color: '#ff90ad',
      roughness: 0.45,
      emissive: '#3e0e1e',
      emissiveIntensity: 0.25
    });

    for (let i = 0; i < 24; i++) {
      const lx = (Math.random() - 0.5) * 19;
      const lz = cz + (Math.random() - 0.5) * 10.5;
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.45 + Math.random() * 0.25, 0.45, 0.03, 12), padMat);
      pad.position.set(lx, 0.07, lz);
      this.scene.add(pad);

      if (i % 2 === 0) {
        const flower = new THREE.Group();
        flower.position.set(lx, 0.14, lz);
        for (let p = 0; p < 7; p++) {
          const a = (p * Math.PI * 2) / 7;
          const petal = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 6), lotusMat);
          petal.position.set(Math.cos(a) * 0.12, 0.04, Math.sin(a) * 0.12);
          petal.rotation.z = -Math.cos(a) * 0.55;
          petal.rotation.x = Math.sin(a) * 0.55;
          flower.add(petal);
        }
        const center = new THREE.Mesh(
          new THREE.SphereGeometry(0.09, 8, 8),
          new THREE.MeshBasicMaterial({ color: '#ffd966' })
        );
        flower.add(center);
        this.scene.add(flower);
      }
    }

    // Floating glowing diyas on the lotus pond
    for (let i = 0; i < 18; i++) {
      this.createFloatingDiya(
        (Math.random() - 0.5) * 18,
        cz + (Math.random() - 0.5) * 10.5,
        0.08
      );
    }

    // Subtle cool-warm twilight pond bounce handled by palace/mandapam fill lights
  }

  buildGrandPalaceFacade() {
    const fz = -44;

    // Raised palace terrace
    const terrace = new THREE.Mesh(new THREE.BoxGeometry(30, 0.8, 10), this.matDarkMaroon);
    terrace.position.set(0, 0.4, fz - 1.5);
    this.scene.add(terrace);

    // Main warm illuminated palace backdrop wall
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(28, 8.6, 1.4),
      new THREE.MeshStandardMaterial({
        color: '#4e1220',
        roughness: 0.55,
        metalness: 0.2
      })
    );
    wall.position.set(0, 4.9, fz - 2.0);
    this.scene.add(wall);

    // 5 glowing golden archways across the facade (arch-shaped glow fits cleanly inside torus)
    [-9.2, -4.6, 0, 4.6, 9.2].forEach((ax, idx) => {
      const h = idx === 2 ? 6.2 : 5.2;
      const w = idx === 2 ? 3.8 : 3.2;
      const r = w / 2;
      const springY = h - 0.55;

      const archShape = new THREE.Shape();
      archShape.moveTo(-r, 0);
      archShape.lineTo(r, 0);
      archShape.lineTo(r, springY);
      archShape.absarc(0, springY, r, 0, Math.PI, false);
      archShape.closePath();

      const glowPanel = new THREE.Mesh(
        new THREE.ShapeGeometry(archShape, 24),
        new THREE.MeshBasicMaterial({
          color: idx === 2 ? '#ffd98a' : '#ffbd66',
          transparent: true,
          opacity: idx === 2 ? 0.85 : 0.68
        })
      );
      glowPanel.position.set(ax, 0.8, fz - 1.26);
      this.scene.add(glowPanel);

      const archTop = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.18, 10, 24, Math.PI),
        this.matGold
      );
      archTop.position.set(ax, 0.8 + springY, fz - 1.2);
      this.scene.add(archTop);

      const jambLeft = new THREE.Mesh(new THREE.BoxGeometry(0.24, springY, 0.24), this.matGold);
      jambLeft.position.set(ax - r, 0.8 + springY / 2, fz - 1.2);
      const jambRight = jambLeft.clone();
      jambRight.position.set(ax + r, 0.8 + springY / 2, fz - 1.2);
      this.scene.add(jambLeft, jambRight);

      // Hanging glowing chandelier inside top 3 central arches
      if (idx >= 1 && idx <= 3) {
        const chGlow = new THREE.Sprite(this.matChandelierGlow);
        chGlow.position.set(ax, 4.7, fz - 0.8);
        chGlow.scale.set(4.5, 4.5, 1);
        this.scene.add(chGlow);
      }
    });

    // Facade pillars between arches
    [-11.6, -6.9, -2.3, 2.3, 6.9, 11.6].forEach((px) => {
      this.createCarvedPillar(px, fz - 0.8, 8.6, 1.05);
    });

    // Roofline gold cornice
    const roof = new THREE.Mesh(new THREE.BoxGeometry(29.2, 0.5, 2.4), this.matGold);
    roof.position.set(0, 9.25, fz - 1.6);
    this.scene.add(roof);

    // 3 royal palace domes
    [-8.5, 0, 8.5].forEach((dx, i) => {
      const r = i === 1 ? 3.2 : 2.1;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(r, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
        this.matGold
      );
      dome.scale.set(1, 0.88, 1);
      dome.position.set(dx, 9.48, fz - 1.8);
      this.scene.add(dome);

      const kalasamH = i === 1 ? 1.5 : 1.0;
      const kalasam = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, kalasamH, 10),
        this.matGold
      );
      // Seat kalasam snugly onto the dome apex with slight overlap (no floating gap)
      kalasam.position.set(dx, 9.48 + r * 0.88 + kalasamH * 0.5 - 0.14, fz - 1.8);
      this.scene.add(kalasam);
    });

    // Floating Illuminated Royal Couple Crest for Grand Finale!
    this.crestMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(12.2, 6.1),
      new THREE.MeshBasicMaterial({
        map: this.crestTex,
        transparent: true,
        opacity: 0.95,
        depthWrite: false
      })
    );
    this.crestMesh.position.set(0, 14.2, fz + 2.8);
    this.scene.add(this.crestMesh);

    const palaceLight = new THREE.PointLight('#ffc86b', 13, 40, 1.15);
    palaceLight.position.set(0, 5.8, fz + 5.2);
    this.scene.add(palaceLight);
  }

  initParticlesAndLanterns() {
    // 1. Falling Rose & Jasmine Petals (InstancedMesh)
    const petalCount = this.isLowPower ? 90 : 150;
    const petalGeo = new THREE.PlaneGeometry(0.22, 0.28);
    const petalMat = new THREE.MeshBasicMaterial({
      map: this.petalTex,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide
    });
    this.petalsInstanced = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    const color = new THREE.Color();
    const palette = ['#f7a1b5', '#ff597b', '#ffd166', '#fff3d6', '#ff9933'];
    for (let i = 0; i < petalCount; i++) {
      color.set(palette[i % palette.length]);
      this.petalsInstanced.setColorAt(i, color);
      this.petalData.push({
        x: (Math.random() - 0.5) * 24,
        y: Math.random() * 14,
        z: 28 - Math.random() * 72,
        speedY: 0.35 + Math.random() * 0.45,
        drift: 0.25 + Math.random() * 0.4,
        rotX: Math.random() * 6,
        rotY: Math.random() * 6,
        rotZ: Math.random() * 6,
        phase: Math.random() * 10
      });
    }
    if (this.petalsInstanced.instanceColor) {
      this.petalsInstanced.instanceColor.needsUpdate = true;
    }
    this.scene.add(this.petalsInstanced);

    // 2. Ambient Golden Stardust / Fireflies
    const dustCount = this.isLowPower ? 140 : 240;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 26;
      dustPos[i * 3 + 1] = 0.6 + Math.random() * 11;
      dustPos[i * 3 + 2] = 28 - Math.random() * 76;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    this.dustPoints = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        size: 0.26,
        map: this.glowTex,
        color: '#ffe49e',
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    this.scene.add(this.dustPoints);

    // 3. Rising Glowing Paper Sky Lanterns around Lotus Pond & Palace
    const lanternBodyGeo = new THREE.CylinderGeometry(0.28, 0.22, 0.58, 10);
    const lanternMat = new THREE.MeshBasicMaterial({
      color: '#ffcf75',
      transparent: true,
      opacity: 0.88
    });
    const lanternCount = this.isLowPower ? 18 : 28;
    for (let i = 0; i < lanternCount; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(lanternBodyGeo, lanternMat);
      g.add(body);
      const glow = new THREE.Sprite(this.matLanternGlow);
      glow.scale.set(1.9, 1.9, 1);
      g.add(glow);

      const lx = (Math.random() - 0.5) * 34;
      const ly = 1.5 + Math.random() * 18;
      const lz = -22 - Math.random() * 32;
      g.position.set(lx, ly, lz);
      this.scene.add(g);
      this.skyLanterns.push({
        group: g,
        baseX: lx,
        speed: 0.35 + Math.random() * 0.45,
        phase: Math.random() * 10
      });
    }
  }

  initCameraCurves() {
    // Carefully routed 3D scroll path — zero clipping through gates, pillars, or rings!
    this.positionCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 3.1, 27.6), // 0.00 Grand Royal Gates
        new THREE.Vector3(0, 2.85, 19.8), // 0.11 Approaching opening doors
        new THREE.Vector3(0, 2.6, 10.6), // 0.22 Gliding through open doorway
        new THREE.Vector3(1.8, 2.85, 2.0), // 0.33 Colonnade curve
        new THREE.Vector3(2.8, 3.15, -10.8), // 0.44 Mandapam Hero Rings Shot
        new THREE.Vector3(3.1, 3.25, -16.0), // 0.53 Sweeping cleanly beside rings
        new THREE.Vector3(2.0, 3.4, -20.2), // 0.60 Emerging toward lotus pond
        new THREE.Vector3(-4.8, 3.6, -26.2), // 0.67 Lotus Pond & Lanterns
        new THREE.Vector3(4.6, 4.3, -31.8), // 0.77 Elevated crane across pond
        new THREE.Vector3(0.4, 5.4, -31.0), // 0.85 Illuminated Palace Hall
        new THREE.Vector3(0, 6.9, -28.0) // 1.00 Grand Finale Sky & Crest
      ],
      false,
      'catmullrom',
      0.45
    );

    this.targetCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 3.4, 12.0),
        new THREE.Vector3(0, 3.1, 9.0),
        new THREE.Vector3(0, 2.65, -7.0),
        new THREE.Vector3(0, 2.85, -15.5),
        new THREE.Vector3(0, 3.0, -16.0),
        new THREE.Vector3(-0.2, 2.9, -16.2),
        new THREE.Vector3(0, 2.1, -29.0),
        new THREE.Vector3(0.4, 1.9, -31.5),
        new THREE.Vector3(0, 4.6, -43.5),
        new THREE.Vector3(0, 5.8, -44.0),
        new THREE.Vector3(0, 12.2, -42.5)
      ],
      false,
      'catmullrom',
      0.45
    );
  }

  spawnFireworkBurst(x, y, z, colorHex = '#ffd76a', count = 36) {
    const pos = new Float32Array(count * 3);
    const vel = [];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 2.2 + Math.random() * 4.2;
      vel.push(
        new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta) * speed,
          Math.cos(phi) * speed,
          Math.sin(phi) * Math.sin(theta) * speed
        )
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.55,
      map: this.glowTex,
      color: colorHex,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const points = new THREE.Points(geo, mat);
    this.scene.add(points);
    this.fireworks.push({ points, vel, age: 0, maxAge: 2.3 });
  }

  triggerCelebrationBurst() {
    this.spawnFireworkBurst(-5.5, 13.5, -50, '#ffd978', 48);
    this.spawnFireworkBurst(5.5, 14.5, -52, '#ff9bb4', 48);
    this.spawnFireworkBurst(0, 16.5, -54, '#fff1bd', 56);
  }

  setScrollProgress(p) {
    this.scrollTarget = Math.max(0, Math.min(1, p));
  }

  setPointer(x, y) {
    this.pointer.set(x, y);
  }

  updateCameraProjection() {
    const aspect = this.width / Math.max(1, this.height);
    this.isPortrait = aspect < 0.95;
    // Widen vertical FOV gracefully on portrait phones so gates, lamps & palace stay in frame
    const fov = aspect < 1.05 ? Math.min(76, 48 / Math.pow(Math.max(0.42, aspect), 0.5)) : 48;
    this.camera.aspect = aspect;
    this.camera.fov = fov;
    this.camera.updateProjectionMatrix();
  }

  handleResize() {
    const vp = window.visualViewport;
    this.width = this.container.clientWidth || (vp ? vp.width : window.innerWidth);
    this.height = this.container.clientHeight || (vp ? vp.height : window.innerHeight);
    this.updateCameraProjection();
    this.renderer.setPixelRatio(this.getTargetPixelRatio());
    this.renderer.setSize(this.width, this.height);
  }

  update(dt, elapsed) {
    // Smooth scroll damping
    const lerpFactor = 1 - Math.exp(-5.2 * dt);
    this.scrollCurrent += (this.scrollTarget - this.scrollCurrent) * lerpFactor;
    this.pointerSmooth.lerp(this.pointer, 1 - Math.exp(-4.0 * dt));

    const t = Math.max(0, Math.min(1, this.scrollCurrent));

    // Move camera smoothly along 3D CatmullRom spline
    this.positionCurve.getPointAt(t, this._posVec);
    this.targetCurve.getPointAt(t, this._tgtVec);

    // On portrait phones, tilt look-at slightly downward so the 3D focal subject sits cleanly
    // in the upper half of the screen above the bottom glassmorphic card!
    if (this.isPortrait) {
      this._tgtVec.y -= 1.05;
      if (t < 0.14) {
        this._posVec.z += 2.2;
      }
    }

    // Subtle living parallax
    const parallaxScale = this.isPortrait ? 0.18 : 1.0;
    this._posVec.x += this.pointerSmooth.x * 0.45 * parallaxScale;
    this._posVec.y += this.pointerSmooth.y * 0.28 * parallaxScale + Math.sin(elapsed * 0.55) * 0.04;

    this.camera.position.copy(this._posVec);
    this.camera.lookAt(this._tgtVec);

    // Smoothly open Royal Double Doors as user scrolls from 0.06 → 0.21
    const doorT = Math.max(0, Math.min(1, (t - 0.05) / 0.16));
    const doorEase = 1 - Math.pow(1 - doorT, 3);
    const maxOpen = 1.92; // ~110 degrees inward
    if (this.doorLeftPivot && this.doorRightPivot) {
      this.doorLeftPivot.rotation.y = doorEase * maxOpen;
      this.doorRightPivot.rotation.y = -doorEase * maxOpen;
    }

    // Rotate golden wedding rings & orbit stardust
    if (this.ringsGroup) {
      this.ringsGroup.rotation.y = elapsed * 0.42;
      this.ringsGroup.position.y = 3.05 + Math.sin(elapsed * 1.15) * 0.14;
    }
    if (this.orbitRing) {
      this.orbitRing.rotation.y = -elapsed * 0.9;
      this.orbitRing.rotation.x = Math.sin(elapsed * 0.6) * 0.18;
    }

    // Gently float crest emblem
    if (this.crestMesh) {
      this.crestMesh.position.y = 14.2 + Math.sin(elapsed * 0.8) * 0.22;
      this.crestMesh.material.opacity = 0.28 + Math.max(0, (t - 0.62) / 0.38) * 0.72;
    }

    // Flickering flames & lights
    for (let i = 0; i < this.flames.length; i++) {
      const f = this.flames[i];
      const flick = 0.88 + Math.sin(elapsed * 9.5 + f.phase) * 0.12 + Math.cos(elapsed * 14.3 + f.phase) * 0.06;
      f.mesh.scale.set(1, flick, 1);
      f.sprite.scale.set(0.88 * flick, 0.88 * flick, 1);
    }
    for (let i = 0; i < this.pointLightsToFlicker.length; i++) {
      const item = this.pointLightsToFlicker[i];
      item.light.intensity = item.base * (0.94 + Math.sin(elapsed * 6.2 + item.phase) * 0.06);
    }

    // Swaying brass temple bells
    for (let i = 0; i < this.swayingBells.length; i++) {
      const b = this.swayingBells[i];
      b.pivot.rotation.z = Math.sin(elapsed * 1.2 + b.phase) * 0.065;
    }

    // Bobbing floating diyas
    for (let i = 0; i < this.floatingDiyas.length; i++) {
      const d = this.floatingDiyas[i];
      d.group.position.y = d.baseY + Math.sin(elapsed * 1.3 + d.phase) * 0.025;
    }

    // Falling rose & jasmine petals
    if (this.petalsInstanced) {
      const dummy = this._dummy;
      for (let i = 0; i < this.petalData.length; i++) {
        const p = this.petalData[i];
        p.y -= p.speedY * dt;
        if (p.y < 0.1) p.y = 13 + Math.random() * 2;
        const px = p.x + Math.sin(elapsed * p.drift + p.phase) * 0.65;
        dummy.position.set(px, p.y, p.z);
        dummy.rotation.set(
          p.rotX + elapsed * 0.7,
          p.rotY + elapsed * 0.9,
          p.rotZ + elapsed * 0.5
        );
        dummy.updateMatrix();
        this.petalsInstanced.setMatrixAt(i, dummy.matrix);
      }
      this.petalsInstanced.instanceMatrix.needsUpdate = true;
    }

    // Gentle rising stardust shimmer
    if (this.dustPoints) {
      this.dustPoints.rotation.y = Math.sin(elapsed * 0.08) * 0.04;
      this.dustPoints.position.y = Math.sin(elapsed * 0.4) * 0.25;
    }

    // Sky lanterns drifting upward
    for (let i = 0; i < this.skyLanterns.length; i++) {
      const l = this.skyLanterns[i];
      l.group.position.y += l.speed * dt;
      l.group.position.x = l.baseX + Math.sin(elapsed * 0.45 + l.phase) * 0.85;
      if (l.group.position.y > 23) {
        l.group.position.y = 1.4;
      }
    }

    // Subtle festive fireworks in finale section
    if (t > 0.76) {
      this.fireworkTimer -= dt;
      if (this.fireworkTimer <= 0) {
        const fx = (Math.random() - 0.5) * 20;
        const fy = 12.5 + Math.random() * 6.5;
        const fz = -50 - Math.random() * 10;
        const colors = ['#ffd86e', '#ff99b8', '#fff0be', '#ffb052'];
        this.spawnFireworkBurst(fx, fy, fz, colors[Math.floor(Math.random() * colors.length)]);
        this.fireworkTimer = 1.8 + Math.random() * 1.4;
      }
    }

    // Update active fireworks
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const fw = this.fireworks[i];
      fw.age += dt;
      const arr = fw.points.geometry.attributes.position.array;
      for (let j = 0; j < fw.vel.length; j++) {
        fw.vel[j].y -= 1.8 * dt;
        fw.vel[j].multiplyScalar(0.985);
        arr[j * 3] += fw.vel[j].x * dt;
        arr[j * 3 + 1] += fw.vel[j].y * dt;
        arr[j * 3 + 2] += fw.vel[j].z * dt;
      }
      fw.points.geometry.attributes.position.needsUpdate = true;
      fw.points.material.opacity = Math.max(0, 1 - fw.age / fw.maxAge);
      if (fw.age >= fw.maxAge) {
        this.scene.remove(fw.points);
        fw.points.geometry.dispose();
        fw.points.material.dispose();
        this.fireworks.splice(i, 1);
      }
    }

    // Shift sky horizon subtly warmer inside Mandapam & richer twilight in finale
    this.stars.rotation.y = elapsed * 0.008;

    this.renderer.render(this.scene, this.camera);
    return this.scrollCurrent;
  }

  dispose() {
    window.removeEventListener('resize', this.onResize);
    const disposedGeos = new Set();
    const disposedMats = new Set();
    this.scene.traverse((obj) => {
      if (obj.geometry && !disposedGeos.has(obj.geometry)) {
        disposedGeos.add(obj.geometry);
        obj.geometry.dispose();
      }
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          if (!disposedMats.has(m)) {
            disposedMats.add(m);
            m.dispose();
          }
        });
      }
    });
    this.renderer.dispose();
  }
}
