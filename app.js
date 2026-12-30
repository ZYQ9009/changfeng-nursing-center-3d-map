(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const app = $("app");
  const canvas = $("scene");
  const fallback = $("webglFallback");

  if (!window.THREE) {
    fallback.hidden = false;
    return;
  }

  const FLOOR_Y = 0.5;
  const ZONE_BASE_Y = 0.11;
  const IS_TOUCH = window.matchMedia("(pointer: coarse)").matches;

  const zoneData = [
    {
      id: "change",
      no: "01",
      name: "换药区",
      accent: "#8d83c2",
      accent2: "#b9afdf",
      floor: "#f1eff8",
      x: -7.48,
      z: -3.42,
      w: 3.5,
      d: 3.0,
      labelY: 2.36,
      desc: "开展各类伤口换药、拆线、创面评估等处置，严格执行无菌操作与院感要求，根据伤口情况选择合适敷料，动态随访伤口愈合情况，同步做好伤口护理、防感染指导。",
      feature: "独立换药空间，严格执行无菌操作与院感要求",
      tags: ["伤口换药", "拆线", "创面评估", "防感染指导"],
      walk: { x: -5.25, z: -2.35, yaw: -Math.PI / 2 },
      colliders: [
        [-1.62, -0.32, -1.32, -0.7],
        [0.48, 1.48, -1.32, -0.7],
        [-0.98, 0.98, -0.02, 0.74],
        [-1.6, -0.96, 0.76, 1.28],
        [0.62, 1.16, 0.62, 1.15]
      ]
    },
    {
      id: "injection",
      no: "02",
      name: "注射区",
      accent: "#5d9ac4",
      accent2: "#8fc2e4",
      floor: "#edf4fa",
      x: -7.46,
      z: -0.03,
      w: 3.34,
      d: 2.58,
      labelY: 2.28,
      desc: "承担皮下注射、肌内注射等治疗，规范执行操作前评估、核对流程，做好注射后观察，告知留观要点，保障注射安全，普及相关药物知识。",
      feature: "操作前评估、核对流程与注射后观察一体化",
      tags: ["皮下注射", "肌内注射", "操作前评估", "留观指导"],
      walk: { x: -5.18, z: -0.08, yaw: -Math.PI / 2 },
      colliders: [
        [-1.5, 0.38, -0.3, 0.62],
        [0.36, 1.62, -0.62, 0.2],
        [0.68, 1.25, 0.38, 0.92]
      ]
    },
    {
      id: "specialist",
      no: "03",
      name: "护理专科治疗室",
      accent: "#8c86c5",
      accent2: "#b9b3e0",
      floor: "#f1eff8",
      x: -7.44,
      z: 3.19,
      w: 3.34,
      d: 2.58,
      labelY: 2.32,
      desc: "开展专科护理操作，包含静脉导管维护等专科护理项目，由具备资质的护理人员操作，落实标准化专科流程，做好导管评估、并发症预防及延续性护理指导。",
      feature: "专科护士操作，覆盖导管评估、维护与延续护理",
      tags: ["静脉导管维护", "专科护理", "导管评估", "延续护理"],
      walk: { x: -5.14, z: 3.12, yaw: -Math.PI / 2 },
      colliders: [
        [-1.38, 0.46, 0.02, 0.78],
        [-1.2, -0.12, -1.34, -0.7],
        [0.2, 1.12, -1.34, -0.7],
        [-1.64, -1.02, 0.48, 1.08],
        [0.42, 0.96, 0.56, 1.08]
      ]
    },
    {
      id: "diabetes",
      no: "04",
      name: "糖尿病护理门诊",
      accent: "#4d9f9c",
      accent2: "#8bc9c4",
      floor: "#edf7f5",
      x: -3.02,
      z: 3.1,
      w: 3.0,
      d: 2.58,
      labelY: 2.28,
      desc: "由专科护士坐诊，为糖尿病患者提供血糖监测、足部筛查、胰岛素注射指导、饮食运动宣教、血糖管理方案指导，帮助患者规范管理血糖，预防糖尿病并发症。",
      feature: "专科护士坐诊，评估、指导与血糖管理方案相结合",
      tags: ["血糖监测", "足部筛查", "胰岛素指导", "饮食运动"],
      walk: { x: -3.0, z: 1.25, yaw: Math.PI },
      colliders: [
        [-0.82, 0.82, -0.94, -0.24],
        [-0.3, 0.3, -0.12, 0.38],
        [-1.34, -0.7, 0.32, 0.94],
        [0.36, 1.26, 0.28, 1.08]
      ]
    },
    {
      id: "oxygen",
      no: "05",
      name: "氧疗区",
      accent: "#d79a58",
      accent2: "#efc28d",
      floor: "#faf2e9",
      x: -3.02,
      z: -3.44,
      w: 3.52,
      d: 2.94,
      labelY: 2.36,
      desc: "提供门诊吸氧治疗服务，规范氧疗评估、氧流量调节及用氧安全管理，做好吸氧效果监测，指导患者及家属掌握氧疗相关注意事项，满足缺氧患者的短期氧疗需求。",
      feature: "规范氧疗评估、流量调节、安全管理与效果监测",
      tags: ["门诊吸氧", "氧疗评估", "流量调节", "用氧安全"],
      walk: { x: -3.0, z: -1.38, yaw: 0 },
      colliders: [
        [-1.2, 0.82, -0.7, 0.3],
        [-1.66, -0.94, -1.3, -0.66],
        [0.48, 1.6, -1.3, -0.66],
        [0.46, 1.5, 0.2, 0.94],
        [0.05, 0.64, 0.48, 1.02]
      ]
    },
    {
      id: "nebulize",
      no: "06",
      name: "雾化区",
      accent: "#568db1",
      accent2: "#91c8df",
      floor: "#edf5f9",
      x: 0.78,
      z: -3.5,
      w: 3.32,
      d: 2.68,
      labelY: 2.34,
      desc: "专为呼吸道疾病患者提供雾化吸入治疗，规范配置药液、指导正确吸入方法，观察雾化过程反应，宣教呼吸道防护、排痰、用药知识，助力气道疾病恢复。",
      feature: "规范配药、吸入指导、过程观察与呼吸道宣教",
      tags: ["雾化吸入", "规范配药", "吸入指导", "呼吸道宣教"],
      walk: { x: 0.72, z: -1.62, yaw: 0 },
      colliders: [
        [-1.34, -0.08, -1.36, -0.64],
        [0.08, 1.34, -1.36, -0.64],
        [-1.02, -0.3, -0.5, 0.12],
        [0.3, 1.02, -0.5, 0.12],
        [-1.35, -0.84, 0.56, 1.05]
      ]
    },
    {
      id: "infusion",
      no: "07",
      name: "输液区",
      accent: "#508bb7",
      accent2: "#84b5d5",
      floor: "#eef4f9",
      x: 4.62,
      z: 0.47,
      w: 6.24,
      d: 4.46,
      labelY: 2.42,
      desc: "为辖区居民提供规范静脉输液治疗，严格落实三查八对、无菌操作及输液巡视制度，密切观察患者情况，及时处置输液不良反应，抢救物品常备，保障输液安全，同步开展用药健康宣教。",
      feature: "八席输液位分两排布置，内设独立小治疗室与通畅巡视动线",
      tags: ["静脉输液", "三查八对", "输液巡视", "用药宣教"],
      walk: { x: 1.08, z: 0.45, yaw: Math.PI / 2 },
      colliders: [
        [-2.68, -1.76, -0.43, 0.53], [-1.2, -0.28, -0.43, 0.53], [0.2, 1.16, -0.43, 0.53], [1.6, 2.6, -0.43, 0.53],
        [-2.68, -1.76, 0.8, 1.76], [-1.2, -0.28, 0.8, 1.76], [0.2, 1.16, 0.8, 1.76], [1.6, 2.6, 0.8, 1.76],
        [0.35, 0.99, -1.96, -1.52], [0.99, 1.91, -2.04, -1.5], [2.22, 3.02, -2.04, -1.52], [1.4, 1.96, -1.44, -0.88]
      ]
    }
  ];

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
  } catch (error) {
    fallback.hidden = false;
    return;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.01;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const world = new THREE.Group();
  world.name = "nursing-center";
  scene.add(world);

  const orthoCamera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 120);
  orthoCamera.name = "map-camera";
  scene.add(orthoCamera);

  const fpCamera = new THREE.PerspectiveCamera(61, 1, 0.08, 90);
  fpCamera.name = "walk-camera";
  scene.add(fpCamera);

  // ---------- Lighting ----------
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xb6d1de, 1.42);
  scene.add(hemiLight);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.28);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xfff8ef, 2.55);
  keyLight.position.set(-7.5, 16, 10.5);
  keyLight.target.position.set(0, 0, 0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(IS_TOUCH ? 1024 : 2048, IS_TOUCH ? 1024 : 2048);
  keyLight.shadow.camera.left = -13;
  keyLight.shadow.camera.right = 13;
  keyLight.shadow.camera.top = 11;
  keyLight.shadow.camera.bottom = -11;
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 42;
  keyLight.shadow.bias = -0.00045;
  keyLight.shadow.normalBias = 0.035;
  keyLight.shadow.radius = 4;
  scene.add(keyLight, keyLight.target);

  const fillLight = new THREE.DirectionalLight(0xbfe0f4, 0.78);
  fillLight.position.set(10, 8, 12);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffe5cf, 0.42);
  rimLight.position.set(3, 7, -11);
  scene.add(rimLight);

  // ---------- Materials ----------
  function material(color, options) {
    return new THREE.MeshStandardMaterial(Object.assign({
      color,
      roughness: 0.74,
      metalness: 0
    }, options || {}));
  }

  const M = {
    wall: material("#f7f8f9", { roughness: 0.68 }),
    wallShade: material("#e2e8ec", { roughness: 0.76 }),
    wallTrim: material("#cfd8de", { roughness: 0.64 }),
    floorCorridor: material("#eeeae5", { roughness: 0.86 }),
    floorPath: material("#f7f5f1", { roughness: 0.9 }),
    baseSide: material("#b9dfe8", { roughness: 0.58 }),
    baseWhite: material("#f5f8fa", { roughness: 0.62 }),
    baseGlow: material("#d9edf3", { roughness: 0.54 }),
    white: material("#fafbfc", { roughness: 0.7 }),
    warmWhite: material("#f0ede8", { roughness: 0.83 }),
    wood: material("#d4ae86", { roughness: 0.78 }),
    woodLight: material("#e4c9a6", { roughness: 0.8 }),
    woodDark: material("#b58b64", { roughness: 0.78 }),
    metal: material("#bcc8d0", { roughness: 0.36, metalness: 0.62 }),
    metalDark: material("#7c909f", { roughness: 0.34, metalness: 0.68 }),
    dark: material("#4d657a", { roughness: 0.6 }),
    darkSoft: material("#697f91", { roughness: 0.68 }),
    monitor: material("#314b61", { roughness: 0.38, metalness: 0.16 }),
    screen: material("#76b7df", { roughness: 0.28, metalness: 0.05, emissive: "#4c9bd1", emissiveIntensity: 0.42 }),
    screenGreen: material("#61c2b2", { roughness: 0.28, metalness: 0.05, emissive: "#2b9c91", emissiveIntensity: 0.38 }),
    mattress: material("#dfeaf2", { roughness: 0.9 }),
    pillow: material("#ffffff", { roughness: 0.92 }),
    accentBlue: material("#77a7ca", { roughness: 0.82 }),
    accentBlueDeep: material("#5689af", { roughness: 0.8 }),
    accentBlueSoft: material("#a8c7dc", { roughness: 0.86 }),
    accentLilac: material("#aca4d6", { roughness: 0.84 }),
    accentLilacSoft: material("#d2cdeb", { roughness: 0.86 }),
    mint: material("#77b4ad", { roughness: 0.82 }),
    mintSoft: material("#b4dad4", { roughness: 0.86 }),
    orangeSoft: material("#efc08a", { roughness: 0.86 }),
    green: material("#639b6b", { roughness: 0.9 }),
    greenLight: material("#87b477", { roughness: 0.9 }),
    pot: material("#f2f0e9", { roughness: 0.74 }),
    soil: material("#8b7968", { roughness: 1 }),
    scrub: material("#5b87a4", { roughness: 0.78 }),
    scrubDeep: material("#3e6f8e", { roughness: 0.78 }),
    oxygenTank: material("#71aeb7", { roughness: 0.45, metalness: 0.28 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: "#d8eef5",
      roughness: 0.16,
      metalness: 0.02,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      side: THREE.DoubleSide
    }),
    ivBag: new THREE.MeshPhysicalMaterial({
      color: "#d5f0f7",
      roughness: 0.24,
      transparent: true,
      opacity: 0.78,
      depthWrite: false
    })
  };

  // ---------- Geometry helpers ----------
  const geoCache = new Map();
  const roundedShapeCache = new Map();

  function roundedShape(w, d, r) {
    const key = [w, d, r].map((v) => Number(v).toFixed(3)).join("|");
    if (roundedShapeCache.has(key)) return roundedShapeCache.get(key);
    const shape = new THREE.Shape();
    const x = -w / 2;
    const y = -d / 2;
    const rr = Math.min(r, w / 2, d / 2);
    shape.moveTo(x + rr, y);
    shape.lineTo(x + w - rr, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + rr);
    shape.lineTo(x + w, y + d - rr);
    shape.quadraticCurveTo(x + w, y + d, x + w - rr, y + d);
    shape.lineTo(x + rr, y + d);
    shape.quadraticCurveTo(x, y + d, x, y + d - rr);
    shape.lineTo(x, y + rr);
    shape.quadraticCurveTo(x, y, x + rr, y);
    roundedShapeCache.set(key, shape);
    return shape;
  }

  function roundedGeometry(w, h, d, r, bevel) {
    const safeBevel = Math.max(0.004, Math.min(bevel, h * 0.28, w * 0.18, d * 0.18));
    const safeR = Math.max(safeBevel + 0.006, Math.min(r, w * 0.48, d * 0.48));
    const key = [w, h, d, safeR, safeBevel].map((v) => Number(v).toFixed(3)).join("|");
    if (geoCache.has(key)) return geoCache.get(key);
    const shape = roundedShape(w, d, safeR);
    const coreDepth = Math.max(0.012, h - safeBevel * 2);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: coreDepth,
      steps: 1,
      curveSegments: 4,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: safeBevel,
      bevelThickness: safeBevel
    });
    geometry.rotateX(-Math.PI / 2);
    geometry.translate(0, safeBevel, 0);
    geometry.computeVertexNormals();
    geoCache.set(key, geometry);
    return geometry;
  }

  function addRounded(parent, w, h, d, r, mat, x, y, z, options) {
    const opts = options || {};
    const bevel = opts.bevel == null ? Math.min(0.045, h * 0.2, w * 0.09, d * 0.13) : opts.bevel;
    const mesh = new THREE.Mesh(roundedGeometry(w, h, d, r, bevel), mat);
    mesh.position.set(x, y, z);
    if (opts.rotX) mesh.rotation.x = opts.rotX;
    if (opts.rotY) mesh.rotation.y = opts.rotY;
    if (opts.rotZ) mesh.rotation.z = opts.rotZ;
    mesh.castShadow = opts.cast !== false;
    mesh.receiveShadow = opts.receive !== false;
    parent.add(mesh);
    return mesh;
  }

  const cylinderCache = new Map();
  const sphereGeo = new THREE.SphereGeometry(1, 16, 12);

  function addCylinder(parent, radius, height, mat, x, yCenter, z, segments, rotation) {
    const seg = segments || 16;
    const key = [radius, height, seg].map((v) => Number(v).toFixed(3)).join("|");
    let geometry = cylinderCache.get(key);
    if (!geometry) {
      geometry = new THREE.CylinderGeometry(radius, radius, height, seg, 1, false);
      cylinderCache.set(key, geometry);
    }
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.position.set(x, yCenter, z);
    if (rotation) mesh.rotation.set(rotation[0] || 0, rotation[1] || 0, rotation[2] || 0);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function addSphere(parent, radius, mat, x, y, z, scale) {
    const mesh = new THREE.Mesh(sphereGeo, mat);
    mesh.position.set(x, y, z);
    if (scale) mesh.scale.set(scale[0], scale[1], scale[2]);
    else mesh.scale.setScalar(radius);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function softShadowTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 512, 256);
    ctx.save();
    ctx.translate(256, 128);
    ctx.scale(1, 0.5);
    const g = ctx.createRadialGradient(0, 0, 26, 0, 0, 242);
    g.addColorStop(0, "rgba(47,86,112,0.42)");
    g.addColorStop(0.62, "rgba(47,86,112,0.23)");
    g.addColorStop(1, "rgba(47,86,112,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 246, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  // ---------- Furniture builders ----------
  function createPlant(parent, x, z, scale, variant) {
    const s = scale || 1;
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.scale.setScalar(s);
    parent.add(g);
    addCylinder(g, 0.17, 0.28, M.pot, 0, 0.15, 0, 18);
    addCylinder(g, 0.14, 0.025, M.soil, 0, 0.295, 0, 18);
    const leafMats = variant === 2 ? [M.greenLight, M.mint, M.green] : [M.green, M.greenLight, M.green];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + 0.3;
      const r = i === 0 ? 0.02 : 0.12 + (i % 3) * 0.025;
      const h = 0.38 + (i % 4) * 0.075;
      addRounded(g, 0.035, h, 0.035, 0.015, leafMats[i % 3], Math.cos(a) * r * 0.45, 0.29, Math.sin(a) * r * 0.45, {
        rotZ: Math.cos(a) * 0.18,
        rotX: Math.sin(a) * 0.16,
        bevel: 0.008
      });
      const leaf = addSphere(g, 1, leafMats[(i + 1) % 3], Math.cos(a) * r, 0.38 + h, Math.sin(a) * r, [0.11, 0.31, 0.055]);
      leaf.rotation.z = -a * 0.34;
      leaf.rotation.y = -a;
    }
  }

  function createCabinet(parent, x, z, w, h, colorMat, doors, rotation, depth) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    const dd = depth || 0.42;
    const count = doors || 2;
    addRounded(g, w, h, dd, 0.07, colorMat, 0, 0, 0);
    addRounded(g, w - 0.12, 0.09, dd - 0.06, 0.04, M.wallShade, 0, 0.015, 0.015);
    const panelW = (w - 0.12) / count;
    for (let i = 0; i < count; i++) {
      const px = -w / 2 + 0.06 + panelW * (i + 0.5);
      addRounded(g, panelW - 0.045, h - 0.16, 0.035, 0.035, M.white, px, 0.09, dd / 2 + 0.012, { bevel: 0.008 });
      addRounded(g, 0.035, 0.16, 0.045, 0.02, M.metalDark, px + (i % 2 === 0 ? panelW * 0.28 : -panelW * 0.28), h * 0.51, dd / 2 + 0.045, { bevel: 0.008 });
    }
    return g;
  }

  function createSink(parent, x, z, rotation) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    addRounded(g, 0.82, 0.62, 0.44, 0.07, M.woodLight, 0, 0, 0);
    addRounded(g, 0.88, 0.09, 0.5, 0.08, M.white, 0, 0.61, 0);
    addRounded(g, 0.52, 0.035, 0.3, 0.11, material("#c7d9e2", { roughness: 0.36 }), 0, 0.685, 0.02, { bevel: 0.01 });
    addCylinder(g, 0.026, 0.24, M.metal, 0, 0.82, -0.18, 12);
    addRounded(g, 0.24, 0.05, 0.05, 0.02, M.metal, 0.08, 0.94, -0.18, { bevel: 0.012 });
    addRounded(g, 0.25, 0.04, 0.4, 0.03, M.white, 0, 0.26, 0.225, { bevel: 0.01 });
    addRounded(g, 0.04, 0.15, 0.045, 0.02, M.metalDark, 0.2, 0.32, 0.25, { bevel: 0.008 });
    return g;
  }

  function createStool(parent, x, z, cushionMat, rotation) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spoke = addRounded(g, 0.3, 0.045, 0.055, 0.025, M.metal, Math.cos(a) * 0.13, 0.075, Math.sin(a) * 0.13, { bevel: 0.014 });
      spoke.rotation.y = -a;
      addCylinder(g, 0.035, 0.07, M.dark, Math.cos(a) * 0.27, 0.035, Math.sin(a) * 0.27, 10, [Math.PI / 2, 0, 0]);
    }
    addCylinder(g, 0.04, 0.37, M.metal, 0, 0.29, 0, 14);
    addRounded(g, 0.43, 0.11, 0.43, 0.17, cushionMat, 0, 0.45, 0);
    return g;
  }

  function createChair(parent, x, z, mat, rotation) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2;
      addCylinder(g, 0.024, 0.34, M.metal, Math.cos(a) * 0.22, 0.18, Math.sin(a) * 0.22, 8, [0, 0, Math.cos(a) * 0.23]);
      addCylinder(g, 0.04, 0.06, M.dark, Math.cos(a) * 0.27, 0.03, Math.sin(a) * 0.27, 9, [Math.PI / 2, 0, 0]);
    }
    addRounded(g, 0.52, 0.13, 0.5, 0.16, mat, 0, 0.35, -0.03);
    const back = addRounded(g, 0.5, 0.52, 0.12, 0.14, mat, 0, 0.46, 0.22);
    back.rotation.x = -0.12;
    addRounded(g, 0.075, 0.08, 0.44, 0.03, M.darkSoft, -0.31, 0.45, 0.01);
    addRounded(g, 0.075, 0.08, 0.44, 0.03, M.darkSoft, 0.31, 0.45, 0.01);
    return g;
  }

  function createBed(parent, x, z, accentMat, beddingMat, rotation) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    const frameW = 1.92;
    for (const lx of [-0.72, 0.72]) {
      for (const lz of [-0.31, 0.31]) {
        addCylinder(g, 0.035, 0.25, M.metal, lx, 0.15, lz, 10);
        addCylinder(g, 0.07, 0.055, M.dark, lx, 0.035, lz, 12, [Math.PI / 2, 0, 0]);
      }
    }
    addRounded(g, frameW, 0.14, 0.88, 0.14, M.metal, 0, 0.24, 0);
    addRounded(g, 1.82, 0.23, 0.82, 0.18, M.mattress, 0, 0.37, 0);
    addRounded(g, 0.44, 0.13, 0.57, 0.16, M.pillow, -0.62, 0.58, 0);
    addRounded(g, 0.85, 0.055, 0.79, 0.14, beddingMat || accentMat, 0.27, 0.6, 0);
    addRounded(g, 0.1, 0.04, 0.74, 0.035, accentMat, 0.51, 0.65, 0, { bevel: 0.012 });
    addRounded(g, 0.045, 0.17, 0.58, 0.02, M.white, -0.18, 0.65, 0, { bevel: 0.01 });
    return g;
  }

  function createMonitor(parent, x, y, z, rotation, screenMat, wide) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    const w = wide ? 0.66 : 0.56;
    addRounded(g, 0.24, 0.035, 0.18, 0.05, M.metalDark, 0, 0.01, 0);
    addRounded(g, 0.085, 0.17, 0.085, 0.025, M.metalDark, 0, 0.035, 0.015, { bevel: 0.012 });
    addRounded(g, w, 0.37, 0.065, 0.07, M.monitor, 0, 0.14, 0.02, { bevel: 0.018 });
    addRounded(g, w - 0.075, 0.275, 0.022, 0.045, screenMat || M.screen, 0, 0.19, 0.084, { bevel: 0.008, cast: false });
    addRounded(g, w * 0.28, 0.028, 0.025, 0.012, material("#c9edf8", { emissive: "#9ed9ed", emissiveIntensity: 0.3 }), -w * 0.22, 0.37, 0.098, { bevel: 0.006, cast: false });
    return g;
  }

  function createDesk(parent, x, z, width, rotation, screenMat, hasPatientChair) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    const ww = width || 1.32;
    addRounded(g, ww, 0.085, 0.6, 0.1, M.white, 0, 0.69, 0);
    addRounded(g, ww - 0.2, 0.12, 0.06, 0.035, M.woodLight, 0, 0.57, 0.27);
    addRounded(g, 0.34, 0.67, 0.48, 0.06, M.woodLight, ww / 2 - 0.28, 0, 0);
    addRounded(g, 0.06, 0.66, 0.48, 0.035, M.metal, -ww / 2 + 0.16, 0, 0, { bevel: 0.018 });
    addRounded(g, ww - 0.16, 0.06, 0.06, 0.025, M.metal, 0, 0.06, 0.22, { bevel: 0.012 });
    createMonitor(g, -0.06, 0.765, -0.13, 0, screenMat, ww > 1.3);
    addRounded(g, 0.46, 0.035, 0.18, 0.05, M.white, 0.02, 0.785, 0.16, { bevel: 0.012 });
    addRounded(g, 0.15, 0.025, 0.22, 0.03, M.wallShade, 0.42, 0.785, 0.14, { bevel: 0.01 });
    if (hasPatientChair) createChair(parent, x + 0.03, z + 0.58, M.accentBlueSoft, rotation || 0);
    return g;
  }

  function createCart(parent, x, z, variant, rotation) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    const w = 0.62;
    const d = 0.42;
    for (const px of [-w / 2 + 0.045, w / 2 - 0.045]) {
      for (const pz of [-d / 2 + 0.045, d / 2 - 0.045]) {
        addCylinder(g, 0.025, 0.94, M.metal, px, 0.48, pz, 10);
        addCylinder(g, 0.065, 0.05, M.dark, px, 0.04, pz, 10, [Math.PI / 2, 0, 0]);
      }
    }
    addRounded(g, w, 0.055, d, 0.09, M.white, 0, 0.18, 0);
    addRounded(g, w, 0.055, d, 0.09, M.white, 0, 0.52, 0);
    addRounded(g, w, 0.055, d, 0.09, M.white, 0, 0.86, 0);
    addRounded(g, 0.035, 0.28, 0.035, 0.015, M.metal, w / 2 + 0.015, 0.62, 0.08, { bevel: 0.008 });
    const trayMat = variant === "mint" ? M.mint : variant === "orange" ? M.orangeSoft : M.accentBlue;
    addRounded(g, 0.34, 0.13, 0.24, 0.075, trayMat, -0.05, 0.58, 0.03);
    addRounded(g, 0.24, 0.12, 0.2, 0.065, M.white, 0.08, 0.92, -0.02);
    addCylinder(g, 0.055, 0.14, M.accentBlueSoft, -0.14, 0.985, 0.03, 14);
    return g;
  }

  function createOxygenStation(parent, x, z, rotation) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    addRounded(g, 0.72, 0.68, 0.5, 0.08, M.white, 0, 0, 0);
    addRounded(g, 0.76, 0.075, 0.54, 0.09, M.wallShade, 0, 0.67, 0);
    addCylinder(g, 0.13, 0.68, M.oxygenTank, -0.13, 1.03, 0.02, 22);
    addSphere(g, 1, M.oxygenTank, -0.13, 1.38, 0.02, [0.13, 0.09, 0.13]);
    addCylinder(g, 0.04, 0.12, M.metalDark, -0.13, 1.49, 0.02, 12);
    addRounded(g, 0.25, 0.24, 0.08, 0.055, M.monitor, 0.2, 0.77, 0.21);
    addRounded(g, 0.19, 0.15, 0.025, 0.035, M.screenGreen, 0.2, 0.815, 0.258, { bevel: 0.007, cast: false });
    addCylinder(g, 0.028, 0.38, M.metal, 0.22, 0.92, 0.02, 10);
    return g;
  }

  function createRecliner(parent, x, z, rotation) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.18;
      const spoke = addRounded(g, 0.4, 0.055, 0.065, 0.03, M.metal, Math.cos(a) * 0.17, 0.075, Math.sin(a) * 0.17, { bevel: 0.016 });
      spoke.rotation.y = -a;
      addCylinder(g, 0.04, 0.07, M.dark, Math.cos(a) * 0.35, 0.035, Math.sin(a) * 0.35, 10, [Math.PI / 2, 0, 0]);
    }
    addCylinder(g, 0.06, 0.28, M.metal, 0, 0.23, 0, 14);
    addRounded(g, 0.76, 0.16, 0.7, 0.2, M.accentBlueDeep, 0, 0.29, 0.02);
    addRounded(g, 0.84, 0.2, 0.72, 0.22, M.accentBlue, 0, 0.43, 0.05);
    const back = new THREE.Group();
    back.position.set(0, 0.53, -0.26);
    back.rotation.x = -0.13;
    g.add(back);
    addRounded(back, 0.8, 0.82, 0.2, 0.22, M.accentBlue, 0, 0, 0);
    addRounded(back, 0.61, 0.32, 0.055, 0.13, M.accentBlueSoft, 0, 0.55, 0.2, { bevel: 0.016 });
    addRounded(back, 0.52, 0.055, 0.04, 0.02, M.accentBlueDeep, 0, 0.23, 0.225, { bevel: 0.012 });
    for (const side of [-1, 1]) {
      addRounded(g, 0.11, 0.11, 0.68, 0.055, M.accentBlueSoft, side * 0.49, 0.49, 0.04);
      addRounded(g, 0.075, 0.36, 0.075, 0.03, M.metal, side * 0.49, 0.16, 0.04, { bevel: 0.018 });
    }
    addRounded(g, 0.63, 0.11, 0.34, 0.13, M.accentBlueSoft, 0, 0.33, 0.56, { rotX: -0.1 });
    return g;
  }

  function createIvPole(parent, x, z, rotation) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spoke = addRounded(g, 0.32, 0.045, 0.05, 0.025, M.metal, Math.cos(a) * 0.13, 0.07, Math.sin(a) * 0.13, { bevel: 0.013 });
      spoke.rotation.y = -a;
      addCylinder(g, 0.035, 0.065, M.dark, Math.cos(a) * 0.28, 0.035, Math.sin(a) * 0.28, 10, [Math.PI / 2, 0, 0]);
    }
    addCylinder(g, 0.027, 2.02, M.metal, 0, 1.05, 0, 12);
    addCylinder(g, 0.038, 0.12, M.metalDark, 0, 1.78, 0, 12);
    addRounded(g, 0.39, 0.045, 0.045, 0.022, M.metal, 0, 1.84, 0, { bevel: 0.012 });
    addRounded(g, 0.04, 0.16, 0.04, 0.018, M.metal, -0.185, 1.71, 0, { bevel: 0.01 });
    addRounded(g, 0.04, 0.16, 0.04, 0.018, M.metal, 0.185, 1.71, 0, { bevel: 0.01 });
    addRounded(g, 0.21, 0.31, 0.075, 0.08, M.ivBag, -0.18, 1.4, 0, { bevel: 0.025, cast: false });
    addRounded(g, 0.15, 0.045, 0.08, 0.025, M.white, -0.18, 1.7, 0, { bevel: 0.01 });
    const tubeMat = material("#86bfd1", { roughness: 0.42 });
    addCylinder(g, 0.009, 0.94, tubeMat, -0.18, 0.93, 0.035, 7);
    return g;
  }

  function createOpenDoor(parent, x, z, rotation, height) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y + 0.02, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    const doorH = height || 1.08;
    addRounded(g, 0.67, doorH, 0.09, 0.055, M.woodLight, 0, 0, 0, { bevel: 0.025 });
    addRounded(g, 0.43, doorH * 0.45, 0.022, 0.045, M.wood, 0.02, doorH * 0.39, 0.055, { bevel: 0.008, cast: false });
    addSphere(g, 1, M.metalDark, 0.23, doorH * 0.51, 0.085, [0.035, 0.035, 0.035]);
    return g;
  }

  function createWallArt(parent, x, z, w, colorMat, rotation) {
    const g = new THREE.Group();
    g.position.set(x, ZONE_BASE_Y, z);
    g.rotation.y = rotation || 0;
    parent.add(g);
    addRounded(g, w, 0.46, 0.055, 0.06, M.white, 0, 0.62, 0, { bevel: 0.018 });
    addRounded(g, w - 0.1, 0.36, 0.025, 0.04, colorMat || M.accentBlueSoft, 0, 0.67, 0.045, { bevel: 0.008, cast: false });
    addRounded(g, w * 0.32, 0.055, 0.025, 0.02, M.white, -w * 0.18, 0.91, 0.066, { bevel: 0.007, cast: false });
    return g;
  }

  // ---------- Base and common map shell ----------
  function buildBase() {
    const baseGroup = new THREE.Group();
    world.add(baseGroup);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(23.2, 12.4),
      new THREE.MeshBasicMaterial({ map: softShadowTexture(), transparent: true, opacity: 0.52, depthWrite: false })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.15, -0.305, 0.2);
    shadowPlane.renderOrder = -3;
    baseGroup.add(shadowPlane);

    addRounded(baseGroup, 18.9, 0.48, 12.08, 1.18, M.baseSide, 0, -0.2, 0, { bevel: 0.065, receive: true });
    addRounded(baseGroup, 18.66, 0.19, 11.82, 1.08, M.baseWhite, 0, 0.275, 0, { bevel: 0.05 });
    addRounded(baseGroup, 18.28, 0.085, 11.43, 0.96, M.baseGlow, 0, 0.425, 0, { bevel: 0.025 });
    addRounded(baseGroup, 17.82, 0.085, 10.98, 0.84, M.floorCorridor, 0, 0.455, 0, { bevel: 0.022 });

    const corridor = new THREE.Group();
    corridor.position.set(0, FLOOR_Y + 0.002, 0);
    baseGroup.add(corridor);
    addRounded(corridor, 6.48, 0.035, 3.26, 0.45, M.floorPath, -2.38, 0, -0.02, { bevel: 0.012, cast: false });
    addRounded(corridor, 0.13, 0.045, 2.64, 0.065, material("#bddcdf", { roughness: 0.76 }), -2.25, 0.015, -0.02, { bevel: 0.01, cast: false });
    addRounded(corridor, 2.86, 0.035, 1.55, 0.42, M.floorPath, 4.25, 0, 3.57, { bevel: 0.012, cast: false });

    // Soft wayfinding strips around the public corridor.
    addRounded(corridor, 2.1, 0.022, 0.065, 0.03, material("#b7d9dd", { roughness: 0.8 }), -4.5, 0.028, 1.32, { bevel: 0.008, cast: false });
    addRounded(corridor, 0.065, 0.022, 1.15, 0.03, material("#b7d9dd", { roughness: 0.8 }), -3.47, 0.028, 0.78, { bevel: 0.008, cast: false });

    // Low planters add two points of green at the edges.
    const planter = new THREE.Group();
    planter.position.set(-8.83, FLOOR_Y + 0.05, 1.22);
    baseGroup.add(planter);
    addRounded(planter, 0.32, 0.28, 1.18, 0.12, M.warmWhite, 0, 0, 0);
    for (let i = 0; i < 6; i++) {
      const leaf = addSphere(planter, 1, i % 2 ? M.greenLight : M.green, (i % 2 ? -0.02 : 0.04), 0.36 + (i % 3) * 0.015, -0.43 + i * 0.17, [0.095, 0.24, 0.07]);
      leaf.rotation.z = i % 2 ? 0.26 : -0.22;
      leaf.rotation.x = (i - 2.5) * 0.05;
    }
    return baseGroup;
  }

  function createZone(rec) {
    const accentMat = material(rec.accent2, { roughness: 0.72 });
    const floorColor = new THREE.Color(rec.floor);
    const floorMat = material(floorColor, {
      roughness: 0.84,
      emissive: new THREE.Color(rec.accent),
      emissiveIntensity: 0
    });
    const group = new THREE.Group();
    group.name = "zone-" + rec.id;
    group.position.set(rec.x, FLOOR_Y, rec.z);
    world.add(group);

    const state = {
      data: rec,
      group,
      floorMat,
      accentMat,
      lift: 0,
      targetLift: 0,
      scale: 1,
      halo: null,
      haloMat: null,
      light: null,
      labelEl: null,
      tabEl: null,
      collidersWorld: []
    };

    addRounded(group, rec.w, 0.115, rec.d, 0.3, floorMat, 0, 0.015, 0, { bevel: 0.03 });
    addRounded(group, rec.w - 0.18, 0.035, rec.d - 0.18, 0.24, new THREE.MeshBasicMaterial({
      color: rec.accent2,
      transparent: true,
      opacity: 0.085,
      depthWrite: false
    }), 0, 0.135, 0, { bevel: 0.008, cast: false });

    const haloMat = new THREE.MeshBasicMaterial({
      color: rec.accent2,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.NormalBlending
    });
    const halo = addRounded(world, rec.w + 0.62, 0.035, rec.d + 0.62, 0.42, haloMat, rec.x, FLOOR_Y + 0.14, rec.z, { bevel: 0.015, cast: false, receive: false });
    halo.renderOrder = 2;
    state.halo = halo;
    state.haloMat = haloMat;

    const zLight = new THREE.PointLight(new THREE.Color(rec.accent), 0, 4.8, 2);
    zLight.position.set(rec.x, FLOOR_Y + 1.4, rec.z);
    world.add(zLight);
    state.light = zLight;

    rec.collidersWorld = rec.colliders.map((c) => [rec.x + c[0], rec.x + c[1], rec.z + c[2], rec.z + c[3]]);
    return state;
  }

  function addShell(state, options) {
    const rec = state.data;
    const g = state.group;
    const opts = options || {};
    const w = rec.w;
    const d = rec.d;
    const h = opts.height || 1.37;

    addRounded(g, w + 0.1, h, 0.17, 0.07, M.wall, 0, 0.1, -d / 2 + 0.04);
    addRounded(g, w - 0.52, Math.min(0.76, h - 0.46), 0.055, 0.05, state.accentMat, 0, 0.44, -d / 2 + 0.14, { bevel: 0.014, cast: false });
    addRounded(g, w + 0.1, 0.075, 0.19, 0.055, M.wallTrim, 0, 0.1 + h - 0.02, -d / 2 + 0.04, { bevel: 0.018 });

    const addSide = (side, spec) => {
      if (!spec) return;
      const len = typeof spec === "number" ? spec : d;
      const partial = typeof spec === "number";
      const centerZ = partial ? -d / 2 + len / 2 : 0;
      const sx = side * (w / 2 - 0.02);
      addRounded(g, 0.17, opts.sideHeight || h, len, 0.07, M.wall, sx, 0.1, centerZ);
      addRounded(g, 0.19, 0.075, len + 0.04, 0.055, M.wallTrim, sx, 0.1 + (opts.sideHeight || h) - 0.02, centerZ, { bevel: 0.018 });
    };
    addSide(-1, opts.left);
    addSide(1, opts.right);

    if (opts.front) {
      for (const seg of opts.front) {
        const segH = seg.h || 0.78;
        addRounded(g, seg.w, segH, 0.17, 0.07, M.wall, seg.x, 0.1, d / 2 - 0.04);
        addRounded(g, seg.w + 0.02, 0.07, 0.19, 0.055, M.wallTrim, seg.x, 0.1 + segH - 0.015, d / 2 - 0.04, { bevel: 0.018 });
        if (seg.panel) addRounded(g, seg.w - 0.18, 0.18, 0.055, 0.04, seg.panel === "wood" ? M.woodLight : state.accentMat, seg.x, 0.34, d / 2 + 0.06, { bevel: 0.014, cast: false });
      }
    }
  }

  // ---------- Seven detailed zones ----------
  function buildChangeZone(state) {
    const g = state.group;
    addShell(state, { left: 2.7, right: 1.18, front: [{ x: 1.12, w: 1.15, h: 0.8, panel: "wood" }] });
    createCabinet(g, -0.95, -1.04, 1.16, 1.28, M.woodLight, 2);
    createSink(g, 0.92, -1.04, 0);
    createBed(g, 0, 0.34, M.accentLilac, M.accentLilacSoft, 0);
    createCart(g, -1.3, 0.92, "lilac", 0.05);
    createStool(g, 0.88, 0.84, M.accentLilac, 0);
    createPlant(g, -1.48, 1.06, 0.72, 1);
    createOpenDoor(g, 0.23, 1.34, 0.36);
    createWallArt(g, 0.93, -1.36, 0.66, M.accentLilacSoft, 0);
    addRounded(g, 0.38, 0.07, 0.28, 0.07, M.accentLilacSoft, -0.55, 0.65, 0.17);
  }

  function buildInjectionZone(state) {
    const g = state.group;
    addShell(state, { left: 2.35, right: 1.0, front: [{ x: 1.02, w: 1.05, h: 0.78, panel: "wood" }] });
    createBed(g, -0.55, 0.14, M.accentBlue, M.accentBlueSoft, 0);
    createDesk(g, 0.94, -0.18, 1.08, 0, M.screen, false);
    createStool(g, 0.95, 0.58, M.accentBlue, 0);
    createCabinet(g, -1.1, 0.96, 0.56, 0.68, M.white, 1);
    createOpenDoor(g, 0.2, 1.21, 0.28);
    addRounded(g, 0.075, 0.7, 0.075, 0.03, M.metal, -1.38, 0.72, -0.15, { bevel: 0.018 });
    addRounded(g, 0.33, 0.045, 0.045, 0.02, M.metal, -1.23, 1.25, -0.15, { bevel: 0.012 });
    addRounded(g, 0.18, 0.28, 0.07, 0.075, M.ivBag, -1.09, 0.96, -0.15, { bevel: 0.022, cast: false });
  }

  function buildSpecialistZone(state) {
    const g = state.group;
    addShell(state, { left: 2.35, right: 0.95, front: [{ x: 1.05, w: 1.1, h: 0.8, panel: "wood" }] });
    createCabinet(g, -0.68, -1.02, 1.0, 1.18, M.white, 2);
    createSink(g, 0.69, -1.02, 0);
    createBed(g, -0.48, 0.42, M.accentLilac, M.accentLilacSoft, 0);
    createCart(g, -1.28, 0.74, "lilac", 0);
    createStool(g, 0.67, 0.79, M.accentLilac, 0);
    createOpenDoor(g, 0.19, 1.22, 0.32);
    createWallArt(g, 0.67, -1.36, 0.62, M.accentLilacSoft, 0);
  }

  function buildDiabetesZone(state) {
    const g = state.group;
    addShell(state, { left: 2.3, right: 1.03, front: [{ x: -0.98, w: 0.46, h: 0.68, panel: "wood" }] });
    createDesk(g, 0, -0.58, 1.44, 0, M.screenGreen, true);
    createCart(g, -1.02, 0.64, "mint", 0.02);
    createCabinet(g, 0.86, 0.78, 0.78, 0.66, M.mintSoft, 2);
    createPlant(g, 1.07, 0.87, 0.63, 2);
    createOpenDoor(g, 0.96, 1.25, 0.42);
    createWallArt(g, -0.68, -1.36, 0.7, M.mintSoft, 0);
    addRounded(g, 0.48, 0.055, 0.31, 0.07, M.white, 0.52, 0.79, -0.43);
    addRounded(g, 0.2, 0.08, 0.13, 0.04, M.mint, 0.52, 0.84, -0.43);
  }

  function buildOxygenZone(state) {
    const g = state.group;
    addShell(state, { left: 2.7, right: 1.2, front: [{ x: -1.05, w: 0.92, h: 0.76, panel: "wood" }] });
    createCabinet(g, -1.28, -1.02, 0.62, 1.12, M.woodLight, 1);
    createSink(g, 1.04, -1.02, 0);
    createBed(g, -0.19, -0.14, M.accentBlue, M.orangeSoft, 0);
    createOxygenStation(g, 1.02, 0.55, 0);
    createStool(g, 0.36, 0.76, M.orangeSoft, 0);
    createOpenDoor(g, -0.15, 1.38, 0.3);
    createWallArt(g, 0.52, -1.36, 0.74, M.orangeSoft, 0);
    createPlant(g, -1.48, -0.66, 0.58, 2);
  }

  function buildNebulizeZone(state) {
    const g = state.group;
    addShell(state, { left: 2.38, right: 1.03, sideHeight: 1.22, front: [{ x: 1.0, w: 0.96, h: 0.76, panel: "wood" }] });
    createDesk(g, -0.7, -1.0, 1.2, 0, M.screen, false);
    createDesk(g, 0.7, -1.0, 1.2, 0, M.screen, false);
    createChair(g, -0.69, -0.22, M.accentBlue, 0);
    createChair(g, 0.7, -0.22, M.accentBlue, 0);
    createCabinet(g, -1.09, 0.82, 0.55, 0.68, M.white, 1);
    createCart(g, 0.83, 0.78, "blue", -0.04);
    createOpenDoor(g, 0.19, 1.25, 0.3);
    addRounded(g, 0.23, 0.22, 0.16, 0.06, M.white, -0.47, 0.79, -0.9);
    addCylinder(g, 0.04, 0.11, M.mint, -0.47, 1.05, -0.9, 12);
    addRounded(g, 0.23, 0.22, 0.16, 0.06, M.white, 0.93, 0.79, -0.9);
    addCylinder(g, 0.04, 0.11, M.mint, 0.93, 1.05, -0.9, 12);
  }

  function buildInfusionTreatmentRoom(g) {
    // The treatment room and infusion hall are two complete connected rooms sharing one door.
    // A proper partition wall keeps every treatment-room fixture clear of the eight infusion chairs.
    const roomMat = material("#f7f8f9", { roughness: 0.68 });
    const roomFloorMat = material("#f1f4f6", { roughness: 0.86 });
    const wallInsetMat = material("#e3ecf0", { roughness: 0.7 });
    const partitionZ = -0.78;

    addRounded(g, 2.84, 0.055, 1.38, 0.16, roomFloorMat, 1.67, 0.142, -1.54, { bevel: 0.018, cast: false });

    // White back wall overlays the blue infusion panel so the room matches the reference image.
    addRounded(g, 2.9, 1.38, 0.16, 0.07, roomMat, 1.67, 0.1, -2.125);
    addRounded(g, 2.92, 0.075, 0.18, 0.055, M.wallTrim, 1.67, 1.475, -2.125, { bevel: 0.018 });
    addRounded(g, 1.58, 0.3, 0.045, 0.05, wallInsetMat, 1.42, 0.82, -2.015, { bevel: 0.014, cast: false });

    // Full-height left wall makes the treatment room a genuine independent space.
    addRounded(g, 0.16, 1.38, 1.45, 0.07, roomMat, 0.22, 0.1, -1.505);
    addRounded(g, 0.18, 0.075, 1.49, 0.055, M.wallTrim, 0.22, 1.465, -1.505, { bevel: 0.018 });

    // Dividing wall: doorway at left, framed observation window at right.
    addRounded(g, 0.2, 1.38, 0.15, 0.07, roomMat, 0.32, 0.1, partitionZ);
    addRounded(g, 0.38, 1.38, 0.15, 0.07, roomMat, 1.33, 0.1, partitionZ);
    addRounded(g, 0.34, 1.38, 0.15, 0.07, roomMat, 2.95, 0.1, partitionZ);
    addRounded(g, 0.72, 0.065, 0.15, 0.055, roomMat, 0.78, 1.415, partitionZ, { bevel: 0.018 });
    addRounded(g, 1.26, 0.48, 0.15, 0.07, roomMat, 2.15, 0.1, partitionZ);
    addRounded(g, 1.26, 0.28, 0.15, 0.07, roomMat, 2.15, 1.2, partitionZ);
    addRounded(g, 1.26, 0.62, 0.035, 0.04, M.glass, 2.15, 0.58, partitionZ, { bevel: 0.008, cast: false });
    addRounded(g, 2.92, 0.075, 0.17, 0.055, M.wallTrim, 1.67, 1.465, partitionZ, { bevel: 0.018 });
    addRounded(g, 1.06, 0.085, 0.04, 0.035, M.woodLight, 2.15, 0.125, partitionZ + 0.095, { bevel: 0.012 });

    // Medical cross on the hall-facing lintel identifies the enclosed room from the overview.
    addRounded(g, 0.22, 0.2, 0.045, 0.055, M.white, 2.15, 1.24, partitionZ + 0.105, { bevel: 0.014 });
    addRounded(g, 0.042, 0.12, 0.025, 0.014, M.mint, 2.15, 1.275, partitionZ + 0.15, { bevel: 0.006, cast: false });
    addRounded(g, 0.12, 0.042, 0.025, 0.014, M.mint, 2.15, 1.312, partitionZ + 0.15, { bevel: 0.006, cast: false });

    createOpenDoor(g, 0.5, partitionZ + 0.02, 0.7, 1.27);
    createCart(g, 0.68, -1.74, "blue", 0.02);
    createSink(g, 1.45, -1.78, 0);
    createCabinet(g, 2.62, -1.79, 0.74, 1.2, M.woodLight, 2);
    createStool(g, 1.68, -1.2, M.accentBlue, 0);
  }

  function buildInfusionZone(state) {
    const g = state.group;
    addShell(state, {
      left: 1.5,
      right: 4.38,
      height: 1.4,
      front: [
        { x: -2.22, w: 1.38, h: 0.82, panel: "wood" },
        { x: 2.03, w: 1.72, h: 0.82, panel: "wood" }
      ]
    });

    buildInfusionTreatmentRoom(g);

    const cols = [-2.22, -0.74, 0.68, 2.1];
    const rows = [0.05, 1.28];
    rows.forEach((z, rowIndex) => {
      cols.forEach((x, colIndex) => {
        createRecliner(g, x, z, 0.025 * (colIndex - 1.5));
        createIvPole(g, x * -0.5 - 0.25, z - 0.02, 0);
        // A small folded cloth makes each seat feel individual without adding clutter.
        const cloth = addRounded(g, 0.28, 0.045, 0.32, 0.08, rowIndex === 0 ? M.accentBlueSoft : M.white, x + 0.18, 0.602, z + 0.1);
        cloth.rotation.y = -0.08 + colIndex * 0.04;
      });
    });

    createOpenDoor(g, -0.45, 2.18, 0.32);
    createPlant(g, 2.78, 1.86, 0.72, 1);
    createWallArt(g, -1.5, -2.15, 2.3, M.accentBlueSoft, 0);
  }

  function buildReception() {
    const g = new THREE.Group();
    g.name = "reception";
    g.position.set(-0.74, FLOOR_Y + 0.05, 3.82);
    world.add(g);

    // Curved-ended nurse reception desk.
    addRounded(g, 2.55, 0.9, 0.62, 0.22, M.woodLight, 0, 0, 0);
    addCylinder(g, 0.34, 0.9, M.woodLight, 1.22, 0.45, 0, 24);
    addRounded(g, 2.68, 0.1, 0.76, 0.26, M.white, 0, 0.89, -0.02);
    addCylinder(g, 0.4, 0.1, M.white, 1.22, 0.94, 0, 24);
    addRounded(g, 2.3, 0.055, 0.075, 0.03, material("#fff3dc", { emissive: "#ffe9c6", emissiveIntensity: 0.38, roughness: 0.5 }), 0, 0.47, 0.33, { bevel: 0.014, cast: false });
    addRounded(g, 1.86, 0.06, 0.5, 0.14, M.wood, 0.05, 0.08, 0.68);
    createMonitor(g, 0.36, 0.98, -0.02, 0, M.screen, false);
    addRounded(g, 0.5, 0.035, 0.19, 0.055, M.white, 0.33, 1.01, 0.25, { bevel: 0.012 });
    createCabinet(g, -1.04, 0.63, 0.68, 1.06, M.white, 2);
    createPlant(g, 1.62, 0.55, 0.92, 1);
    createChair(g, -0.2, -0.74, M.scrub, Math.PI);
    createStool(g, 0.78, -0.72, M.accentBlue, 0);

    // A tiny desk sign creates an extra focal point at the public entrance.
    addRounded(g, 0.46, 0.095, 0.24, 0.05, M.accentBlueDeep, 0.98, 1.03, 0.05);
  }

  buildBase();
  const zoneStates = new Map();
  const zoneList = [];
  zoneData.forEach((rec) => {
    const state = createZone(rec);
    zoneStates.set(rec.id, state);
    zoneList.push(state);
  });

  buildChangeZone(zoneStates.get("change"));
  buildInjectionZone(zoneStates.get("injection"));
  buildSpecialistZone(zoneStates.get("specialist"));
  buildDiabetesZone(zoneStates.get("diabetes"));
  buildOxygenZone(zoneStates.get("oxygen"));
  buildNebulizeZone(zoneStates.get("nebulize"));
  buildInfusionZone(zoneStates.get("infusion"));
  buildReception();

  // Public-area colliders used by first-person mode.
  const globalColliders = [
    [-2.55, 1.05, 3.5, 4.55],
    [0.22, 1.05, 4.12, 4.92],
    [-3.72, -3.04, 4.24, 4.74]
  ];
  zoneList.forEach((state) => {
    state.group.traverse((child) => {
      if (child.isMesh) {
        child.userData.zoneId = state.data.id;
      }
    });
  });

  const pickables = [];
  zoneList.forEach((state) => state.group.traverse((child) => {
    if (child.isMesh) pickables.push(child);
  }));

  // ---------- DOM: labels, tabs and profiles ----------
  const labelLayer = $("labelLayer");
  const zoneTabs = $("zoneTabs");
  zoneList.forEach((state) => {
    const rec = state.data;
    const label = document.createElement("button");
    label.type = "button";
    label.className = "zone-label";
    label.dataset.zone = rec.id;
    label.setAttribute("aria-label", "查看" + rec.name + "简介");
    label.style.setProperty("--label-accent", rec.accent);
    label.innerHTML = '<span class="label-no">' + rec.no + '</span><span class="label-name">' + rec.name + '</span>';
    label.addEventListener("click", (event) => {
      event.stopPropagation();
      openZone(rec.id);
    });
    labelLayer.appendChild(label);
    state.labelEl = label;

    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "zone-tab";
    tab.dataset.zone = rec.id;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", "false");
    tab.style.setProperty("--tab-accent", rec.accent);
    tab.innerHTML = '<span class="tab-no">' + rec.no + '</span><span class="tab-name">' + rec.name + '</span>';
    tab.addEventListener("click", () => openZone(rec.id));
    zoneTabs.appendChild(tab);
    state.tabEl = tab;
  });

  const infoCard = $("infoCard");
  const infoNumber = $("infoNumber");
  const infoTitle = $("infoTitle");
  const infoDesc = $("infoDesc");
  const infoTags = $("infoTags");

  function renderInfo(rec) {
    infoCard.style.setProperty("--zone-accent", rec.accent);
    infoNumber.textContent = rec.no;
    infoTitle.textContent = rec.name;
    infoDesc.textContent = rec.desc;
    infoTags.replaceChildren();
    rec.tags.forEach((tag) => {
      const item = document.createElement("span");
      item.textContent = tag;
      infoTags.appendChild(item);
    });
  }

  // ---------- Toast ----------
  let toastTimer = 0;
  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  // ---------- Responsive orthographic camera ----------
  const home = {
    target: new THREE.Vector3(0, 0.7, 0.15),
    dir: new THREE.Vector3(11, 15, 15).normalize(),
    zoom: 1,
    baseHeight: 18
  };
  const camState = {
    target: home.target.clone(),
    dir: home.dir.clone(),
    zoom: 1
  };
  let cameraTween = null;
  let viewport = { w: window.innerWidth, h: window.innerHeight, aspect: 1, compact: false, portrait: false };
  let lastCompact = null;
  let lastPortrait = null;

  function cameraBasis(dir) {
    const forward = dir.clone().negate().normalize();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(right, forward).normalize();
    return { forward, right, up };
  }

  function viewMetrics(dir, aspect) {
    const { right, up } = cameraBasis(dir);
    const halfW = 9.42;
    const halfD = 5.86;
    const halfH = 0.9;
    const projectedW = 2 * (halfW * Math.abs(right.x) + halfD * Math.abs(right.z) + halfH * Math.abs(right.y));
    const projectedH = 2 * (halfW * Math.abs(up.x) + halfD * Math.abs(up.z) + halfH * Math.abs(up.y));
    const fitHeight = Math.max(projectedH * 1.16, projectedW * 1.1 / aspect);
    return { fitHeight, projectedW, projectedH };
  }

  function applyHomeParameters(force) {
    viewport.w = Math.max(1, window.innerWidth);
    viewport.h = Math.max(1, window.innerHeight);
    viewport.aspect = viewport.w / viewport.h;
    viewport.compact = viewport.w <= 760;
    viewport.portrait = viewport.aspect < 0.86;

    if (viewport.compact || viewport.portrait) {
      home.dir.set(10.4, 21, 0.08).normalize();
      home.target.set(0, 0.58, 0.02);
    } else {
      home.dir.set(11, 15, 15).normalize();
      home.target.set(0, 0.7, 0.15);
    }
    const metrics = viewMetrics(home.dir, viewport.aspect);
    home.baseHeight = metrics.fitHeight;
    home.zoom = 1;

    const layoutChanged = force || lastCompact !== viewport.compact || lastPortrait !== viewport.portrait;
    lastCompact = viewport.compact;
    lastPortrait = viewport.portrait;
    return layoutChanged;
  }

  function updateCameraFrustum() {
    const h = home.baseHeight;
    orthoCamera.left = -h * viewport.aspect / 2;
    orthoCamera.right = h * viewport.aspect / 2;
    orthoCamera.top = h / 2;
    orthoCamera.bottom = -h / 2;
    orthoCamera.updateProjectionMatrix();
    fpCamera.aspect = viewport.aspect;
    fpCamera.fov = viewport.portrait ? 74 : 61;
    fpCamera.updateProjectionMatrix();
  }

  function applyMapCamera() {
    const d = camState.dir.clone().normalize();
    orthoCamera.position.copy(camState.target).addScaledVector(d, 32);
    orthoCamera.up.set(0, 1, 0);
    orthoCamera.lookAt(camState.target);
    orthoCamera.zoom = camState.zoom;
    orthoCamera.updateProjectionMatrix();
    orthoCamera.updateMatrixWorld(true);
  }

  function resize(force) {
    const layoutChanged = applyHomeParameters(!!force);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, IS_TOUCH ? 1.65 : 2));
    renderer.setSize(viewport.w, viewport.h, false);
    updateCameraFrustum();

    if (layoutChanged) {
      if (selectedId) focusZone(selectedId, true);
      else setHomeCamera(true);
    } else {
      applyMapCamera();
      applyFpCamera();
    }
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function tweenMapCamera(toTarget, toDir, toZoom, duration) {
    cameraTween = {
      start: performance.now(),
      duration: duration || 900,
      fromTarget: camState.target.clone(),
      fromDir: camState.dir.clone().normalize(),
      fromZoom: camState.zoom,
      toTarget: toTarget.clone(),
      toDir: toDir.clone().normalize(),
      toZoom
    };
  }

  function setHomeCamera(immediate) {
    if (immediate) {
      camState.target.copy(home.target);
      camState.dir.copy(home.dir);
      camState.zoom = 1;
      cameraTween = null;
      applyMapCamera();
    } else {
      tweenMapCamera(home.target, home.dir, 1, 760);
    }
  }

  function focusZone(id, immediate) {
    const state = zoneStates.get(id);
    if (!state) return;
    const rec = state.data;
    const target = new THREE.Vector3(rec.x, 0.92, rec.z);
    target.y = 0.88;
    const dir = home.dir.clone();
    const { right, up } = cameraBasis(dir);
    const zoom = viewport.compact ? 1.6 : viewport.aspect < 1.25 ? 1.46 : 1.58;

    if (viewport.compact) {
      // Shift target toward screen-down so the selected zone sits above the bottom sheet.
      // The offset is in world units at the focused zoom level, so it stays clear of the sheet on tall phones.
      target.addScaledVector(up, viewport.portrait ? -4.1 : -2.75);
    } else {
      // Shift target toward screen-left so the selected zone sits right of the profile card.
      target.addScaledVector(right, -1.72 / zoom);
      target.addScaledVector(up, -0.1 / zoom);
    }

    if (immediate) {
      camState.target.copy(target);
      camState.dir.copy(dir);
      camState.zoom = zoom;
      cameraTween = null;
      applyMapCamera();
    } else {
      tweenMapCamera(target, dir, zoom, 950);
    }
  }

  // ---------- Selection ----------
  let selectedId = null;

  function openZone(id) {
    const state = zoneStates.get(id);
    if (!state) return;
    if (mode === "walk") exitWalk();
    selectedId = id;
    zoneList.forEach((item) => {
      const active = item.data.id === id;
      item.targetLift = active ? 0.38 : 0;
      item.labelEl.classList.toggle("is-selected", active);
      item.labelEl.classList.toggle("is-muted", !active);
      item.labelEl.setAttribute("aria-pressed", active ? "true" : "false");
      item.tabEl.classList.toggle("is-active", active);
      item.tabEl.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderInfo(state.data);
    app.classList.add("has-selection");
    infoCard.setAttribute("aria-hidden", "false");
    focusZone(id, false);
  }

  function closeZone(restoreView) {
    if (!selectedId) return;
    selectedId = null;
    zoneList.forEach((item) => {
      item.targetLift = 0;
      item.labelEl.classList.remove("is-selected", "is-muted");
      item.labelEl.setAttribute("aria-pressed", "false");
      item.tabEl.classList.remove("is-active");
      item.tabEl.setAttribute("aria-selected", "false");
    });
    app.classList.remove("has-selection");
    infoCard.setAttribute("aria-hidden", "true");
    if (restoreView !== false) setHomeCamera(false);
  }

  function resetMap() {
    if (mode === "walk") exitWalk();
    closeZone(false);
    setHomeCamera(false);
    showToast("已恢复护理中心全景视角");
  }

  $("closeInfo").addEventListener("click", () => closeZone(true));
  $("resetBtn").addEventListener("click", resetMap);

  // ---------- Map pointer controls ----------
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const mapPointers = new Map();
  let dragMode = null;
  let pointerStart = null;
  let pinchStart = null;
  let hasDragged = false;
  let hoverRaf = 0;
  let lastHoverPoint = null;

  function pointerPosition(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function pickZoneAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, orthoCamera);
    const hits = raycaster.intersectObjects(pickables, false);
    for (const hit of hits) {
      let obj = hit.object;
      while (obj && !obj.userData.zoneId) obj = obj.parent;
      if (obj && obj.userData.zoneId) return obj.userData.zoneId;
    }
    return null;
  }

  function rotateMap(dx, dy) {
    const d = camState.dir.clone().normalize();
    const radius = d.length();
    let theta = Math.atan2(d.x, d.z);
    let phi = Math.acos(Math.max(-1, Math.min(1, d.y / radius)));
    theta -= dx * 0.006;
    phi -= dy * 0.005;
    phi = Math.max(0.38, Math.min(1.28, phi));
    camState.dir.set(radius * Math.sin(phi) * Math.sin(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.cos(theta));
  }

  function panMap(dx, dy, zoom) {
    const d = camState.dir.clone().normalize();
    const { right, up } = cameraBasis(d);
    const wpp = (home.baseHeight / (zoom || camState.zoom)) / viewport.h;
    camState.target.addScaledVector(right, -dx * wpp);
    camState.target.addScaledVector(up, dy * wpp);
    const limitX = 9.5;
    const limitZ = 6.2;
    camState.target.x = Math.max(-limitX, Math.min(limitX, camState.target.x));
    camState.target.z = Math.max(-limitZ, Math.min(limitZ, camState.target.z));
  }

  function onCanvasPointerDown(event) {
    if (mode === "walk") {
      onWalkPointerDown(event);
      return;
    }
    if (event.pointerType === "mouse" && event.button > 2) return;
    cameraTween = null;
    canvas.setPointerCapture(event.pointerId);
    const p = pointerPosition(event);
    mapPointers.set(event.pointerId, { x: event.clientX, y: event.clientY, px: p.x, py: p.y });
    pointerStart = { x: event.clientX, y: event.clientY, time: performance.now() };
    hasDragged = false;

    if (mapPointers.size === 1) {
      dragMode = event.button === 2 || event.button === 1 || event.shiftKey ? "pan" : "rotate";
    } else if (mapPointers.size === 2) {
      const pts = Array.from(mapPointers.values());
      dragMode = "pinch";
      const dx = pts[0].x - pts[1].x;
      const dy = pts[0].y - pts[1].y;
      pinchStart = {
        distance: Math.hypot(dx, dy),
        cx: (pts[0].x + pts[1].x) / 2,
        cy: (pts[0].y + pts[1].y) / 2,
        zoom: camState.zoom
      };
      hasDragged = true;
    }
    canvas.classList.add("is-dragging");
    event.preventDefault();
  }

  function onCanvasPointerMove(event) {
    if (mode === "walk") {
      onWalkPointerMove(event);
      return;
    }
    const active = mapPointers.get(event.pointerId);
    if (!active) {
      if (event.pointerType === "mouse") scheduleHover(event.clientX, event.clientY);
      return;
    }
    const prevX = active.x;
    const prevY = active.y;
    active.x = event.clientX;
    active.y = event.clientY;
    const dx = event.clientX - prevX;
    const dy = event.clientY - prevY;

    if (pointerStart && Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 5) hasDragged = true;
    if (dragMode === "pinch" && mapPointers.size >= 2) {
      const pts = Array.from(mapPointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const cx = (pts[0].x + pts[1].x) / 2;
      const cy = (pts[0].y + pts[1].y) / 2;
      if (pinchStart && pinchStart.distance > 0) {
        camState.zoom = Math.max(0.72, Math.min(2.35, pinchStart.zoom * (dist / pinchStart.distance)));
        panMap(cx - pinchStart.cx, cy - pinchStart.cy, camState.zoom);
        pinchStart.cx = cx;
        pinchStart.cy = cy;
      }
    } else if (dragMode === "pan") {
      panMap(dx, dy, camState.zoom);
    } else if (dragMode === "rotate") {
      rotateMap(dx, dy);
    }
    applyMapCamera();
    event.preventDefault();
  }

  function onCanvasPointerUp(event) {
    if (mode === "walk") {
      onWalkPointerUp(event);
      return;
    }
    const wasSingle = mapPointers.size === 1;
    mapPointers.delete(event.pointerId);
    if (mapPointers.size === 0) {
      canvas.classList.remove("is-dragging");
      if (pointerStart && !hasDragged && performance.now() - pointerStart.time < 420) {
        const picked = pickZoneAt(event.clientX, event.clientY);
        if (picked) openZone(picked);
      }
      dragMode = null;
      pinchStart = null;
      pointerStart = null;
    } else if (wasSingle && mapPointers.size === 1) {
      const remaining = Array.from(mapPointers.values())[0];
      dragMode = remaining.pan || "rotate";
      pointerStart = { x: remaining.x, y: remaining.y, time: performance.now() };
      pinchStart = null;
    }
    try { canvas.releasePointerCapture(event.pointerId); } catch (error) { /* noop */ }
  }

  function scheduleHover(x, y) {
    lastHoverPoint = { x, y };
    if (hoverRaf) return;
    hoverRaf = requestAnimationFrame(() => {
      hoverRaf = 0;
      if (!lastHoverPoint || mode === "walk") return;
      const zone = pickZoneAt(lastHoverPoint.x, lastHoverPoint.y);
      canvas.classList.toggle("is-hovering", !!zone);
    });
  }

  canvas.addEventListener("pointerdown", onCanvasPointerDown);
  canvas.addEventListener("pointermove", onCanvasPointerMove);
  canvas.addEventListener("pointerup", onCanvasPointerUp);
  canvas.addEventListener("pointercancel", onCanvasPointerUp);
  canvas.addEventListener("pointerleave", (event) => {
    if (mode === "map" && !mapPointers.has(event.pointerId)) canvas.classList.remove("is-hovering");
  });
  canvas.addEventListener("contextmenu", (event) => event.preventDefault());
  canvas.addEventListener("wheel", (event) => {
    if (mode === "walk") return;
    cameraTween = null;
    camState.zoom = Math.max(0.72, Math.min(2.45, camState.zoom * Math.exp(-event.deltaY * 0.001)));
    applyMapCamera();
    event.preventDefault();
  }, { passive: false });

  // ---------- First-person mode ----------
  const walkState = {
    pos: new THREE.Vector3(-2.05, FLOOR_Y + 1.48, 0.95),
    yaw: -0.06,
    pitch: -0.08,
    keys: Object.create(null),
    joyX: 0,
    joyY: 0,
    lookPointer: null,
    lookX: 0,
    lookY: 0,
    moving: 0,
    step: 0,
    joyPointer: null,
    location: "护理中心 · 公共走廊"
  };
  let mode = "map";

  const EYE_HEIGHT = FLOOR_Y + 1.48;
  const MOVE_BOUNDS = { minX: -8.72, maxX: 8.72, minZ: -5.15, maxZ: 5.15 };
  const allColliders = globalColliders.slice();
  zoneList.forEach((state) => state.collidersWorld.forEach((c) => allColliders.push(c)));

  function collidesAt(x, z) {
    const radius = 0.24;
    if (x < MOVE_BOUNDS.minX + radius || x > MOVE_BOUNDS.maxX - radius || z < MOVE_BOUNDS.minZ + radius || z > MOVE_BOUNDS.maxZ - radius) return true;
    for (let i = 0; i < allColliders.length; i++) {
      const c = allColliders[i];
      if (x > c[0] - radius && x < c[1] + radius && z > c[2] - radius && z < c[3] + radius) return true;
    }
    return false;
  }

  function applyFpCamera() {
    const cp = Math.cos(walkState.pitch);
    const forward = new THREE.Vector3(
      Math.sin(walkState.yaw) * cp,
      Math.sin(walkState.pitch),
      -Math.cos(walkState.yaw) * cp
    );
    fpCamera.position.copy(walkState.pos);
    fpCamera.up.set(0, 1, 0);
    fpCamera.lookAt(walkState.pos.clone().add(forward));
    fpCamera.updateMatrixWorld(true);
  }

  function nearestZone(x, z) {
    let nearest = null;
    let best = Infinity;
    zoneList.forEach((state) => {
      const rec = state.data;
      const dx = Math.max(Math.abs(x - rec.x) - rec.w / 2, 0);
      const dz = Math.max(Math.abs(z - rec.z) - rec.d / 2, 0);
      const dist = Math.hypot(dx, dz);
      if (dist < 0.52 && dist < best) {
        best = dist;
        nearest = rec;
      }
    });
    return nearest;
  }

  function updateWalkLocation() {
    const z = nearestZone(walkState.pos.x, walkState.pos.z);
    const next = z ? "护理中心 · " + z.name : "护理中心 · 公共走廊";
    if (next !== walkState.location) {
      walkState.location = next;
      $("walkLocation").textContent = next;
    }
  }

  function enterWalk(zoneId) {
    if (mode === "walk") return;
    mode = "walk";
    app.classList.remove("map-mode");
    app.classList.add("walk-mode");
    $("walkHud").setAttribute("aria-hidden", "false");
    for (const key of Object.keys(walkState.keys)) delete walkState.keys[key];
    walkState.joyX = 0;
    walkState.joyY = 0;
    walkState.pitch = -0.075;
    walkState.lookPointer = null;
    canvas.classList.remove("is-hovering", "is-dragging");
    mapPointers.clear();
    cameraTween = null;
    resetJoystickVisual();

    if (zoneId && zoneStates.has(zoneId)) {
      const rec = zoneStates.get(zoneId).data;
      walkState.pos.set(rec.walk.x, EYE_HEIGHT, rec.walk.z);
      walkState.yaw = rec.walk.yaw;
    } else {
      walkState.pos.set(-2.05, EYE_HEIGHT, 0.95);
      walkState.yaw = -0.06;
    }
    updateWalkLocation();
    applyFpCamera();
    showToast(zoneId ? "已抵达" + zoneStates.get(zoneId).data.name + "入口" : "漫游已开启：W A S D 行走，拖动画面环顾");
  }

  function exitWalk() {
    if (mode !== "walk") return;
    mode = "map";
    app.classList.remove("walk-mode");
    app.classList.add("map-mode");
    $("walkHud").setAttribute("aria-hidden", "true");
    walkState.lookPointer = null;
    walkState.joyPointer = null;
    walkState.joyX = 0;
    walkState.joyY = 0;
    for (const key of Object.keys(walkState.keys)) delete walkState.keys[key];
    resetJoystickVisual();
    applyMapCamera();
  }

  function onWalkPointerDown(event) {
    if (event.target !== canvas) return;
    walkState.lookPointer = event.pointerId;
    walkState.lookX = event.clientX;
    walkState.lookY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add("is-dragging");
    event.preventDefault();
  }

  function onWalkPointerMove(event) {
    if (walkState.lookPointer !== event.pointerId) return;
    const dx = event.clientX - walkState.lookX;
    const dy = event.clientY - walkState.lookY;
    walkState.lookX = event.clientX;
    walkState.lookY = event.clientY;
    walkState.yaw += dx * 0.0042;
    walkState.pitch = Math.max(-0.66, Math.min(0.54, walkState.pitch - dy * 0.0034));
    applyFpCamera();
    event.preventDefault();
  }

  function onWalkPointerUp(event) {
    if (walkState.lookPointer !== event.pointerId) return;
    walkState.lookPointer = null;
    canvas.classList.remove("is-dragging");
    try { canvas.releasePointerCapture(event.pointerId); } catch (error) { /* noop */ }
  }

  function resetJoystickVisual() {
    const knob = $("joystickKnob");
    if (knob) knob.style.transform = "translate(-50%, -50%)";
  }

  function setupJoystick() {
    const area = $("joystick");
    const knob = $("joystickKnob");
    if (!area || !knob) return;
    const update = (event) => {
      const ring = area.querySelector(".joystick-ring").getBoundingClientRect();
      const cx = ring.left + ring.width / 2;
      const cy = ring.top + ring.height / 2;
      let dx = event.clientX - cx;
      let dy = event.clientY - cy;
      const max = ring.width * 0.31;
      const len = Math.hypot(dx, dy);
      if (len > max) {
        dx = dx / len * max;
        dy = dy / len * max;
      }
      knob.style.transform = "translate(calc(-50% + " + dx.toFixed(1) + "px), calc(-50% + " + dy.toFixed(1) + "px))";
      walkState.joyX = dx / max;
      walkState.joyY = dy / max;
    };
    area.addEventListener("pointerdown", (event) => {
      if (mode !== "walk") return;
      walkState.joyPointer = event.pointerId;
      area.setPointerCapture(event.pointerId);
      update(event);
      event.preventDefault();
      event.stopPropagation();
    });
    area.addEventListener("pointermove", (event) => {
      if (walkState.joyPointer !== event.pointerId) return;
      update(event);
      event.preventDefault();
      event.stopPropagation();
    });
    const end = (event) => {
      if (walkState.joyPointer !== event.pointerId) return;
      walkState.joyPointer = null;
      walkState.joyX = 0;
      walkState.joyY = 0;
      resetJoystickVisual();
      try { area.releasePointerCapture(event.pointerId); } catch (error) { /* noop */ }
      event.preventDefault();
      event.stopPropagation();
    };
    area.addEventListener("pointerup", end);
    area.addEventListener("pointercancel", end);
  }

  function updateWalk(dt) {
    const k = walkState.keys;
    let ix = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0) + walkState.joyX;
    let iy = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0) - walkState.joyY;
    const len = Math.hypot(ix, iy);
    if (len > 1) {
      ix /= len;
      iy /= len;
    }
    const speed = (k.ShiftLeft || k.ShiftRight ? 3.25 : 2.15);
    const fwdX = Math.sin(walkState.yaw);
    const fwdZ = -Math.cos(walkState.yaw);
    const rightX = Math.cos(walkState.yaw);
    const rightZ = Math.sin(walkState.yaw);
    const moveX = (fwdX * iy + rightX * ix) * speed * dt;
    const moveZ = (fwdZ * iy + rightZ * ix) * speed * dt;

    if (Math.abs(moveX) > 0.00001) {
      const nx = walkState.pos.x + moveX;
      if (!collidesAt(nx, walkState.pos.z)) walkState.pos.x = nx;
    }
    if (Math.abs(moveZ) > 0.00001) {
      const nz = walkState.pos.z + moveZ;
      if (!collidesAt(walkState.pos.x, nz)) walkState.pos.z = nz;
    }
    walkState.moving += ((len > 0.04 ? 1 : 0) - walkState.moving) * Math.min(1, dt * 9);
    if (walkState.moving > 0.02) walkState.step += dt * 9.2;
    walkState.pos.y = EYE_HEIGHT + Math.sin(walkState.step) * 0.024 * walkState.moving;
    updateWalkLocation();
    applyFpCamera();
  }

  $("walkBtn").addEventListener("click", () => enterWalk());
  $("exitWalkBtn").addEventListener("click", exitWalk);
  $("walkZoneBtn").addEventListener("click", () => {
    if (selectedId) enterWalk(selectedId);
  });
  setupJoystick();

  window.addEventListener("keydown", (event) => {
    if (mode !== "walk") {
      if (event.key === "Escape" && selectedId) closeZone(true);
      return;
    }
    if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "ShiftLeft", "ShiftRight"].includes(event.code)) {
      walkState.keys[event.code] = true;
      event.preventDefault();
    }
    if (event.key === "Escape") exitWalk();
  });
  window.addEventListener("keyup", (event) => {
    delete walkState.keys[event.code];
  });
  window.addEventListener("blur", () => {
    for (const key of Object.keys(walkState.keys)) delete walkState.keys[key];
  });

  // ---------- Label projection ----------
  const projectedPoint = new THREE.Vector3();
  function updateLabels() {
    if (mode !== "map") return;
    const w = viewport.w;
    const h = viewport.h;
    zoneList.forEach((state) => {
      const rec = state.data;
      projectedPoint.set(rec.x, FLOOR_Y + state.lift + rec.labelY, rec.z);
      projectedPoint.project(orthoCamera);
      const sx = (projectedPoint.x * 0.5 + 0.5) * w;
      const sy = (-projectedPoint.y * 0.5 + 0.5) * h;
      const visible = projectedPoint.z > -1 && projectedPoint.z < 1 && sx > -70 && sx < w + 70 && sy > -30 && sy < h + 30;
      state.labelEl.style.display = visible ? "flex" : "none";
      if (visible) {
        state.labelEl.style.left = sx.toFixed(1) + "px";
        state.labelEl.style.top = (sy - (viewport.compact ? 3 : 4)).toFixed(1) + "px";
      }
    });
  }

  // ---------- Animation loop ----------
  const clock = new THREE.Clock();
  let elapsed = 0;

  function easeZone(dt) {
    const smooth = 1 - Math.exp(-Math.min(dt, 0.05) * 9.5);
    zoneList.forEach((state) => {
      const active = state.data.id === selectedId;
      state.lift += (state.targetLift - state.lift) * smooth;
      const targetScale = active ? 1.058 : 1;
      state.scale += (targetScale - state.scale) * smooth;
      state.group.position.y = FLOOR_Y + state.lift;
      state.group.scale.setScalar(state.scale);
      state.floorMat.emissiveIntensity += ((active ? 0.32 : 0) - state.floorMat.emissiveIntensity) * smooth;
      state.accentMat.emissive.set(state.data.accent);
      state.accentMat.emissiveIntensity += ((active ? 0.12 : 0) - state.accentMat.emissiveIntensity) * smooth;
      const targetOpacity = active ? 0.27 + Math.sin(elapsed * 3.8) * 0.055 : 0;
      state.haloMat.opacity += (targetOpacity - state.haloMat.opacity) * Math.min(1, dt * 7);
      const haloScale = active ? 1 + Math.sin(elapsed * 3.8) * 0.009 : 1;
      state.halo.scale.set(haloScale, 1, haloScale);
      state.light.intensity += ((active ? 1.3 + Math.sin(elapsed * 3.8) * 0.18 : 0) - state.light.intensity) * smooth;
    });
  }

  function updateCameraTween(now) {
    if (!cameraTween) return;
    const t = Math.min(1, (now - cameraTween.start) / cameraTween.duration);
    const e = easeInOutCubic(t);
    camState.target.lerpVectors(cameraTween.fromTarget, cameraTween.toTarget, e);
    camState.dir.copy(cameraTween.fromDir).lerp(cameraTween.toDir, e).normalize();
    camState.zoom = cameraTween.fromZoom + (cameraTween.toZoom - cameraTween.fromZoom) * e;
    applyMapCamera();
    if (t >= 1) cameraTween = null;
  }

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;
    easeZone(dt);

    if (mode === "walk") {
      updateWalk(dt);
      renderer.render(scene, fpCamera);
    } else {
      updateCameraTween(now);
      renderer.render(scene, orthoCamera);
      updateLabels();
    }
  }

  // ---------- Responsive + startup ----------
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => resize(false), 80);
  });
  window.addEventListener("orientationchange", () => {
    window.setTimeout(() => resize(true), 180);
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) clock.getDelta();
  });

  resize(true);
  applyMapCamera();
  renderer.compile(scene, orthoCamera);
  renderer.render(scene, orthoCamera);
  updateLabels();
  requestAnimationFrame(animate);
  window.setTimeout(() => app.classList.add("is-ready"), 360);

  // Optional URL parameters make the map easy to embed or deep-link:
  // ?zone=diabetes opens a profile and ?mode=walk starts first-person roaming.
  const startupParams = new URLSearchParams(window.location.search);
  const startupZone = startupParams.get("zone");
  if (startupZone && zoneStates.has(startupZone)) {
    window.setTimeout(() => openZone(startupZone), 420);
  }
  if (startupParams.get("mode") === "walk") {
    window.setTimeout(() => enterWalk(startupZone && zoneStates.has(startupZone) ? startupZone : null), 520);
  }

  // A small public debug/API surface is useful when embedding the map later.
  window.NursingCenterMap = {
    openZone,
    closeZone: () => closeZone(true),
    enterWalk,
    exitWalk,
    resetMap,
    getState: () => ({
      mode,
      selectedId,
      map: { x: camState.target.x, y: camState.target.y, z: camState.target.z, zoom: camState.zoom },
      walk: { x: walkState.pos.x, y: walkState.pos.y, z: walkState.pos.z, yaw: walkState.yaw, pitch: walkState.pitch }
    }),
    zones: zoneData.map((z) => ({ id: z.id, name: z.name }))
  };
})();
