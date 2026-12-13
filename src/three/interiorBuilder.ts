import * as THREE from 'three';
import type { ProjectItem } from '../utils/validation';

export interface CameraPreset {
  id: string;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface BuiltInteriorScene {
  group: THREE.Group;
  presets: CameraPreset[];
  dispose: () => void;
}

function createConcreteTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#bcc3cc';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 1800; i += 1) {
      const x = (i * 73) % 512;
      const y = (i * 137) % 512;
      const shade = i % 2 === 0 ? 'rgba(65, 74, 86, 0.14)' : 'rgba(255, 255, 255, 0.12)';
      ctx.fillStyle = shade;
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.38)';
    ctx.lineWidth = 2;
    for (let y = 128; y < 512; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createLimestoneTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#cfc9be';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 6) {
      ctx.fillStyle = y % 12 === 0 ? 'rgba(130, 122, 110, 0.18)' : 'rgba(255, 252, 245, 0.12)';
      ctx.fillRect(0, y, 512, 3);
    }
    ctx.strokeStyle = 'rgba(105, 100, 92, 0.34)';
    ctx.lineWidth = 1.5;
    for (let x = 128; x < 512; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createOakTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c5a67c';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? 'rgba(138, 102, 58, 0.18)' : 'rgba(225, 198, 158, 0.15)';
      ctx.fillRect(0, y, 512, 2);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createEditorialSpreadTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8f7f3';
    ctx.fillRect(0, 0, 512, 384);
    ctx.fillStyle = '#e2e0d8';
    ctx.fillRect(253, 0, 6, 384);

    // Left page architectural wireframe graphic
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 54, 174, 128);
    ctx.beginPath();
    ctx.moveTo(42, 182);
    ctx.lineTo(129, 94);
    ctx.lineTo(216, 182);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    for (let row = 0; row < 5; row += 1) {
      ctx.fillRect(42, 214 + row * 18, 168 - (row % 2) * 32, 6);
    }

    // Right page monograph photo plate + caption columns
    ctx.fillStyle = '#475569';
    ctx.fillRect(288, 54, 182, 134);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(310, 78, 138, 84);
    ctx.fillStyle = '#334155';
    for (let row = 0; row < 4; row += 1) {
      ctx.fillRect(288, 214 + row * 18, 82, 5);
      ctx.fillRect(386, 214 + row * 18, 82, 5);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function buildProjectInteriorScene(
  projectId: ProjectItem['id'],
  maxAnisotropy: number,
  isSoftwareGl: boolean,
): BuiltInteriorScene {
  const root = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  const glassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.82,
      transparent: true,
      opacity: isSoftwareGl ? 0.35 : 0.9,
      ior: 1.5,
      depthWrite: false,
    }),
  );

  const darkSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.32,
      metalness: 0.85,
    }),
  );

  const oakTex = trackTex(createOakTexture(maxAnisotropy));
  const oakMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: oakTex,
      roughness: 0.72,
      metalness: 0.04,
    }),
  );

  const bronzeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x926b3f,
      roughness: 0.28,
      metalness: 0.88,
    }),
  );

  if (projectId === 'pabellon-norte') {
    const concreteTex = trackTex(createConcreteTexture(maxAnisotropy));
    const concreteMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: concreteTex,
        roughness: 0.86,
        metalness: 0.02,
      }),
    );
    const terrazzoMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe2e6eb,
        roughness: 0.42,
        metalness: 0.05,
      }),
    );

    // 1. Floor slab & water pool rim
    const floor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(8.4, 0.24, 6.2)), terrazzoMat);
    floor.position.set(0, -0.12, 0);
    floor.receiveShadow = true;
    root.add(floor);

    const waterRim = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(9.6, 0.08, 7.2)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.14, metalness: 0.25 })),
    );
    waterRim.position.set(0.4, -0.24, 0.3);
    root.add(waterRim);

    // 2. Concrete back & left walls (cutaway L-shape)
    const backWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(8.4, 3.2, 0.28)), concreteMat);
    backWall.position.set(0, 1.6, -2.96);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    root.add(backWall);

    const leftWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 3.2, 6.0)), concreteMat);
    leftWall.position.set(-4.06, 1.6, 0);
    leftWall.castShadow = true;
    leftWall.receiveShadow = true;
    root.add(leftWall);

    // 3. Cantilevered roof with skylight aperture (2 beams)
    const roofBack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(8.8, 0.22, 3.1)), concreteMat);
    roofBack.position.set(0.1, 3.31, -1.65);
    roofBack.castShadow = true;
    root.add(roofBack);

    const roofFront = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(8.8, 0.22, 2.2)), concreteMat);
    roofFront.position.set(0.1, 3.31, 2.15);
    roofFront.castShadow = true;
    root.add(roofFront);

    // 4. Glass facade mullions & glazing on right edge
    for (let i = 0; i < 4; i += 1) {
      const mullion = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 3.2, 0.08)), darkSteelMat);
      mullion.position.set(4.12, 1.6, -2.4 + i * 1.6);
      mullion.castShadow = true;
      root.add(mullion);
    }
    const glassWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 3.15, 5.6)), glassMat);
    glassWall.position.set(4.12, 1.58, -0.05);
    glassWall.renderOrder = 2;
    root.add(glassWall);

    // 5. Composite 4-part oak gallery bench
    const benchGroup = new THREE.Group();
    const benchTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.6, 0.1, 0.72)), oakMat);
    benchTop.position.set(0, 0.44, 0);
    benchTop.castShadow = true;
    benchGroup.add(benchTop);

    const legGeo = trackGeo(new THREE.BoxGeometry(0.12, 0.4, 0.58));
    [-1.02, 1.02].forEach((lx) => {
      const leg = new THREE.Mesh(legGeo, darkSteelMat);
      leg.position.set(lx, 0.2, 0);
      leg.castShadow = true;
      benchGroup.add(leg);
    });
    const stretcher = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.04, 0.05, 0.06)), darkSteelMat);
    stretcher.position.set(0, 0.16, 0);
    benchGroup.add(stretcher);
    benchGroup.position.set(-0.8, 0, 0.35);
    root.add(benchGroup);

    // 6. Sculptural architectural plinth + bronze pavilion maquette (3 parts)
    const plinthGroup = new THREE.Group();
    const plinthBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.1, 0.92, 1.1)), concreteMat);
    plinthBody.position.set(0, 0.46, 0);
    plinthBody.castShadow = true;
    plinthBody.receiveShadow = true;
    plinthGroup.add(plinthBody);

    const maquetteBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.68, 0.04, 0.56)), darkSteelMat);
    maquetteBase.position.set(0, 0.94, 0);
    plinthGroup.add(maquetteBase);

    const maquetteVolume = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.22, 0.34)), bronzeMat);
    maquetteVolume.position.set(0, 1.07, 0);
    maquetteVolume.castShadow = true;
    plinthGroup.add(maquetteVolume);

    plinthGroup.position.set(2.0, 0, -0.8);
    root.add(plinthGroup);

    // 7. Suspended track lighting bar + 3 spot cylinders
    const trackBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.8, 0.05, 0.06)), darkSteelMat);
    trackBar.position.set(0.2, 2.96, -0.8);
    root.add(trackBar);
    const spotGeo = trackGeo(new THREE.CylinderGeometry(0.06, 0.08, 0.18, 16));
    [-1.4, 0.2, 1.8].forEach((sx) => {
      const spot = new THREE.Mesh(spotGeo, darkSteelMat);
      spot.position.set(sx, 2.86, -0.8);
      spot.rotation.x = 0.35;
      root.add(spot);
    });

    return {
      group: root,
      presets: [
        { id: 'overview', label: 'Vista general', position: [5.8, 3.4, 6.2], target: [0.2, 1.1, -0.4] },
        { id: 'detail', label: 'Detalle interior', position: [0.2, 1.55, 3.4], target: [0.8, 1.05, -0.8] },
        { id: 'axon', label: 'Perspectiva alta', position: [6.4, 6.0, 5.4], target: [0, 0.8, -0.2] },
      ],
      dispose: () => {
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
      },
    };
  }

  if (projectId === 'fundacion-caliza') {
    const limestoneTex = trackTex(createLimestoneTexture(maxAnisotropy));
    const limestoneMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: limestoneTex,
        roughness: 0.82,
        metalness: 0.03,
      }),
    );
    const honedFloorMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        roughness: 0.34,
        metalness: 0.08,
      }),
    );

    const floor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(8.6, 0.24, 6.4)), honedFloorMat);
    floor.position.set(0, -0.12, 0);
    floor.receiveShadow = true;
    root.add(floor);

    const backWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(8.6, 3.6, 0.3)), limestoneMat);
    backWall.position.set(0, 1.8, -3.05);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    root.add(backWall);

    const leftWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.3, 3.6, 6.2)), limestoneMat);
    leftWall.position.set(-4.15, 1.8, 0);
    leftWall.castShadow = true;
    leftWall.receiveShadow = true;
    root.add(leftWall);

    // Clerestory beams across ceiling
    const beamGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.34, 6.0));
    [-2.4, -0.6, 1.2, 3.0].forEach((bx) => {
      const beam = new THREE.Mesh(beamGeo, darkSteelMat);
      beam.position.set(bx, 3.45, 0);
      beam.castShadow = true;
      root.add(beam);
    });

    // 3 composite framed artworks along limestone walls
    const artPositions: [number, number, number, number][] = [
      [-1.8, 1.75, -2.86, 0],
      [1.2, 1.75, -2.86, 0],
      [-3.96, 1.75, -0.2, Math.PI / 2],
    ];
    const artAccentColors = [0x1e3a8a, 0x0f172a, 0x334155];
    artPositions.forEach(([ax, ay, az, rotY], idx) => {
      const frameGroup = new THREE.Group();
      const outerFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.5, 1.15, 0.06)), darkSteelMat);
      frameGroup.add(outerFrame);

      const matBoard = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.36, 1.01, 0.07)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 })),
      );
      frameGroup.add(matBoard);

      const artwork = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.92, 0.64, 0.08)),
        trackMat(new THREE.MeshStandardMaterial({ color: artAccentColors[idx], roughness: 0.65 })),
      );
      frameGroup.add(artwork);

      frameGroup.position.set(ax, ay, az);
      frameGroup.rotation.y = rotY;
      root.add(frameGroup);
    });

    // Engraved limestone wayfinding stele (3 parts)
    const steleGroup = new THREE.Group();
    const stelePlinth = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.92, 0.08, 0.48)), darkSteelMat);
    stelePlinth.position.set(0, 0.04, 0);
    steleGroup.add(stelePlinth);

    const steleColumn = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 1.48, 0.28)), limestoneMat);
    steleColumn.position.set(0, 0.82, 0);
    steleColumn.castShadow = true;
    steleGroup.add(steleColumn);

    const steleBand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.78, 0.14, 0.3)), bronzeMat);
    steleBand.position.set(0, 1.24, 0);
    steleGroup.add(steleBand);

    steleGroup.position.set(2.5, 0, 0.9);
    steleGroup.rotation.y = -0.32;
    root.add(steleGroup);

    // Central limestone bench
    const benchBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.2, 0.36, 0.56)), darkSteelMat);
    benchBase.position.set(-0.4, 0.18, 0.5);
    benchBase.castShadow = true;
    root.add(benchBase);
    const benchSlab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.45, 0.1, 0.72)), limestoneMat);
    benchSlab.position.set(-0.4, 0.41, 0.5);
    benchSlab.castShadow = true;
    root.add(benchSlab);

    return {
      group: root,
      presets: [
        { id: 'overview', label: 'Vista general', position: [5.6, 3.2, 5.8], target: [-0.4, 1.2, -0.6] },
        { id: 'detail', label: 'Detalle interior', position: [1.4, 1.45, 3.1], target: [2.1, 1.1, 0.4] },
        { id: 'axon', label: 'Perspectiva alta', position: [6.0, 5.8, 5.2], target: [-0.2, 1.0, -0.4] },
      ],
      dispose: () => {
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
      },
    };
  }

  // 'monografia-formas' — Reading room / editorial atelier interior
  const spreadTex = trackTex(createEditorialSpreadTexture(maxAnisotropy));
  const plasterMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe5e7eb,
      roughness: 0.88,
      metalness: 0.02,
    }),
  );
  const spreadMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: spreadTex,
      roughness: 0.78,
      metalness: 0.02,
    }),
  );
  const linenMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc2b9a7,
      roughness: 0.9,
      metalness: 0.02,
    }),
  );

  const floor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(7.8, 0.22, 5.8)), oakMat);
  floor.position.set(0, -0.11, 0);
  floor.receiveShadow = true;
  root.add(floor);

  const backWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(7.8, 3.2, 0.24)), plasterMat);
  backWall.position.set(0, 1.6, -2.78);
  backWall.receiveShadow = true;
  root.add(backWall);

  const leftWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 3.2, 5.6)), plasterMat);
  leftWall.position.set(-3.78, 1.6, 0);
  leftWall.receiveShadow = true;
  root.add(leftWall);

  // Archival shelving unit on back wall (6+ parts)
  const shelfGroup = new THREE.Group();
  const sideGeo = trackGeo(new THREE.BoxGeometry(0.06, 2.2, 0.42));
  [-1.2, 0, 1.2].forEach((sx) => {
    const upright = new THREE.Mesh(sideGeo, oakMat);
    upright.position.set(sx, 1.1, 0);
    upright.castShadow = true;
    shelfGroup.add(upright);
  });
  const plankGeo = trackGeo(new THREE.BoxGeometry(2.46, 0.05, 0.42));
  [0.2, 0.85, 1.5, 2.15].forEach((sy) => {
    const plank = new THREE.Mesh(plankGeo, oakMat);
    plank.position.set(0, sy, 0);
    plank.castShadow = true;
    shelfGroup.add(plank);
  });
  // Monograph stacks on shelf
  const stackGeo = trackGeo(new THREE.BoxGeometry(0.32, 0.36, 0.26));
  [-0.85, -0.45, 0.42, 0.84].forEach((bx, idx) => {
    const stack = new THREE.Mesh(stackGeo, idx % 2 === 0 ? linenMat : darkSteelMat);
    stack.position.set(bx, 1.06, 0);
    stack.castShadow = true;
    shelfGroup.add(stack);
  });
  shelfGroup.position.set(-1.3, 0, -2.42);
  root.add(shelfGroup);

  // Reading table (top + 4 legs)
  const tableGroup = new THREE.Group();
  const tableTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.8, 0.1, 1.45)), oakMat);
  tableTop.position.set(0, 0.76, 0);
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  tableGroup.add(tableTop);

  const tableLegGeo = trackGeo(new THREE.BoxGeometry(0.08, 0.72, 0.08));
  [
    [-1.24, -0.58],
    [1.24, -0.58],
    [-1.24, 0.58],
    [1.24, 0.58],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(tableLegGeo, darkSteelMat);
    leg.position.set(lx, 0.36, lz);
    leg.castShadow = true;
    tableGroup.add(leg);
  });

  // Open hardcover monograph on reading cradle
  const bookBoard = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.96, 0.04, 0.68)), linenMat);
  bookBoard.position.set(-0.2, 0.85, 0.06);
  bookBoard.rotation.x = 0.14;
  bookBoard.castShadow = true;
  tableGroup.add(bookBoard);

  const bookSpread = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.9, 0.03, 0.62)), spreadMat);
  bookSpread.position.set(-0.2, 0.88, 0.06);
  bookSpread.rotation.x = 0.14;
  tableGroup.add(bookSpread);

  // Brass reading lamp (4 parts)
  const lampBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.16, 0.04, 24)), bronzeMat);
  lampBase.position.set(0.85, 0.83, -0.3);
  tableGroup.add(lampBase);
  const lampStem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.52, 12)), bronzeMat);
  lampStem.position.set(0.85, 1.1, -0.3);
  tableGroup.add(lampStem);
  const lampArm = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.025, 0.025)), bronzeMat);
  lampArm.position.set(0.73, 1.35, -0.3);
  tableGroup.add(lampArm);
  const lampShade = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.16, 0.14, 20)), darkSteelMat);
  lampShade.position.set(0.62, 1.29, -0.3);
  tableGroup.add(lampShade);

  tableGroup.position.set(0.45, 0, 0.45);
  root.add(tableGroup);

  return {
    group: root,
    presets: [
      { id: 'overview', label: 'Vista general', position: [4.8, 2.9, 5.1], target: [0.1, 0.9, -0.2] },
      { id: 'detail', label: 'Detalle interior', position: [0.8, 1.65, 2.1], target: [0.3, 0.9, 0.45] },
      { id: 'axon', label: 'Perspectiva alta', position: [5.4, 5.2, 4.8], target: [0, 0.7, -0.3] },
    ],
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
