import * as THREE from 'three';
import { getEyeSkinConfig, type AccessoryStyle, type EyeSkinConfig, type WingStyle } from './eyeSkins';
import type { EyeballExpression, EyeSkinId } from './types';

interface WingRig {
  pivot: THREE.Group;
  side: -1 | 1;
  variants: Record<WingStyle, THREE.Group>;
}

interface OrbitMote {
  mesh: THREE.Mesh;
  radius: number;
  speed: number;
  phase: number;
  yAmp: number;
}

const _tmpColor = new THREE.Color();

/** Builds the 6 genuinely distinct 3D wing architectures shared across both flanks. */
function buildWingGeometries() {
  // 1. Bat wing (classic scalloped fantasy wing)
  const batShape = new THREE.Shape();
  batShape.moveTo(0, 0.06);
  batShape.quadraticCurveTo(0.45, 0.62, 1.05, 0.78);
  batShape.quadraticCurveTo(1.22, 0.72, 1.15, 0.42);
  batShape.quadraticCurveTo(0.95, 0.24, 1.02, -0.08);
  batShape.quadraticCurveTo(0.76, -0.06, 0.68, -0.34);
  batShape.quadraticCurveTo(0.42, -0.18, 0.28, -0.36);
  batShape.quadraticCurveTo(0.12, -0.22, 0, -0.1);
  batShape.closePath();
  const batMembrane = new THREE.ExtrudeGeometry(batShape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
    curveSegments: 12,
  });

  // 2. Dragon wing (larger spiked sweeping crest)
  const dragonShape = new THREE.Shape();
  dragonShape.moveTo(0, 0.08);
  dragonShape.quadraticCurveTo(0.48, 0.85, 1.18, 1.02);
  dragonShape.lineTo(1.42, 0.82);
  dragonShape.quadraticCurveTo(1.12, 0.48, 1.32, 0.2);
  dragonShape.quadraticCurveTo(0.96, 0.05, 1.02, -0.28);
  dragonShape.quadraticCurveTo(0.68, -0.12, 0.56, -0.45);
  dragonShape.quadraticCurveTo(0.28, -0.22, 0, -0.12);
  dragonShape.closePath();
  const dragonMembrane = new THREE.ExtrudeGeometry(dragonShape, {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.016,
    bevelSegments: 2,
    curveSegments: 10,
  });

  // 3. Feathered Angel/Solar wing (layered curved feather blades)
  const featherShape = new THREE.Shape();
  featherShape.moveTo(0, 0.06);
  featherShape.quadraticCurveTo(0.35, 0.58, 1.08, 0.72);
  featherShape.quadraticCurveTo(1.26, 0.56, 1.12, 0.26);
  featherShape.quadraticCurveTo(0.82, 0.14, 0.94, -0.02);
  featherShape.quadraticCurveTo(0.68, -0.1, 0.74, -0.24);
  featherShape.quadraticCurveTo(0.46, -0.26, 0.48, -0.38);
  featherShape.quadraticCurveTo(0.18, -0.3, 0, -0.14);
  featherShape.closePath();
  const featheredGeo = new THREE.ExtrudeGeometry(featherShape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 12,
  });

  // 4. Crystal Shard wing (angular faceted prism plates)
  const crystalShard = new THREE.ConeGeometry(0.19, 1.05, 5);
  crystalShard.rotateZ(-Math.PI * 0.42);

  // 5. Cyber/Thunder Blade wing (sharp geometric energy vanes)
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, 0.1);
  bladeShape.lineTo(0.55, 0.65);
  bladeShape.lineTo(1.36, 0.76);
  bladeShape.lineTo(0.95, 0.34);
  bladeShape.lineTo(1.22, 0.14);
  bladeShape.lineTo(0.76, -0.04);
  bladeShape.lineTo(0.92, -0.28);
  bladeShape.lineTo(0.36, -0.14);
  bladeShape.lineTo(0, -0.12);
  bladeShape.closePath();
  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
    depth: 0.04,
    bevelEnabled: false,
  });

  // 6. Spectral/Ghost wing (wispy flowing ribbons)
  const spectralShape = new THREE.Shape();
  spectralShape.moveTo(0, 0.08);
  spectralShape.quadraticCurveTo(0.42, 0.56, 1.16, 0.48);
  spectralShape.quadraticCurveTo(0.84, 0.24, 1.24, 0.02);
  spectralShape.quadraticCurveTo(0.72, -0.12, 0.94, -0.36);
  spectralShape.quadraticCurveTo(0.42, -0.26, 0.18, -0.48);
  spectralShape.quadraticCurveTo(0.06, -0.24, 0, -0.12);
  spectralShape.closePath();
  const spectralGeo = new THREE.ExtrudeGeometry(spectralShape, {
    depth: 0.032,
    bevelEnabled: false,
    curveSegments: 12,
  });

  const armBoneCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.05, 0.0),
    new THREE.Vector3(0.46, 0.56, 0.0),
    new THREE.Vector3(1.06, 0.76, 0.0),
  ]);
  const armBone = new THREE.TubeGeometry(armBoneCurve, 10, 0.062, 8, false);

  const ribCurve1 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.46, 0.54, 0.0),
    new THREE.Vector3(0.74, 0.14, 0.0),
    new THREE.Vector3(0.96, -0.06, 0.0),
  ]);
  const rib1 = new THREE.TubeGeometry(ribCurve1, 7, 0.04, 6, false);

  const ribCurve2 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.32, 0.36, 0.0),
    new THREE.Vector3(0.52, -0.04, 0.0),
    new THREE.Vector3(0.66, -0.3, 0.0),
  ]);
  const rib2 = new THREE.TubeGeometry(ribCurve2, 7, 0.036, 6, false);

  const claw = new THREE.ConeGeometry(0.055, 0.24, 6);
  const socket = new THREE.SphereGeometry(0.14, 10, 8);

  return {
    batMembrane,
    dragonMembrane,
    featheredGeo,
    crystalShard,
    bladeGeo,
    spectralGeo,
    armBone,
    rib1,
    rib2,
    claw,
    socket,
  };
}

