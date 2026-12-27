"use client";

import * as THREE from "three";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  useGLTF,
} from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";

extend({ MeshLineGeometry, MeshLineMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: Record<string, unknown>;
    meshLineMaterial: Record<string, unknown>;
  }
}

const GLTF_PATH = "/assets/kartu.glb";
const PHOTO_PATH = "/images/foto-normal.png";

useGLTF.preload(GLTF_PATH);

type GLTFNodes = {
  card: THREE.Mesh;
  clip: THREE.Mesh;
  clamp: THREE.Mesh;
};

type GLTFMaterials = {
  base: THREE.MeshStandardMaterial;
  metal: THREE.MeshStandardMaterial;
};

type RigidBodyWithLerp = RapierRigidBody & { lerped?: THREE.Vector3 };

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCardAtlas(
  ctx: CanvasRenderingContext2D,
  photo: HTMLImageElement | null
) {
  const W = 2048;
  const H = 2048;
  const FRONT_X = 0;
  const BACK_X = 1024;
  const FACE_W = 1024;
  const FACE_H = 1546; // matches kartu.glb UV maxV ≈ 0.755

  // Fill entire atlas including rounded 3D card edge rim with sleek frosted gray PVC
  ctx.fillStyle = "#c8d0d6";
  ctx.fillRect(0, 0, W, H);

  // =========================================================================
  // FRONT SIDE (u: 0.0 -> 0.5, v: 0.0 -> 0.755)
  // Minimal monochrome editorial PVC card inspired by Haldoren (no loud colors)
  // =========================================================================
  ctx.save();
  ctx.translate(FRONT_X, 0);

  // Subtle frosted PVC outer sleeve rim
  ctx.fillStyle = "#e3e8ec";
  ctx.fillRect(0, 0, FACE_W, FACE_H);

  // Inner crisp pure white paper card
  ctx.fillStyle = "#ffffff";
  drawRoundedRect(ctx, 36, 132, FACE_W - 72, FACE_H - 168, 18);
  ctx.fill();
  ctx.strokeStyle = "rgba(15, 23, 42, 0.14)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Subtle top bevel line mimicking clear PVC sleeve pocket
  ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(42, 122);
  ctx.lineTo(FACE_W - 42, 122);
  ctx.stroke();

  // Clean dark editorial title: DEVELOPER / CARD
  ctx.fillStyle = "#111827";
  ctx.font = "800 88px system-ui, -apple-system, sans-serif";
  ctx.fillText("DEVELOPER", 82, 268);
  ctx.fillText("CARD", 82, 352);

  // Subtle year aligned right
  ctx.fillStyle = "#334155";
  ctx.font = "600 30px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("2026", FACE_W - 82, 350);
  ctx.textAlign = "left";

  // Crisp single hairline rule + role subtitle
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(82, 392);
  ctx.lineTo(FACE_W - 82, 392);
  ctx.stroke();

  ctx.fillStyle = "#475569";
  ctx.font = "600 24px system-ui, -apple-system, sans-serif";
  ctx.fillText("WEB, MOBILE // UI/UX", 82, 434);

  // Centered clean square portrait frame on calm neutral backdrop
  const pSize = 420;
  const pX = (FACE_W - pSize) / 2;
  const pY = 486;

  ctx.save();
  drawRoundedRect(ctx, pX, pY, pSize, pSize, 16);
  const pGrad = ctx.createLinearGradient(0, pY, 0, pY + pSize);
  pGrad.addColorStop(0, "#d8e0e4");
  pGrad.addColorStop(1, "#bcc8cf");
  ctx.fillStyle = pGrad;
  ctx.fill();
  ctx.clip();

  if (photo && photo.complete && photo.naturalWidth > 0) {
    const scale =
      Math.max(pSize / photo.naturalWidth, pSize / photo.naturalHeight) * 1.18;
    const dw = photo.naturalWidth * scale;
    const dh = photo.naturalHeight * scale;
    const dx = pX + (pSize - dw) / 2;
    const dy = pY + (pSize - dh) * 0.22;
    ctx.drawImage(photo, dx, dy, dw, dh);
  }
  ctx.restore();

  ctx.strokeStyle = "rgba(15, 23, 42, 0.16)";
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, pX, pY, pSize, pSize, 16);
  ctx.stroke();

  // Ultra-clean minimal hairline info rows
  const rows: Array<[string, string]> = [
    ["NAME", "M. ARIEL DIEN"],
    ["FOCUS", "WEB & FLUTTER"],
    ["ORG", "DKM PARAMADINA"],
    ["LOC", "JAKARTA SELATAN"],
  ];

  let ry = 996;
  rows.forEach(([label, value]) => {
    ctx.strokeStyle = "rgba(15, 23, 42, 0.18)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(82, ry);
    ctx.lineTo(FACE_W - 82, ry);
    ctx.stroke();

    ctx.fillStyle = "#64748b";
    ctx.font = "500 24px system-ui, -apple-system, sans-serif";
    ctx.fillText(label, 82, ry + 60);

    ctx.fillStyle = "#0f172a";
    ctx.font = "700 30px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(value, FACE_W - 82, ry + 60);
    ctx.textAlign = "left";

    ry += 102;
  });

  ctx.strokeStyle = "rgba(15, 23, 42, 0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(82, ry);
  ctx.lineTo(FACE_W - 82, ry);
  ctx.stroke();

  ctx.restore();

  // =========================================================================
  // BACK SIDE (u: 0.5 -> 1.0, v: 0.0 -> 0.755)
  // Minimal monochrome dark slate back matching the refined editorial card
  // =========================================================================
  ctx.save();
  ctx.translate(BACK_X, 0);

  ctx.fillStyle = "#181d27";
  ctx.fillRect(0, 0, FACE_W, FACE_H);

  // Subtle fine geometric contour lines
  ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
  ctx.lineWidth = 2;
  for (let r = 1; r <= 7; r++) {
    ctx.beginPath();
    ctx.ellipse(
      FACE_W * 0.78,
      FACE_H * 0.2,
      r * 78,
      r * 62,
      -0.2,
      0,
      Math.PI * 2
    );
    ctx.stroke();
  }

  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 24px system-ui, -apple-system, sans-serif";
  ctx.fillText("MUHAMMAD", 76, 186);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 100px system-ui, -apple-system, sans-serif";
  ctx.fillText("ARIEL DIEN", 76, 286);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(76, 330);
  ctx.lineTo(240, 330);
  ctx.stroke();

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "500 28px system-ui, -apple-system, sans-serif";
  ctx.fillText("Teknik Informatika · Univ. Paramadina", 76, 386);

  const backRows: Array<[string, string]> = [
    ["EMAIL", "dienariel3@gmail.com"],
    ["WHATSAPP", "085888770484"],
    ["ROLE", "KEPALA DIVISI DIGITAL"],
    ["ORG", "DKM UNIV. PARAMADINA"],
    ["PROJECT", "TEMU KOPLING · LBS"],
    ["ACHIEVEMENT", "JUARA 1 · IoT"],
  ];

  let by = 486;
  backRows.forEach(([label, value]) => {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(76, by);
    ctx.lineTo(FACE_W - 76, by);
    ctx.stroke();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 22px system-ui, -apple-system, sans-serif";
    ctx.fillText(label, 76, by + 48);

    ctx.fillStyle = "#f1f5f9";
    ctx.font = "600 32px system-ui, -apple-system, sans-serif";
    ctx.fillText(value, 76, by + 94);

    by += 130;
  });

  ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 76, FACE_H - 178, FACE_W - 152, 98, 14);
  ctx.stroke();

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "700 28px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("AVAILABLE FOR COLLABORATION", FACE_W / 2, FACE_H - 120);
  ctx.textAlign = "left";

  ctx.restore();
}

function createBandTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;

  // Smooth deep navy-blue fabric strap matching the website palette (zero moiré flicker)
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, "#0b1a36");
  grad.addColorStop(0.5, "#11284f");
  grad.addColorStop(1, "#0b1a36");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Clean subtle teal edge piping (harmonious with website accent #0a7a8c)
  ctx.fillStyle = "#0a7a8c";
  ctx.fillRect(0, 0, canvas.width, 10);
  ctx.fillRect(0, canvas.height - 10, canvas.width, 10);

  // Soft wide highlight seam down the center (no thin repeating lines that shimmer)
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.fillRect(0, canvas.height * 0.46, canvas.width, canvas.height * 0.08);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function Band({
  flipSignal,
  maxSpeed = 50,
  minSpeed = 10,
}: {
  flipSignal: number;
  maxSpeed?: number;
  minSpeed?: number;
}) {
  const band = useRef<THREE.Mesh>(null);
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<RigidBodyWithLerp>(null!);
  const j2 = useRef<RigidBodyWithLerp>(null!);
  const j3 = useRef<RigidBodyWithLerp>(null!);
  const card = useRef<RapierRigidBody>(null!);

  const vec = useRef(new THREE.Vector3()).current;
  const ang = useRef(new THREE.Vector3()).current;
  const rot = useRef(new THREE.Vector3()).current;
  const dir = useRef(new THREE.Vector3()).current;

  const targetYawRef = useRef(0);
  const lastFlipSignalRef = useRef(0);

  const segmentProps = {
    type: "dynamic" as const,
    canSleep: true,
    colliders: false as const,
    angularDamping: 2.8,
    linearDamping: 2.8,
  };

  const { nodes } = useGLTF(GLTF_PATH) as unknown as {
    nodes: GLTFNodes;
  };
  const { width, height } = useThree((state) => state.size);

  // Build custom high-res Front/Back Card CanvasTexture with user's photo
  const cardTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 2048;
    canvas.height = 2048;
    const ctx = canvas.getContext("2d")!;
    drawCardAtlas(ctx, null);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = false; // standard glTF UV layout
    tex.anisotropy = 16;
    tex.needsUpdate = true;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      drawCardAtlas(ctx, img);
      tex.needsUpdate = true;
    };
    img.src = PHOTO_PATH;

    return tex;
  }, []);

  const bandTexture = useMemo(() => createBandTexture(), []);

  useEffect(() => {
    return () => {
      cardTexture.dispose();
      bandTexture.dispose();
    };
  }, [cardTexture, bandTexture]);

  // Trigger smooth 180° flip when user clicks "Balik Kartu" or double-clicks card
  useEffect(() => {
    if (flipSignal > lastFlipSignalRef.current) {
      lastFlipSignalRef.current = flipSignal;
      targetYawRef.current = targetYawRef.current === 0 ? Math.PI : 0;
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
    }
  }, [flipSignal]);

  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ])
  );
  const [dragged, drag] = useState<THREE.Vector3 | false>(false);
  const [hovered, hover] = useState(false);

  useRopeJoint(fixed, j1, [
    [0, 0, 0],
    [0, 0, 0],
    1,
  ]);
  useRopeJoint(j1, j2, [
    [0, 0, 0],
    [0, 0, 0],
    1,
  ]);
  useRopeJoint(j2, j3, [
    [0, 0, 0],
    [0, 0, 0],
    1,
  ]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 1.45, 0],
  ]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? "grabbing" : "grab";
      return () => {
        document.body.style.cursor = "auto";
      };
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }

    if (fixed.current && j1.current && j2.current && j3.current && card.current) {
      [j1, j2].forEach((ref) => {
        const body = ref.current;
        if (!body.lerped) {
          body.lerped = new THREE.Vector3().copy(body.translation());
        }
        const clampedDistance = Math.max(
          0.1,
          Math.min(1, body.lerped.distanceTo(body.translation()))
        );
        body.lerped.lerp(
          body.translation(),
          delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      });

      // Offset slightly upward (+0.18) so ribbon stops cleanly inside top of D-ring
      curve.points[0].copy(j3.current.translation());
      curve.points[0].y += 0.18;
      curve.points[1].copy(j2.current.lerped!);
      curve.points[2].copy(j1.current.lerped!);
      curve.points[3].copy(fixed.current.translation());

      const geo = band.current?.geometry as
        | { setPoints?: (pts: THREE.Vector3[]) => void }
        | undefined;
      geo?.setPoints?.(curve.getPoints(32));

      // Smoothly spring Y rotation toward targetYaw (0 = front, PI = back)
      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      const q = card.current.rotation();
      const euler = new THREE.Euler().setFromQuaternion(
        new THREE.Quaternion(q.x, q.y, q.z, q.w),
        "YXZ"
      );
      let yawDiff = targetYawRef.current - euler.y;
      while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
      while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;

      card.current.setAngvel(
        { x: ang.x, y: ang.y * 0.82 + yawDiff * 1.4, z: ang.z },
        true
      );
    }
  });

  curve.curveType = "chordal";

  const triggerLocalFlip = () => {
    targetYawRef.current = targetYawRef.current === 0 ? Math.PI : 0;
    [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
  };

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[2, 0, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onDoubleClick={(e) => {
              e.stopPropagation();
              triggerLocalFlip();
            }}
            onPointerUp={(e) => {
              (
                e.target as HTMLElement & {
                  releasePointerCapture?: (id: number) => void;
                }
              )?.releasePointerCapture?.(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e) => {
              (
                e.target as HTMLElement & {
                  setPointerCapture?: (id: number) => void;
                }
              )?.setPointerCapture?.(e.pointerId);
              drag(
                new THREE.Vector3()
                  .copy(e.point)
                  .sub(vec.copy(card.current.translation()))
              );
            }}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                map={cardTexture}
                map-anisotropy={16}
                clearcoat={0.55}
                clearcoatRoughness={0.25}
                roughness={0.45}
                metalness={0.08}
              />
            </mesh>
            <mesh geometry={nodes.clip.geometry}>
              <meshStandardMaterial
                color="#d8dde3"
                metalness={0.85}
                roughness={0.22}
              />
            </mesh>
            <mesh geometry={nodes.clamp.geometry}>
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.85}
                roughness={0.24}
              />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band} position={[0, 0, -0.18]} renderOrder={-5}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={true}
          depthWrite={false}
          resolution={[width, height]}
          useMap
          map={bandTexture}
          repeat={[-2, 1]}
          lineWidth={0.92}
        />
      </mesh>
    </>
  );
}

