import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createIrisTextureForSkin, getEyeSkinConfig } from '../game/eyeSkins';
import { EyeballCharacter } from '../game/eyeballCharacter';
import type { EyeSkinId } from '../game/types';

function createSoftGlowTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.4)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createScleraTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, '#eef2f9');
  g.addColorStop(0.5, '#ffffff');
  g.addColorStop(1, '#dce3f0');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

interface SkinPreview3DProps {
  skinId: EyeSkinId;
  abilityTriggerSeq: number;
}

/**
 * Single lightweight Three.js interactive rotating 3D eyeball preview for the Eye Shop.
 * Never creates multiple simultaneous contexts; disposes cleanly on close.
 */
export function SkinPreview3D({ skinId, abilityTriggerSeq }: SkinPreview3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const charRef = useRef<EyeballCharacter | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const yawRef = useRef(0.18);
  const pitchRef = useRef(0.06);
  const draggingRef = useRef(false);
  const lastPtrRef = useRef({ x: 0, y: 0 });
  const abilityTimerRef = useRef(0);
  const skinRef = useRef<EyeSkinId>(skinId);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return;
    }

    const w = Math.max(180, el.clientWidth || 320);
    const h = Math.max(180, el.clientHeight || 260);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.5, 40);
    camera.position.set(0, 0.15, 6.2);
    camera.lookAt(0, 0.05, 0);

    const amb = new THREE.AmbientLight(0xdbeafe, 0.65);
    scene.add(amb);
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x1e1b4b, 1.15);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 2.5);
    key.position.set(4, 6, 8);
    scene.add(key);
    keyLightRef.current = key;
    const rim = new THREE.DirectionalLight(0x38bdf8, 2.1);
    rim.position.set(-5, 2, -5);
    scene.add(rim);
    rimLightRef.current = rim;

    const irisTex = createIrisTextureForSkin(skinRef.current);
    const scleraTex = createScleraTex();
    const glowTex = createSoftGlowTex();

    const char = new EyeballCharacter(irisTex, scleraTex, glowTex);
    char.setBaseYaw(0);
    char.applySkin(skinRef.current, irisTex);
    char.root.scale.setScalar(1.06);
    scene.add(char.root);
    charRef.current = char;

    const onResize = () => {
      if (!renderer || !el) return;
      const rw = Math.max(160, el.clientWidth || 320);
      const rh = Math.max(160, el.clientHeight || 260);
      renderer.setSize(rw, rh, false);
      camera.aspect = rw / rh;
      camera.updateProjectionMatrix();
    };
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(onResize) : null;
    ro?.observe(el);

    let rafId = 0;
    let last = performance.now();
    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      if (!draggingRef.current) {
        yawRef.current += dt * 0.42;
      }
      char.root.rotation.y = yawRef.current;
      char.root.rotation.x = THREE.MathUtils.damp(char.root.rotation.x, pitchRef.current, 6, dt);

      if (abilityTimerRef.current > 0) {
        abilityTimerRef.current = Math.max(0, abilityTimerRef.current - dt);
        if (abilityTimerRef.current <= 0) {
          char.setAbilityVisuals({ shield: false, phased: false });
        }
      }

      char.update(dt, 0, 'menu', 0, 0, false);
      renderer?.render(scene, camera);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      char.dispose();
      charRef.current = null;
      scleraTex.dispose();
      glowTex.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  // Swap skin texture/geometry cleanly whenever selection changes
  useEffect(() => {
    skinRef.current = skinId;
    const char = charRef.current;
    if (!char) return;
    const cfg = getEyeSkinConfig(skinId);
    abilityTimerRef.current = 0;
    char.setAbilityVisuals({ shield: false, phased: false });
    char.applySkin(skinId, createIrisTextureForSkin(skinId));
    char.triggerExpression('happy', 0.45);
    if (rimLightRef.current) rimLightRef.current.color.setHex(cfg.auraColorHex);
    if (keyLightRef.current) keyLightRef.current.color.setHex(0xffffff);
  }, [skinId]);

  // Trigger live special ability animation inside the shop preview
  useEffect(() => {
    if (abilityTriggerSeq <= 0) return;
    const char = charRef.current;
    if (!char) return;
    const cfg = getEyeSkinConfig(skinRef.current);
    const grantsShield =
      cfg.ability.kind === 'shield' ||
      cfg.ability.kind === 'frostShield' ||
      cfg.ability.kind === 'boostShield' ||
      cfg.ability.kind === 'pulse' ||
      cfg.ability.kind === 'dragonBurst' ||
      cfg.ability.kind === 'divineAura';
    const isPhase = cfg.ability.kind === 'phase' || cfg.ability.kind === 'blink';
    abilityTimerRef.current = Math.max(1.8, Math.min(3.2, cfg.ability.duration || 2.0));
    char.setAbilityVisuals({ shield: grantsShield, phased: isPhase, accentHex: cfg.trailColorHex });
    char.triggerAbilityPulse(cfg.trailColorHex);
  }, [abilityTriggerSeq]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastPtrRef.current = { x: e.clientX, y: e.clientY };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPtrRef.current.x;
    const dy = e.clientY - lastPtrRef.current.y;
    lastPtrRef.current = { x: e.clientX, y: e.clientY };
    yawRef.current += dx * 0.012;
    pitchRef.current = THREE.MathUtils.clamp(pitchRef.current + dy * 0.008, -0.55, 0.55);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div
      ref={mountRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D eyeball preview"
    />
  );
}