/**
 * Original 3D Flying Eyeball Fantasy Monster Mascot — upgraded for 20 unique skins.
 * Uses pooled, skin-switched wing styles, accessories (horns, halo, orbital ring, shards),
 * per-skin sclera/iris/pupil PBR materials, distinct idle/flight animations, and live
 * special ability visuals (shield shell, expanding shockwave ring, phase translucency).
 */
export class EyeballCharacter {
  public readonly root = new THREE.Group();
  private readonly bodyTiltGroup = new THREE.Group();
  private readonly squashGroup = new THREE.Group();
  private readonly eyeAimGroup = new THREE.Group();
  private readonly eyeballMesh: THREE.Mesh;
  private readonly irisMesh: THREE.Mesh;
  private readonly corneaMesh: THREE.Mesh;
  private readonly upperLid: THREE.Mesh;
  private readonly lowerLid: THREE.Mesh;
  private readonly browLeft: THREE.Mesh;
  private readonly browRight: THREE.Mesh;
  private readonly tuftMesh: THREE.Mesh;
  private readonly wings: WingRig[] = [];
  private readonly auraSprite: THREE.Sprite;
  private readonly scleraMat: THREE.MeshPhysicalMaterial;
  private readonly rimGlowMat: THREE.MeshBasicMaterial;
  private readonly wingMembraneMat: THREE.MeshPhysicalMaterial;
  private readonly wingBoneMat: THREE.MeshStandardMaterial;
  private readonly lidMat: THREE.MeshStandardMaterial;
  private readonly browMat: THREE.MeshStandardMaterial;
  private readonly irisMat: THREE.MeshPhysicalMaterial;
  private readonly accessoryMat: THREE.MeshStandardMaterial;
  private readonly shieldMesh: THREE.Mesh;
  private readonly shieldMat: THREE.MeshBasicMaterial;
  private readonly pulseRingMesh: THREE.Mesh;
  private readonly pulseRingMat: THREE.MeshBasicMaterial;
  private readonly accessories: Record<Exclude<AccessoryStyle, 'none'>, THREE.Group>;
  private readonly motes: OrbitMote[] = [];
  private readonly tailLocal = new THREE.Vector3(-0.98, 0.0, -0.1);
  private readonly worldTailPos = new THREE.Vector3();

  private activeSkin: EyeSkinConfig = getEyeSkinConfig('emerald');
  private activeSkinTexture: THREE.CanvasTexture | null = null;
  private expression: EyeballExpression = 'neutral';
  private expressionTimer = 0;
  private blinkTimer = 2.4;
  private blinkProgress = 0;
  private isBlinking = false;
  private bobPhase = 0;
  private wingPhase = 0;
  private lastFlapSign = 1;
  private squashY = 1;
  private squashVel = 0;
  private lookX = 0.08;
  private lookY = 0;
  private currentTiltZ = 0;
  private currentBankX = 0;
  private deathTimer = 0;
  private auraPulse = 0;
  private pulseRingProgress = 0;
  private pulseRingActive = false;
  private shieldVisible = false;
  private phasedMode = false;
  private baseYaw = 0.85;
  private readonly disposableGeos: THREE.BufferGeometry[] = [];

