"use client";

import { useEffect, useRef, useState } from "react";

interface LanyardCardProps {
  name?: string;
  role?: string;
  focus?: string;
  org?: string;
  location?: string;
  photoSrc?: string;
  year?: string;
}

export default function LanyardCard({
  name = "M. ARIEL DIEN",
  role = "WEB, MOBILE // UI/UX",
  focus = "WEB & FLUTTER",
  org = "FULLSTACK & MOBILE",
  location = "JAKARTA SELATAN",
  photoSrc = "/images/foto-normal.png",
  year = "2026",
}: LanyardCardProps) {
  const pivotRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const BASE_STRAP_HEIGHT = 158;

  // Physics state stored in ref for 60fps smooth swinging without React re-renders
  const physics = useRef({
    angle: -11,
    angularVel: 28,
    pullY: -360, // starts above viewport and drops in elastically on mount
    pullVelY: 180,
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    startAngle: 0,
    startPullY: 0,
  });

  useEffect(() => {
    let rafId = 0;
    let last = performance.now();
    const start = last;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = (now - start) / 1000;
      const p = physics.current;

      if (!p.dragging) {
        // Gentle ambient breeze sway + lively elastic pendulum spring back to center
        const breeze = Math.sin(t * 1.15) * 2.1 + Math.sin(t * 0.52) * 1.0;
        const stiffness = 22.0;
        const damping = 2.3;

        const force = (breeze - p.angle) * stiffness;
        p.angularVel += (force - p.angularVel * damping) * dt;
        p.angle += p.angularVel * dt;

        // Bouncy vertical elastic stretch recoil (strap stretches & recoils)
        const forceY = -p.pullY * 34.0;
        p.pullVelY += (forceY - p.pullVelY * 3.6) * dt;
        p.pullY += p.pullVelY * dt;

        // Dynamic 3D tilt following swing velocity
        p.targetTiltY = Math.max(-20, Math.min(20, -p.angularVel * 0.36));
      }

      const tiltFollow = 1 - Math.exp(-dt * 11);
      p.tiltX += (p.targetTiltX - p.tiltX) * tiltFollow;
      p.tiltY += (p.targetTiltY - p.tiltY) * tiltFollow;

      // Keep top of strap ALWAYS anchored at the top edge by stretching strap height
      // On initial drop (pullY < -70), shift assembly up above top edge cleanly
      const strapEl = strapRef.current;
      if (strapEl) {
        const stretchedHeight = Math.max(88, BASE_STRAP_HEIGHT + p.pullY);
        strapEl.style.height = `${stretchedHeight.toFixed(1)}px`;
        const widthPx = Math.max(26, Math.min(36, 34 - p.pullY * 0.065));
        strapEl.style.width = `${widthPx.toFixed(1)}px`;
      }

      const el = pivotRef.current;
      if (el) {
        const dropOffset = p.pullY < -70 ? p.pullY + 70 : 0;
        el.style.transform = `translate3d(0, ${dropOffset.toFixed(1)}px, 0) rotate(${p.angle.toFixed(2)}deg) perspective(1000px) rotateX(${p.tiltX.toFixed(2)}deg) rotateY(${p.tiltY.toFixed(2)}deg)`;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = physics.current;
    p.dragging = true;
    p.moved = false;
    p.startX = e.clientX;
    p.startY = e.clientY;
    p.startAngle = p.angle;
    p.startPullY = p.pullY;
    p.angularVel = 0;
    p.pullVelY = 0;
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physics.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;

    if (p.dragging) {
      const dx = e.clientX - p.startX;
      const dy = e.clientY - p.startY;
      if (Math.hypot(dx, dy) > 6) {
        p.moved = true;
      }
      p.angle = Math.max(-36, Math.min(36, p.startAngle - dx * 0.16));
      p.pullY = Math.max(-40, Math.min(110, p.startPullY + dy * 0.65));
      p.targetTiltY = Math.max(-24, Math.min(24, dx * 0.14));
      p.targetTiltX = Math.max(-16, Math.min(16, -dy * 0.09));
    } else {
      p.targetTiltX = -ny * 10;
      p.targetTiltY = nx * 12;
    }
  };

  const handlePointerUp = () => {
    const p = physics.current;
    if (!p.dragging) return;
    const wasTap = !p.moved;
    p.dragging = false;
    p.targetTiltX = 0;
    setDragging(false);

    // Simple tap/click flips the card
    if (wasTap) {
      setFlipped((prev) => !prev);
    }
  };

  const handlePointerLeave = () => {
    const p = physics.current;
    if (!p.dragging) {
      p.targetTiltX = 0;
      p.targetTiltY = 0;
    }
  };

  return (
    <div className="lanyard-anchor">
      <div
        ref={pivotRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        className={`lanyard-assembly ${dragging ? "is-dragging" : ""}`}
        aria-label="Kartu ID interaktif — tap untuk membalik, tarik untuk mengayunkan"
      >
        {/* Clean woven white fabric lanyard strap (stretches elastically from top) */}
        <div ref={strapRef} className="lanyard-strap" aria-hidden="true">
          <div className="lanyard-strap-stitch" />
        </div>

        {/* Solid metal crimp bar (never distorts when strap stretches) */}
        <div className="lanyard-crimp" aria-hidden="true" />

        {/* Realistic metallic chrome swivel clasp & lobster hook */}
        <svg
          className="lanyard-clasp"
          viewBox="0 0 64 72"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="claspMetal" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6b7280" />
              <stop offset="28%" stopColor="#f8fafc" />
              <stop offset="55%" stopColor="#9ca3af" />
              <stop offset="82%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id="claspDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="50%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          {/* Upper D-ring loop securely attached to crimp bar */}
          <path
            d="M19 0 V9 C19 15, 24 19, 32 19 C40 19, 45 15, 45 9 V0"
            stroke="url(#claspMetal)"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Swivel collar / barrel */}
          <rect
            x="25"
            y="16"
            width="14"
            height="12"
            rx="3"
            fill="url(#claspMetal)"
            stroke="#475569"
            strokeWidth="1"
          />
          <line x1="25" y1="22" x2="39" y2="22" stroke="#475569" strokeWidth="1" opacity="0.5" />
          {/* Tapered hook body */}
          <path
            d="M27.5 28 H36.5 L34.5 39 H29.5 Z"
            fill="url(#claspDark)"
            stroke="#334155"
            strokeWidth="0.8"
          />
          {/* Crisp lobster claw hook hooking directly into slot hole */}
          <path
            d="M32 38 C24.5 38, 22 46, 23 55 C24 62, 28 66, 32 66 C36 66, 40 62, 41 54 C41.6 48, 39.5 41.5, 35 39"
            stroke="url(#claspMetal)"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Inner spring gate latch */}
          <path
            d="M35.5 40 L38.5 52"
            stroke="#475569"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>

        {/* True 3D flipping card stage (no overflow:hidden so preserve-3d works properly) */}
        <div className="lanyard-flip-stage">
          <div className={`lanyard-flipper ${flipped ? "is-flipped" : ""}`}>
            {/* FRONT FACE — entire frosted PVC sleeve + crisp white card */}
            <div className="lanyard-face lanyard-sleeve">
              <div className="lanyard-slot" />
              <div className="lanyard-gloss" aria-hidden="true" />

              <div className="lanyard-card">
                <div className="lanyard-card-top">
                  <div>
                    <p
                      className="lanyard-card-title cond"
                      style={{ fontSize: "23px" }}
                    >
                      TEKNIK
                    </p>
                    <p
                      className="lanyard-card-title cond"
                      style={{ fontSize: "23px" }}
                    >
                      INFORMATIKA
                    </p>
                  </div>
                  <span className="lanyard-card-year">{year}</span>
                </div>

                <div className="lanyard-card-role">{role}</div>

                <div className="lanyard-card-photo">
                  <img src={photoSrc} alt={name} draggable={false} />
                </div>

                <dl className="lanyard-card-info">
                  <div>
                    <dt>NAME</dt>
                    <dd>{name}</dd>
                  </div>
                  <div>
                    <dt>ROLE</dt>
                    <dd>{org}</dd>
                  </div>
                  <div>
                    <dt>CAMPUS</dt>
                    <dd>{focus}</dd>
                  </div>
                  <div>
                    <dt>LOC</dt>
                    <dd>{location}</dd>
                  </div>
                </dl>
              </div>
          </div>

          {/* BACK FACE — entire frosted PVC sleeve + sleek dark slate card */}
          <div className="lanyard-face lanyard-face-back lanyard-sleeve">
            <div className="lanyard-slot" />
            <div className="lanyard-gloss" aria-hidden="true" />

            <div className="lanyard-card-back">
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                MUHAMMAD
              </p>
              <p className="cond mt-0.5 text-[24px] leading-none text-white">
                ARIEL DIEN
              </p>
              <div className="my-2 h-[1.5px] w-10 bg-white/30" />
              <dl className="space-y-1.5 text-[8px]">
                <div className="border-t border-white/10 pt-1.5">
                  <dt className="tracking-wider text-slate-400">ACHIEVEMENT</dt>
                  <dd className="font-semibold text-slate-100">
                    Juara 1 IoT · IT FEST 6.0
                  </dd>
                </div>
                <div className="border-t border-white/10 pt-1.5">
                  <dt className="tracking-wider text-slate-400">EMAIL</dt>
                  <dd className="font-semibold text-slate-100">
                    dienariel3@gmail.com
                  </dd>
                </div>
                <div className="border-t border-white/10 pt-1.5">
                  <dt className="tracking-wider text-slate-400">LOCATION</dt>
                  <dd className="font-semibold text-slate-100">
                    Jakarta Selatan, ID
                  </dd>
                </div>
                <div className="border-t border-white/10 pt-1.5">
                  <dt className="tracking-wider text-slate-400">STATUS</dt>
                  <dd className="font-semibold text-[#ffd43b]">
                    Open to Collaborate
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