export default function ThreeLanyardCard() {
  const [flipSignal, setFlipSignal] = useState(0);
  const [isBack, setIsBack] = useState(false);

  const handleFlip = () => {
    setFlipSignal((prev) => prev + 1);
    setIsBack((prev) => !prev);
  };

  return (
    <div className="lanyard-3d-anchor" aria-label="Kartu ID 3D interaktif">
      <Canvas
        camera={{ position: [0, 0, 13], fov: 25 }}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <ambientLight intensity={1.75} />
        <Physics interpolate gravity={[0, -40, 0]} timeStep={1 / 60}>
          <Band flipSignal={flipSignal} />
        </Physics>
        <Environment blur={0.75}>
          <Lightformer
            intensity={1.3}
            color="white"
            position={[0, -1, 5]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={1.8}
            color="white"
            position={[-1, -1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={1.8}
            color="white"
            position={[1, 1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3.5}
            color="white"
            position={[-10, 0, 14]}
            rotation={[0, Math.PI / 2, Math.PI / 3]}
            scale={[100, 10, 1]}
          />
        </Environment>
      </Canvas>

      {/* Flip button anchored subtly at the bottom-right above VIEW PROJECTS */}
      <button
        type="button"
        onClick={handleFlip}
        className="lanyard-flip-btn"
      >
        ↻ {isBack ? "LIHAT DEPAN" : "BALIK KARTU"}
      </button>
    </div>
  );
}