  constructor(
    irisTexture: THREE.CanvasTexture,
    scleraTexture: THREE.CanvasTexture,
    glowTexture: THREE.CanvasTexture
  ) {
    this.root.add(this.bodyTiltGroup);
    this.bodyTiltGroup.add(this.squashGroup);

    // 1. Large glossy spherical eyeball body (radius 0.86)
    const eyeballGeo = new THREE.SphereGeometry(0.86, 36, 28);
    eyeballGeo.rotateY(-Math.PI * 0.5);
    this.disposableGeos.push(eyeballGeo);
    this.scleraMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: scleraTexture,
      roughness: 0.14,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      emissive: 0x1a2038,
      emissiveIntensity: 0.34,
      transparent: true,
      opacity: 1,
    });
    this.eyeballMesh = new THREE.Mesh(eyeballGeo, this.scleraMat);
    this.eyeballMesh.castShadow = true;
    this.eyeballMesh.receiveShadow = true;
    this.squashGroup.add(this.eyeballMesh);

    // 2. Subtle outer luminous rim glow shell behind eyeball
    const rimGeo = new THREE.SphereGeometry(0.96, 24, 18);
    this.disposableGeos.push(rimGeo);
    this.rimGlowMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.28,
      side: THREE.BackSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.squashGroup.add(new THREE.Mesh(rimGeo, this.rimGlowMat));

    // 3. Soft glowing fantasy aura sprite behind character
    const auraMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.auraSprite = new THREE.Sprite(auraMat);
    this.auraSprite.scale.set(4.1, 3.8, 1);
    this.auraSprite.position.set(-0.15, 0, -0.75);
    this.squashGroup.add(this.auraSprite);

    // 4. Active Ability Shield Bubble & Expanding Shockwave Ring
    const shieldGeo = new THREE.IcosahedronGeometry(1.18, 2);
    this.disposableGeos.push(shieldGeo);
    this.shieldMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.0,
      wireframe: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.shieldMesh = new THREE.Mesh(shieldGeo, this.shieldMat);
    this.shieldMesh.visible = false;
    this.squashGroup.add(this.shieldMesh);

    const pulseGeo = new THREE.RingGeometry(0.95, 1.18, 32);
    this.disposableGeos.push(pulseGeo);
    this.pulseRingMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.pulseRingMesh = new THREE.Mesh(pulseGeo, this.pulseRingMat);
    this.pulseRingMesh.visible = false;
    this.root.add(this.pulseRingMesh);

    // 5. Eye aim group (iris + cornea + catchlights; unique pupil shapes baked crisp on iris tex!)
    this.squashGroup.add(this.eyeAimGroup);

    const makeSphericalCap = (radius: number, thetaLen: number, segW = 32, segH = 14): THREE.BufferGeometry => {
      const geo = new THREE.SphereGeometry(radius, segW, segH, 0, Math.PI * 2, 0, thetaLen);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      const maxR = radius * Math.sin(thetaLen);
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, 0.5 + pos.getX(i) / (maxR * 2), 0.5 - pos.getZ(i) / (maxR * 2));
      }
      uv.needsUpdate = true;
      geo.rotateX(Math.PI * 0.5);
      this.disposableGeos.push(geo);
      return geo;
    };

    const irisGeo = makeSphericalCap(0.87, 0.58, 32, 14);
    this.irisMat = new THREE.MeshPhysicalMaterial({
      map: irisTexture,
      color: 0xffffff,
      emissive: 0x4338ca,
      emissiveMap: irisTexture,
      emissiveIntensity: 0.72,
      roughness: 0.08,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 1,
    });
    this.irisMesh = new THREE.Mesh(irisGeo, this.irisMat);
    this.eyeAimGroup.add(this.irisMesh);

    // Dual crisp wet-eye specular catchlights over the iris
    const catchBigGeo = new THREE.SphereGeometry(0.082, 12, 10);
    const catchSmallGeo = new THREE.SphereGeometry(0.038, 10, 8);
    this.disposableGeos.push(catchBigGeo, catchSmallGeo);
    const catchMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });

    const catchBig = new THREE.Mesh(catchBigGeo, catchMat);
    catchBig.position.set(0.16, 0.16, 0.858);
    catchBig.scale.set(1, 1, 0.45);
    this.eyeAimGroup.add(catchBig);

    const catchSmall = new THREE.Mesh(catchSmallGeo, catchMat);
    catchSmall.position.set(-0.14, -0.14, 0.865);
    catchSmall.scale.set(1, 1, 0.45);
    this.eyeAimGroup.add(catchSmall);

    // Glossy cornea dome
    const corneaGeo = makeSphericalCap(0.892, 0.6, 28, 12);
    const corneaMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.22,
      roughness: 0.04,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      depthWrite: false,
    });
    this.corneaMesh = new THREE.Mesh(corneaGeo, corneaMat);
    this.eyeAimGroup.add(this.corneaMesh);

    // 6. Eyelids
    this.lidMat = new THREE.MeshStandardMaterial({
      color: 0x5b3fa6,
      roughness: 0.44,
      metalness: 0.12,
      emissive: 0x26174f,
      emissiveIntensity: 0.36,
      transparent: true,
      opacity: 1,
    });
    const lidGeo = new THREE.SphereGeometry(0.905, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.52);
    this.disposableGeos.push(lidGeo);
    this.upperLid = new THREE.Mesh(lidGeo, this.lidMat);
    this.upperLid.rotation.x = -Math.PI * 0.46;
    this.squashGroup.add(this.upperLid);

    this.lowerLid = new THREE.Mesh(lidGeo, this.lidMat);
    this.lowerLid.rotation.z = Math.PI;
    this.lowerLid.rotation.x = Math.PI * 0.48;
    this.squashGroup.add(this.lowerLid);

    // 7. Curved expressive 3D eyebrows
    this.browMat = new THREE.MeshStandardMaterial({
      color: 0x2e1a61,
      roughness: 0.38,
      metalness: 0.15,
      emissive: 0x160a33,
      emissiveIntensity: 0.28,
    });
    const leftBrowCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.34, 0.02, 0),
      new THREE.Vector3(-0.18, 0.11, 0.04),
      new THREE.Vector3(-0.02, 0.04, 0.02),
    ]);
    const rightBrowCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 0.04, 0.02),
      new THREE.Vector3(0.18, 0.11, 0.04),
      new THREE.Vector3(0.34, 0.02, 0),
    ]);
    const leftBrowGeo = new THREE.TubeGeometry(leftBrowCurve, 12, 0.056, 8, false);
    const rightBrowGeo = new THREE.TubeGeometry(rightBrowCurve, 12, 0.056, 8, false);
    leftBrowGeo.center();
    rightBrowGeo.center();
    this.disposableGeos.push(leftBrowGeo, rightBrowGeo);

    this.browLeft = new THREE.Mesh(leftBrowGeo, this.browMat);
    this.browLeft.position.set(-0.24, 0.72, 0.63);
    this.browLeft.rotation.y = -0.22;
    this.squashGroup.add(this.browLeft);

    this.browRight = new THREE.Mesh(rightBrowGeo, this.browMat);
    this.browRight.position.set(0.24, 0.72, 0.63);
    this.browRight.rotation.y = 0.22;
    this.squashGroup.add(this.browRight);

    // 8. Rear tuft nub
    const tuftGeo = new THREE.ConeGeometry(0.18, 0.52, 7);
    tuftGeo.rotateZ(Math.PI * 0.5);
    this.disposableGeos.push(tuftGeo);
    this.tuftMesh = new THREE.Mesh(tuftGeo, this.lidMat);
    this.tuftMesh.position.set(-0.88, -0.06, -0.32);
    this.squashGroup.add(this.tuftMesh);

    // 9. Distinct 3D Accessories (horns, halo, orbital ring, floating shards)
    this.accessoryMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.58,
      roughness: 0.24,
      metalness: 0.72,
    });

    const buildTaperedHorn = (curve: THREE.CatmullRomCurve3, baseRadius: number, radialSegs = 10, tubularSegs = 16) => {
      const geo = new THREE.TubeGeometry(curve, tubularSegs, baseRadius, radialSegs, false);
      const pos = geo.attributes.position;
      const frames = curve.getPoints(tubularSegs);
      for (let i = 0; i <= tubularSegs; i++) {
        const t = i / tubularSegs;
        const center = frames[i];
        const taper = Math.max(0.03, Math.pow(1 - t, 0.85));
        for (let j = 0; j <= radialSegs; j++) {
          const idx = i * (radialSegs + 1) + j;
          const x = pos.getX(idx) - center.x;
          const y = pos.getY(idx) - center.y;
          const z = pos.getZ(idx) - center.z;
          pos.setXYZ(idx, center.x + x * taper, center.y + y * taper, center.z + z * taper);
        }
      }
      geo.computeVertexNormals();
      return geo;
    };

    const hornsGroup = new THREE.Group();
    const hornCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.42, 0.62, 0.08),
      new THREE.Vector3(-0.76, 1.02, -0.06),
      new THREE.Vector3(-0.56, 1.44, -0.22),
    ]);
    const hornCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.42, 0.62, 0.08),
      new THREE.Vector3(0.76, 1.02, -0.06),
      new THREE.Vector3(0.56, 1.44, -0.22),
    ]);
    const hornGeoL = buildTaperedHorn(hornCurveL, 0.135);
    const hornGeoR = buildTaperedHorn(hornCurveR, 0.135);
    this.disposableGeos.push(hornGeoL, hornGeoR);
    hornsGroup.add(new THREE.Mesh(hornGeoL, this.accessoryMat));
    hornsGroup.add(new THREE.Mesh(hornGeoR, this.accessoryMat));
    hornsGroup.visible = false;
    this.squashGroup.add(hornsGroup);

    const haloGroup = new THREE.Group();
    const haloGeo = new THREE.TorusGeometry(0.68, 0.06, 10, 28);
    haloGeo.rotateX(Math.PI / 2);
    this.disposableGeos.push(haloGeo);
    const haloMesh = new THREE.Mesh(haloGeo, this.accessoryMat);
    haloMesh.position.set(0, 1.18, 0);
    haloGroup.add(haloMesh);
    haloGroup.visible = false;
    this.squashGroup.add(haloGroup);

    const ringGroup = new THREE.Group();
    const orbitalGeo = new THREE.TorusGeometry(1.26, 0.042, 8, 36);
    orbitalGeo.rotateX(Math.PI * 0.42);
    this.disposableGeos.push(orbitalGeo);
    const ringMesh = new THREE.Mesh(orbitalGeo, this.accessoryMat);
    ringMesh.rotation.y = 0.25;
    ringGroup.add(ringMesh);
    ringGroup.visible = false;
    this.squashGroup.add(ringGroup);

    const shardsGroup = new THREE.Group();
    const shardGeo = new THREE.OctahedronGeometry(0.14, 0);
    this.disposableGeos.push(shardGeo);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const sh = new THREE.Mesh(shardGeo, this.accessoryMat);
      sh.scale.set(0.75, 1.85, 0.75);
      sh.position.set(Math.cos(a) * 1.18, 0.22 + (i % 2) * 0.36, Math.sin(a) * 0.92);
      sh.rotation.z = Math.cos(a) * 0.3;
      shardsGroup.add(sh);
    }
    shardsGroup.visible = false;
    this.squashGroup.add(shardsGroup);

    this.accessories = { horns: hornsGroup, halo: haloGroup, ring: ringGroup, shards: shardsGroup };

    // 10. Articulated Multi-Style Wings (all 6 variants built once, toggled cleanly per skin)
    this.wingBoneMat = new THREE.MeshStandardMaterial({
      color: 0x3b2670,
      roughness: 0.42,
      metalness: 0.22,
      emissive: 0x1a0e38,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 1,
    });
    this.wingMembraneMat = new THREE.MeshPhysicalMaterial({
      color: 0x7c3aed,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.48,
      roughness: 0.3,
      metalness: 0.14,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });

    const wGeos = buildWingGeometries();
    this.disposableGeos.push(
      wGeos.batMembrane,
      wGeos.dragonMembrane,
      wGeos.featheredGeo,
      wGeos.crystalShard,
      wGeos.bladeGeo,
      wGeos.spectralGeo,
      wGeos.armBone,
      wGeos.rib1,
      wGeos.rib2,
      wGeos.claw,
      wGeos.socket
    );

    for (const side of [-1, 1] as const) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.78, 0.16, -0.18);
      pivot.rotation.y = side === -1 ? Math.PI - 0.38 : 0.38;

      const socket = new THREE.Mesh(wGeos.socket, this.wingBoneMat);
      pivot.add(socket);

      // Bat
      const bat = new THREE.Group();
      const batMem = new THREE.Mesh(wGeos.batMembrane, this.wingMembraneMat);
      batMem.position.z = -0.02;
      batMem.castShadow = true;
      bat.add(batMem, new THREE.Mesh(wGeos.armBone, this.wingBoneMat), new THREE.Mesh(wGeos.rib1, this.wingBoneMat), new THREE.Mesh(wGeos.rib2, this.wingBoneMat));
      const batClaw = new THREE.Mesh(wGeos.claw, this.scleraMat);
      batClaw.position.set(0.46, 0.58, 0.0);
      batClaw.rotation.z = -0.3;
      bat.add(batClaw);
      pivot.add(bat);

      // Dragon
      const dragon = new THREE.Group();
      const drgMem = new THREE.Mesh(wGeos.dragonMembrane, this.wingMembraneMat);
      drgMem.position.z = -0.025;
      drgMem.castShadow = true;
      const drgClaw = new THREE.Mesh(wGeos.claw, this.accessoryMat);
      drgClaw.position.set(0.50, 0.62, 0.0);
      drgClaw.scale.setScalar(1.25);
      drgClaw.rotation.z = -0.35;
      dragon.add(drgMem, new THREE.Mesh(wGeos.armBone, this.wingBoneMat), new THREE.Mesh(wGeos.rib1, this.wingBoneMat), drgClaw);
      pivot.add(dragon);

      // Feathered
      const feathered = new THREE.Group();
      const fMem = new THREE.Mesh(wGeos.featheredGeo, this.wingMembraneMat);
      fMem.position.z = -0.02;
      fMem.castShadow = true;
      feathered.add(fMem, new THREE.Mesh(wGeos.armBone, this.wingBoneMat));
      pivot.add(feathered);

      // Crystal
      const crystal = new THREE.Group();
      const cs1 = new THREE.Mesh(wGeos.crystalShard, this.wingMembraneMat);
      cs1.position.set(0.58, 0.42, 0);
      cs1.rotation.z = 0.25;
      const cs2 = new THREE.Mesh(wGeos.crystalShard, this.wingMembraneMat);
      cs2.scale.set(0.8, 0.82, 0.8);
      cs2.position.set(0.48, 0.08, 0.02);
      cs2.rotation.z = -0.28;
      const cs3 = new THREE.Mesh(wGeos.crystalShard, this.wingMembraneMat);
      cs3.scale.set(0.65, 0.65, 0.65);
      cs3.position.set(0.32, -0.2, -0.02);
      cs3.rotation.z = -0.68;
      crystal.add(cs1, cs2, cs3);
      pivot.add(crystal);

      // Blade
      const blade = new THREE.Group();
      const bl = new THREE.Mesh(wGeos.bladeGeo, this.wingMembraneMat);
      bl.position.z = -0.02;
      blade.add(bl, new THREE.Mesh(wGeos.armBone, this.wingBoneMat));
      pivot.add(blade);

      // Spectral
      const spectral = new THREE.Group();
      const sp = new THREE.Mesh(wGeos.spectralGeo, this.wingMembraneMat);
      sp.position.z = -0.015;
      spectral.add(sp);
      pivot.add(spectral);

      const variants: Record<WingStyle, THREE.Group> = {
        bat,
        dragon,
        feathered,
        crystal,
        blade,
        spectral,
      };
      for (const key of Object.keys(variants) as WingStyle[]) {
        variants[key].visible = key === 'bat';
      }

      pivot.scale.setScalar(1.06);
      this.squashGroup.add(pivot);
      this.wings.push({ pivot, side, variants });
    }

    // 11. Orbiting glowing energy motes
    const moteGeo = new THREE.OctahedronGeometry(0.088, 0);
    this.disposableGeos.push(moteGeo);
    for (let i = 0; i < 6; i++) {
      const mMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x7dd3fc : 0xc4b5fd,
        transparent: true,
        opacity: 0.9,
        toneMapped: false,
      });
      const mesh = new THREE.Mesh(moteGeo, mMat);
      this.root.add(mesh);
      this.motes.push({
        mesh,
        radius: 1.24 + (i % 3) * 0.22,
        speed: 1.7 + i * 0.28,
        phase: (i / 6) * Math.PI * 2,
        yAmp: 0.34 + (i % 2) * 0.22,
      });
    }

    this.bodyTiltGroup.rotation.y = this.baseYaw;
    this.root.scale.setScalar(0.95);
  }

  public setBaseYaw(yaw: number): void {
    this.baseYaw = yaw;
    this.bodyTiltGroup.rotation.y = yaw;
  }

  public applySkin(skinId: EyeSkinId, customIrisTex?: THREE.CanvasTexture): void {
    const cfg = getEyeSkinConfig(skinId);
    this.activeSkin = cfg;

    if (customIrisTex) {
      if (this.activeSkinTexture && this.activeSkinTexture !== customIrisTex) {
        this.activeSkinTexture.dispose();
      }
      this.activeSkinTexture = customIrisTex;
      this.irisMat.map = customIrisTex;
      this.irisMat.emissiveMap = customIrisTex;
      this.irisMat.needsUpdate = true;
    }

    this.scleraMat.color.setHex(cfg.scleraTintHex);
    this.scleraMat.emissive.setHex(cfg.scleraEmissiveHex);
    this.scleraMat.roughness = cfg.scleraRoughness;
    this.scleraMat.metalness = cfg.scleraMetalness;
    this.scleraMat.opacity = cfg.id === 'ghost' ? 0.8 : 1.0;

    this.irisMat.emissive.setHex(cfg.emissiveHex);
    this.irisMat.emissiveIntensity = 0.72;
    this.wingMembraneMat.color.setHex(cfg.wingColorHex);
    this.wingMembraneMat.emissive.setHex(cfg.wingEmissiveHex);
    this.wingMembraneMat.opacity = cfg.wingOpacity;
    this.wingBoneMat.color.setHex(cfg.wingBoneHex);
    this.lidMat.color.setHex(cfg.lidColorHex);
    this.browMat.color.setHex(cfg.browColorHex);
    this.rimGlowMat.color.setHex(cfg.auraColorHex);
    this.auraSprite.material.color.setHex(cfg.auraColorHex);
    this.accessoryMat.color.setHex(cfg.accessoryColorHex);
    this.accessoryMat.emissive.setHex(cfg.auraColorHex);

    // Switch wing geometry cleanly
    for (const w of this.wings) {
      for (const style of Object.keys(w.variants) as WingStyle[]) {
        w.variants[style].visible = style === cfg.wingStyle;
      }
    }

    // Switch 3D accessory rig
    (Object.keys(this.accessories) as Array<Exclude<AccessoryStyle, 'none'>>).forEach((key) => {
      this.accessories[key].visible = cfg.accessory === key;
    });

    // Tint orbiting motes to match skin's dual-color palette
    for (let i = 0; i < this.motes.length; i++) {
      const mMat = this.motes[i].mesh.material as THREE.MeshBasicMaterial;
      mMat.color.setHex(i % 2 === 0 ? cfg.trailColorHex : cfg.secondaryTrailHex);
    }

    this.shieldMat.color.setHex(cfg.auraColorHex);
    this.pulseRingMat.color.setHex(cfg.trailColorHex);
  }

  public setAbilityVisuals(options: { shield: boolean; phased: boolean; accentHex?: number }): void {
    this.shieldVisible = options.shield;
    this.shieldMesh.visible = options.shield;
    this.phasedMode = options.phased;
    if (options.accentHex !== undefined) {
      this.shieldMat.color.setHex(options.accentHex);
      this.pulseRingMat.color.setHex(options.accentHex);
    }
    const baseOpacity = this.activeSkin.id === 'ghost' ? 0.8 : 1.0;
    const phaseFactor = options.phased ? 0.42 : 1.0;
    this.scleraMat.opacity = baseOpacity * phaseFactor;
    this.irisMat.opacity = phaseFactor;
    this.lidMat.opacity = phaseFactor;
    this.wingMembraneMat.opacity = this.activeSkin.wingOpacity * phaseFactor;
    this.wingBoneMat.opacity = phaseFactor;
  }

  public triggerAbilityPulse(colorHex?: number): void {
    this.pulseRingActive = true;
    this.pulseRingProgress = 0;
    this.pulseRingMesh.visible = true;
    this.pulseRingMesh.scale.setScalar(0.9);
    this.pulseRingMat.color.setHex(colorHex ?? this.activeSkin.trailColorHex);
    this.pulseRingMat.opacity = 0.9;
    this.auraPulse = 1.35;
    this.squashY = 1.24;
    this.squashVel = -1.9;
  }

  public setBiomeAccent(colorHex: number): void {
    _tmpColor.setHex(colorHex);
    this.rimGlowMat.color.lerp(_tmpColor, 0.05);
    this.auraSprite.material.color.lerp(_tmpColor, 0.05);
  }

  public triggerExpression(expr: EyeballExpression, duration = 0.72): void {
    if (this.expression === 'dead' && expr !== 'neutral') return;
    this.expression = expr;
    this.expressionTimer = duration;

    if (expr === 'happy') {
      this.squashY = 1.22;
      this.squashVel = -1.7;
      this.auraPulse = 1.0;
    } else if (expr === 'scared') {
      this.auraPulse = 0.45;
    } else if (expr === 'shocked' || expr === 'dead') {
      this.squashY = 1.28;
      this.squashVel = -2.4;
      this.deathTimer = 0;
      this.auraPulse = 0.85;
    }
  }

  public reset(): void {
    this.expression = 'neutral';
    this.expressionTimer = 0;
    this.isBlinking = false;
    this.blinkProgress = 0;
    this.blinkTimer = 2.0 + Math.random() * 1.8;
    this.squashY = 1;
    this.squashVel = 0;
    this.currentTiltZ = 0;
    this.currentBankX = 0;
    this.deathTimer = 0;
    this.auraPulse = 0;
    this.wingPhase = 0;
    this.lastFlapSign = 1;
    this.pulseRingActive = false;
    this.pulseRingMesh.visible = false;
    this.setAbilityVisuals({ shield: false, phased: false });
    this.bodyTiltGroup.rotation.set(0, this.baseYaw, 0);
    this.bodyTiltGroup.position.set(0, 0, 0);
    this.squashGroup.scale.set(1, 1, 1);
    this.irisMat.emissive.setHex(this.activeSkin.emissiveHex);
    this.irisMat.emissiveIntensity = 0.72;
  }

  public getTailWorldPosition(target = this.worldTailPos): THREE.Vector3 {
    target.copy(this.tailLocal);
    this.squashGroup.localToWorld(target);
    return target;
  }

  public update(
    dt: number,
    verticalVelocity: number,
    mode: 'menu' | 'playing' | 'paused' | 'gameover',
    lookTargetX: number,
    lookTargetY: number,
    dangerClose: boolean,
    onWingFlap?: (intensity: number) => void,
    horizontalVelocity = 0
  ): void {
    const skin = this.activeSkin;
    this.bobPhase += dt * (mode === 'menu' ? skin.idleBobSpeed : skin.idleBobSpeed * 1.85);

    if (this.expression !== 'neutral' && this.expression !== 'dead' && this.expression !== 'shocked') {
      this.expressionTimer -= dt;
      if (this.expressionTimer <= 0) this.expression = 'neutral';
    }

    const effectiveExpr: EyeballExpression =
      this.expression === 'neutral' && mode === 'playing' && dangerClose ? 'scared' : this.expression;

    // Skin-unique wing flap rhythm
    let flapRate = mode === 'menu' ? skin.flapSpeedBase : skin.flapSpeedBase * 1.6;
    if (mode === 'playing') {
      if (verticalVelocity > 1.2) flapRate += 5.0;
      else if (verticalVelocity < -1.8) flapRate -= 2.0;
      if (effectiveExpr === 'scared') flapRate += 3.6;
    } else if (mode === 'gameover') {
      flapRate = 4.0;
    }

    this.wingPhase += dt * flapRate;
    const flapSin = Math.sin(this.wingPhase);
    if (mode === 'playing' && this.lastFlapSign > 0 && flapSin <= 0) {
      onWingFlap?.(verticalVelocity > 1 ? 0.95 : 0.65);
    }
    this.lastFlapSign = flapSin >= 0 ? 1 : -1;

    for (const w of this.wings) {
      if (mode === 'gameover') {
        const shiver = Math.sin(this.deathTimer * 24) * 0.18;
        w.pivot.rotation.z = -0.35 + shiver;
        w.pivot.rotation.x = 0.25 * w.side;
      } else {
        const beat = Math.sin(this.wingPhase) * skin.flapAmp + 0.16;
        w.pivot.rotation.z = beat;
        const baseY = w.side === -1 ? Math.PI - 0.38 : 0.38;
        w.pivot.rotation.y = baseY + Math.cos(this.wingPhase) * 0.22 * w.side;
      }
    }

    // Spring squash & stretch
    const force = (1 - this.squashY) * 135 - this.squashVel * 12;
    this.squashVel += force * dt;
    this.squashY += this.squashVel * dt;
    const stretchXZ = 1 / Math.sqrt(Math.max(0.5, this.squashY));
    this.squashGroup.scale.set(stretchXZ, this.squashY, stretchXZ);

    // Aura & shield pulse
    this.auraPulse = Math.max(0, this.auraPulse - dt * 2.1);
    this.rimGlowMat.opacity =
      (this.shieldVisible ? 0.45 : 0.26) + this.auraPulse * 0.4 + Math.sin(this.bobPhase * 1.5) * 0.05;
    this.auraSprite.material.opacity = (this.shieldVisible ? 0.42 : 0.24) + this.auraPulse * 0.32;
    if (this.shieldVisible) {
      this.shieldMesh.rotation.y += dt * 1.6;
      this.shieldMesh.rotation.x += dt * 0.9;
      this.shieldMat.opacity = 0.34 + Math.sin(this.bobPhase * 3.5) * 0.1;
    }

    // Rainbow cycling tint for Rainbow Eye
    if (skin.id === 'rainbow') {
      _tmpColor.setHSL((this.bobPhase * 0.08) % 1, 0.9, 0.62);
      this.rimGlowMat.color.copy(_tmpColor);
      this.auraSprite.material.color.copy(_tmpColor);
      this.accessoryMat.emissive.copy(_tmpColor);
    }

    // Animate expanding shockwave ring
    if (this.pulseRingActive) {
      this.pulseRingProgress += dt * 2.4;
      if (this.pulseRingProgress >= 1) {
        this.pulseRingActive = false;
        this.pulseRingMesh.visible = false;
      } else {
        const s = 0.9 + this.pulseRingProgress * 3.6;
        this.pulseRingMesh.scale.setScalar(s);
        this.pulseRingMat.opacity = (1 - this.pulseRingProgress) * 0.85;
      }
    }

    // Animate active 3D accessories gently
    if (this.accessories.halo.visible) {
      this.accessories.halo.position.y = Math.sin(this.bobPhase * 1.4) * 0.06;
    }
    if (this.accessories.ring.visible) {
      this.accessories.ring.rotation.y += dt * 0.85;
    }
    if (this.accessories.shards.visible) {
      this.accessories.shards.rotation.y += dt * 1.1;
    }

    // Skin-unique orbiting mote pattern
    for (let i = 0; i < this.motes.length; i++) {
      const m = this.motes[i];
      m.phase += dt * m.speed * (this.phasedMode ? 1.8 : 1.0);
      if (skin.orbitPattern === 'spiral') {
        m.mesh.position.set(
          Math.cos(m.phase) * m.radius * 0.86,
          Math.sin(m.phase * 1.7) * (m.yAmp + 0.3),
          Math.sin(m.phase) * m.radius * 0.72
        );
      } else if (skin.orbitPattern === 'figure8') {
        m.mesh.position.set(
          Math.sin(m.phase) * m.radius * 0.95,
          Math.sin(m.phase * 2) * m.yAmp * 1.2,
          Math.cos(m.phase) * 0.65
        );
      } else if (skin.orbitPattern === 'flutter') {
        m.mesh.position.set(
          Math.cos(m.phase * 0.7) * m.radius * 0.8,
          Math.sin(m.phase * 2.4) * 0.52 + 0.12,
          Math.sin(m.phase) * 0.75
        );
      } else if (skin.orbitPattern === 'pulse') {
        const r = m.radius * (0.85 + Math.sin(m.phase * 1.5) * 0.22);
        m.mesh.position.set(Math.cos(m.phase) * r, Math.sin(m.phase) * r * 0.5, Math.sin(m.phase * 0.8) * 0.65);
      } else {
        m.mesh.position.set(
          Math.cos(m.phase) * m.radius * 0.85 - 0.12,
          Math.sin(m.phase * 1.35) * m.yAmp,
          Math.sin(m.phase) * m.radius * 0.65
        );
      }
      m.mesh.rotation.x += dt * 3;
      m.mesh.rotation.y += dt * 2.2;
    }

    // Body orientation
    if (mode === 'gameover') {
      this.deathTimer += dt;
      this.bodyTiltGroup.rotation.y = THREE.MathUtils.damp(this.bodyTiltGroup.rotation.y, 0.35, 4.5, dt);
      this.bodyTiltGroup.rotation.x = THREE.MathUtils.damp(this.bodyTiltGroup.rotation.x, -0.25, 4.5, dt);
      this.bodyTiltGroup.rotation.z = THREE.MathUtils.damp(this.bodyTiltGroup.rotation.z, Math.sin(this.deathTimer * 14) * 0.18, 6, dt);
      this.bodyTiltGroup.position.y = Math.sin(this.deathTimer * 12) * Math.max(0, 0.22 - this.deathTimer * 0.35);
      this.irisMat.emissive.setHex(0xe11d48);
      this.irisMat.emissiveIntensity = 0.78 + Math.sin(this.deathTimer * 22) * 0.2;
    } else if (mode === 'menu') {
      this.bodyTiltGroup.position.y = Math.sin(this.bobPhase) * skin.idleBobAmp;
      this.bodyTiltGroup.rotation.y = THREE.MathUtils.damp(
        this.bodyTiltGroup.rotation.y,
        this.baseYaw + Math.sin(this.bobPhase * 0.45) * 0.18,
        4,
        dt
      );
      this.bodyTiltGroup.rotation.x = THREE.MathUtils.damp(this.bodyTiltGroup.rotation.x, Math.cos(this.bobPhase * 0.4) * 0.08, 4, dt);
      this.bodyTiltGroup.rotation.z = THREE.MathUtils.damp(this.bodyTiltGroup.rotation.z, Math.sin(this.bobPhase * 0.6) * 0.07, 4, dt);
    } else {
      const targetPitch = THREE.MathUtils.clamp(-verticalVelocity * 0.036, -0.36, 0.36);
      const targetRoll = THREE.MathUtils.clamp(verticalVelocity * 0.018 - horizontalVelocity * 0.022, -0.28, 0.28);
      this.currentBankX = THREE.MathUtils.damp(this.currentBankX, targetPitch, 11, dt);
      this.currentTiltZ = THREE.MathUtils.damp(this.currentTiltZ, targetRoll, 11, dt);
      this.bodyTiltGroup.position.y = 0;
      this.bodyTiltGroup.rotation.y = THREE.MathUtils.damp(this.bodyTiltGroup.rotation.y, this.baseYaw + 0.07, 6, dt);
      this.bodyTiltGroup.rotation.x = this.currentBankX;
      this.bodyTiltGroup.rotation.z = this.currentTiltZ;
      this.irisMat.emissive.setHex(
        effectiveExpr === 'happy' ? skin.collectPulseHex : effectiveExpr === 'scared' ? 0x9333ea : skin.emissiveHex
      );
      this.irisMat.emissiveIntensity = 0.72 + this.auraPulse * 0.38;
    }

    // Blinking
    if (effectiveExpr !== 'shocked' && effectiveExpr !== 'dead' && effectiveExpr !== 'scared') {
      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0 && !this.isBlinking) {
        this.isBlinking = true;
        this.blinkProgress = 0;
        this.blinkTimer = 2.2 + Math.random() * 3.0;
      }
    }
    let blinkAmt = 0;
    if (this.isBlinking) {
      this.blinkProgress += dt * 7.8;
      if (this.blinkProgress >= Math.PI) {
        this.isBlinking = false;
      } else {
        blinkAmt = Math.sin(this.blinkProgress);
      }
    }

    // Iris tracking
    const desiredAimY =
      mode === 'menu'
        ? Math.sin(this.bobPhase * 0.55) * 0.14 + 0.04
        : THREE.MathUtils.clamp(lookTargetX * 0.032, -0.1, 0.28);
    const desiredAimX =
      mode === 'menu'
        ? Math.cos(this.bobPhase * 0.4) * 0.1
        : THREE.MathUtils.clamp(-lookTargetY * 0.055, -0.24, 0.24);
    this.lookX = THREE.MathUtils.damp(this.lookX, desiredAimY, 8, dt);
    this.lookY = THREE.MathUtils.damp(this.lookY, desiredAimX, 8, dt);
    this.eyeAimGroup.rotation.y = this.lookX;
    this.eyeAimGroup.rotation.x = this.lookY;

    let upperTarget = -Math.PI * 0.46 + blinkAmt * 1.18;
    let lowerTarget = Math.PI * 0.48 - blinkAmt * 1.15;
    let browY = 0.72;
    let browTilt = 0.06;

    if (effectiveExpr === 'happy') {
      lowerTarget = 0.2;
      upperTarget = -Math.PI * 0.45;
      browY = 0.8;
      browTilt = 0.22;
    } else if (effectiveExpr === 'scared') {
      upperTarget = -Math.PI * 0.56;
      lowerTarget = Math.PI * 0.54;
      browY = 0.84;
      browTilt = -0.34;
    } else if (effectiveExpr === 'shocked' || effectiveExpr === 'dead') {
      upperTarget = -Math.PI * 0.58;
      lowerTarget = Math.PI * 0.56;
      browY = 0.88;
      browTilt = -0.45;
    } else {
      browTilt += THREE.MathUtils.clamp(verticalVelocity * 0.025, -0.18, 0.18);
    }

    this.upperLid.rotation.x = THREE.MathUtils.damp(this.upperLid.rotation.x, upperTarget, 15, dt);
    this.lowerLid.rotation.x = THREE.MathUtils.damp(this.lowerLid.rotation.x, lowerTarget, 15, dt);
    this.browLeft.position.y = THREE.MathUtils.damp(this.browLeft.position.y, browY, 12, dt);
    this.browRight.position.y = THREE.MathUtils.damp(this.browRight.position.y, browY, 12, dt);
    this.browLeft.rotation.z = THREE.MathUtils.damp(this.browLeft.rotation.z, browTilt, 12, dt);
    this.browRight.rotation.z = THREE.MathUtils.damp(this.browRight.rotation.z, -browTilt, 12, dt);
  }

  public dispose(): void {
    this.activeSkinTexture?.dispose();
    for (const g of this.disposableGeos) g.dispose();
    this.scleraMat.dispose();
    this.rimGlowMat.dispose();
    this.wingMembraneMat.dispose();
    this.wingBoneMat.dispose();
    this.lidMat.dispose();
    this.browMat.dispose();
    this.irisMat.dispose();
    this.accessoryMat.dispose();
    this.shieldMat.dispose();
    this.pulseRingMat.dispose();
    this.auraSprite.material.dispose();
    for (const m of this.motes) {
      (m.mesh.material as THREE.Material).dispose();
    }
    if (this.corneaMesh.material instanceof THREE.Material) this.corneaMesh.material.dispose();
  }
}
