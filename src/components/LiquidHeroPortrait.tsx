"use client";

import { useEffect, useRef, useState } from "react";

interface LiquidHeroPortraitProps {
  normalSrc: string;
  alterSrc: string;
  alt: string;
  forceAlter?: boolean;
}

interface TrailNode {
  x: number;
  y: number;
  r: number;
  life: number;
}

const MAX_NODES = 24;

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    vUv.y = 1.0 - vUv.y;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;

  uniform sampler2D uNormalTex;
  uniform sampler2D uAlterTex;
  uniform vec2 uResolution;
  uniform float uNormalAspect;
  uniform float uAlterAspect;
  uniform float uIntroMelt;    // 1 = alter, 0 = normal (opening melt animation)
  uniform float uAuraProgress; // 0..1 smooth circular transition for SHOW AURA
  uniform float uAuraMode;     // 0 = normal base (cursor reveals alter), 1 = alter base (cursor reveals normal)
  uniform vec4 uNodes[${MAX_NODES}]; // xy = uv pos, z = radius, w = active(0..1)

  // Map canvas UV to image UV using contain-bottom framing (zero distortion)
  vec2 fitContainBottom(vec2 uv, float canvasAspect, float imgAspect) {
    vec2 outUv = uv;
    if (canvasAspect > imgAspect) {
      float scaleX = canvasAspect / imgAspect;
      outUv.x = (uv.x - 0.5) * scaleX + 0.5;
    } else {
      float scaleY = imgAspect / canvasAspect;
      outUv.y = 1.0 - (1.0 - uv.y) * scaleY;
    }
    return outUv;
  }

  vec4 sampleSafe(sampler2D tex, vec2 uv) {
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      return vec4(0.0);
    }
    return texture2D(tex, uv);
  }

  // Smooth polynomial minimum for silky metaball / teardrop blending
  float smin(float a, float b, float k) {
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
  }

  // Distance from point p to line segment a-b with linearly interpolated radius
  float sdTaperedSegment(vec2 p, vec2 a, vec2 b, float ra, float rb) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float baDot = dot(ba, ba);
    float h = baDot > 0.000001 ? clamp(dot(pa, ba) / baDot, 0.0, 1.0) : 0.0;
    float r = mix(ra, rb, h);
    return length(pa - ba * h) - r;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 normalUv = fitContainBottom(vUv, aspect, uNormalAspect);
    vec2 alterUv = fitContainBottom(vUv, aspect, uAlterAspect);

    vec4 normalCol = sampleSafe(uNormalTex, normalUv);
    vec4 alterCol = sampleSafe(uAlterTex, alterUv);

    float silhouetteAlpha = max(normalCol.a, alterCol.a);
    if (silhouetteAlpha < 0.01) {
      discard;
    }

    vec2 p = vec2(vUv.x * aspect, vUv.y);
    float aa = 0.0018;
    vec3 yellowCore = vec3(1.0, 0.985, 0.88);  // razor-thin bright white-gold highlight
    vec3 yellowMain = vec3(1.0, 0.831, 0.231); // #ffd43b

    // ---------------------------------------------------------------------
    // 1. Base state transition: SHOW AURA smooth circular wave (normal <-> alter)
    // ---------------------------------------------------------------------
    vec2 center = vec2(0.5 * aspect, 0.44);
    float maxR = length(vec2(0.62 * aspect, 0.72));
    float circleD = length(p - center) - (uAuraProgress * maxR);
    if (uAuraProgress < 0.002) {
      circleD = 1.0;
    } else if (uAuraProgress > 0.996) {
      circleD = -1.0;
    }
    float auraMask = smoothstep(aa, -aa, circleD);

    vec4 currentBase = mix(normalCol, alterCol, auraMask);
    // When SHOW AURA is on (uAuraMode = 1), cursor reveals normalCol (image.png)
    vec4 revealTex = mix(alterCol, normalCol, uAuraMode);

    // ---------------------------------------------------------------------
    // 2. Cursor/touch SDF teardrop trail (works in BOTH Normal & Show Aura modes!)
    // ---------------------------------------------------------------------
    float trailD = 10.0;
    for (int i = 0; i < ${MAX_NODES - 1}; i++) {
      vec4 a = uNodes[i];
      vec4 b = uNodes[i + 1];
      if (a.w > 0.005 && b.w > 0.005) {
        vec2 pa = vec2(a.x * aspect, a.y);
        vec2 pb = vec2(b.x * aspect, b.y);
        float segD = sdTaperedSegment(p, pa, pb, a.z, b.z);
        trailD = smin(trailD, segD, 0.032);
      } else if (a.w > 0.005) {
        vec2 pa = vec2(a.x * aspect, a.y);
        float ptD = length(p - pa) - a.z;
        trailD = smin(trailD, ptD, 0.032);
      }
    }

    // ---------------------------------------------------------------------
    // 3. Opening melt animation (alter melts down to normal like rinlayheang.me)
    // ---------------------------------------------------------------------
    float introActive = step(0.001, uIntroMelt);
    float wave = sin(vUv.x * 5.2) * 0.048 + cos(vUv.x * 9.4) * 0.018;
    float lineY = mix(-0.14, 1.18, uIntroMelt) + wave;
    float meltD = vUv.y - lineY;
    if (uIntroMelt > 0.992) {
      meltD = -1.0;
    } else if (uIntroMelt < 0.002) {
      meltD = 10.0;
    }

    // Apply cursor trail reveal on top of current base
    float trailMask = smoothstep(aa, -aa, trailD);
    vec4 composed = mix(currentBase, revealTex, trailMask);

    // Ultra-thin crystal-clear golden-yellow portal rim on cursor trail
    float tCore = exp(-pow(trailD / 0.0013, 2.0));
    float tRim = exp(-pow(trailD / 0.0032, 2.0));
    float tBloom = exp(-abs(trailD) / 0.009) * 0.16;

    // Ultra-thin golden-yellow rim on opening melt wave (fades cleanly once finished)
    float mFade = smoothstep(0.0, 0.06, uIntroMelt) * (1.0 - smoothstep(0.94, 1.0, uIntroMelt));
    float mCore = exp(-pow(meltD / 0.0016, 2.0)) * mFade * introActive;
    float mRim = exp(-pow(meltD / 0.0038, 2.0)) * mFade * introActive;
    float mBloom = exp(-abs(meltD) / 0.011) * 0.18 * mFade * introActive;

    // Ultra-thin golden-yellow rim during SHOW AURA circular transition
    float aFade = smoothstep(0.0, 0.05, uAuraProgress) * (1.0 - smoothstep(0.95, 1.0, uAuraProgress));
    float aCore = exp(-pow(circleD / 0.0015, 2.0)) * aFade;
    float aRim = exp(-pow(circleD / 0.0036, 2.0)) * aFade;
    float aBloom = exp(-abs(circleD) / 0.010) * 0.16 * aFade;

    // Blend opening melt alterCol on top during intro
    float introMask = smoothstep(aa, -aa, meltD) * introActive;
    composed = mix(composed, alterCol, introMask);

    float totalCore = max(max(tCore, mCore), aCore);
    float totalRim = max(max(tRim, mRim), aRim);
    float totalBloom = max(max(tBloom, mBloom), aBloom);

    // Keep portal interior completely clear & sharp (no muddy yellow haze)
    vec3 color = mix(composed.rgb, yellowMain, clamp(totalBloom + totalRim * 0.9, 0.0, 1.0));
    color = mix(color, yellowCore, clamp(totalCore * 0.92, 0.0, 1.0));

    float rimAlpha = clamp((totalRim * 0.95 + totalBloom * 0.35) * silhouetteAlpha, 0.0, 1.0);
    float alpha = max(composed.a, rimAlpha);

    gl_FragColor = vec4(color, alpha);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function loadTexture(
  gl: WebGLRenderingContext,
  src: string,
  onReady: (imgAspect: number) => void
): WebGLTexture | null {
  const texture = gl.createTexture();
  if (!texture) return null;

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    new Uint8Array([0, 0, 0, 0])
  );

  const img = new window.Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    const ratio =
      img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 1;
    onReady(ratio);
  };
  img.src = src;

  return texture;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function LiquidHeroPortrait({
  normalSrc,
  alterSrc,
  alt,
  forceAlter = false,
}: LiquidHeroPortraitProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const forceAlterRef = useRef(forceAlter);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    forceAlterRef.current = forceAlter;
  }, [forceAlter]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uNormalTex = gl.getUniformLocation(program, "uNormalTex");
    const uAlterTex = gl.getUniformLocation(program, "uAlterTex");
    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uNormalAspect = gl.getUniformLocation(program, "uNormalAspect");
    const uAlterAspect = gl.getUniformLocation(program, "uAlterAspect");
    const uIntroMelt = gl.getUniformLocation(program, "uIntroMelt");
    const uAuraProgress = gl.getUniformLocation(program, "uAuraProgress");
    const uAuraMode = gl.getUniformLocation(program, "uAuraMode");
    const uNodes = gl.getUniformLocation(program, "uNodes");

    let loadedCount = 0;
    let normalAspect = 1;
    let alterAspect = 1;
    let introStartTime: number | null = null;

    const normalTex = loadTexture(gl, normalSrc, (ratio) => {
      normalAspect = ratio;
      loadedCount += 1;
      if (loadedCount >= 2) {
        introStartTime = performance.now();
        setWebglReady(true);
      }
    });
    const alterTex = loadTexture(gl, alterSrc, (ratio) => {
      alterAspect = ratio;
      loadedCount += 1;
      if (loadedCount >= 2) {
        introStartTime = performance.now();
        setWebglReady(true);
      }
    });

    // Smooth spring-interpolated pointer state for zero jitter
    let pointerActive = false;
    let lastMoveTime = -10;
    let targetX = 0.5;
    let targetY = 0.45;
    let smoothX = 0.5;
    let smoothY = 0.45;

    const nodes: TrailNode[] = [];
    const maxRadius = 0.112;
    const idleTimeout = 0.015; // instant snappy retract like original site

    const setPointerFromClient = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = (clientX - rect.left) / rect.width;
      targetY = (clientY - rect.top) / rect.height;
      if (!pointerActive) {
        smoothX = targetX;
        smoothY = targetY;
      }
      pointerActive = true;
      lastMoveTime = (performance.now() - startTime) / 1000;
    };

    const handlePointerMove = (e: PointerEvent) => {
      setPointerFromClient(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      pointerActive = false;
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        setPointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        setPointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTouchEnd = () => {
      pointerActive = false;
    };

    wrapper.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    wrapper.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    wrapper.addEventListener("touchstart", handleTouchStart, { passive: true });
    wrapper.addEventListener("touchmove", handleTouchMove, { passive: true });
    wrapper.addEventListener("touchend", handleTouchEnd, { passive: true });

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrapper);

    let rafId = 0;
    let lastTime = performance.now();
    const startTime = lastTime;
    let auraLinear = 0;
    let headRadius = 0;

    const flatNodes = new Float32Array(MAX_NODES * 4);

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Smooth Aura circular toggle (~0.95s easeInOutCubic)
      const auraTarget = forceAlterRef.current ? 1 : 0;
      const auraSpeed = 1.1;
      if (auraLinear < auraTarget) {
        auraLinear = Math.min(1, auraLinear + dt * auraSpeed);
      } else if (auraLinear > auraTarget) {
        auraLinear = Math.max(0, auraLinear - dt * auraSpeed);
      }
      const auraProgress = easeInOutCubic(auraLinear);

      // Show normal face directly on initial load (no opening snake/chrome melt)
      const introMelt = 0.0;

      // Exponentially smooth pointer position (liquid inertia)
      const followRate = 1.0 - Math.exp(-dt * 18.0);
      smoothX += (targetX - smoothX) * followRate;
      smoothY += (targetY - smoothY) * followRate;

      // Smooth head radius grow/shrink (fast snappy retract like original site)
      const isActive = pointerActive && elapsed - lastMoveTime < idleTimeout;
      const targetR = isActive ? maxRadius : 0;
      const radiusRate = 1.0 - Math.exp(-dt * (isActive ? 22.0 : 18.0));
      headRadius += (targetR - headRadius) * radiusRate;

      // Push head node each frame while visible to form a seamless tapered teardrop
      if (headRadius > 0.004) {
        nodes.unshift({
          x: smoothX,
          y: smoothY,
          r: headRadius,
          life: 1.0,
        });
        if (nodes.length > MAX_NODES) {
          nodes.pop();
        }
      }

      // Fast smooth decay into a sharp comet tail
      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        n.life -= dt * 6.8;
        n.r *= 1.0 - Math.min(1, dt * 8.2);
        if (n.life <= 0.01 || n.r <= 0.002) {
          nodes.splice(i, 1);
        }
      }

      flatNodes.fill(0);
      for (let i = 0; i < nodes.length && i < MAX_NODES; i++) {
        const n = nodes[i];
        const taper = Math.pow(Math.max(0, 1.0 - i / MAX_NODES), 0.72);
        flatNodes[i * 4] = n.x;
        flatNodes[i * 4 + 1] = n.y;
        flatNodes[i * 4 + 2] = n.r * taper;
        flatNodes[i * 4 + 3] = Math.max(0, Math.min(1, n.life));
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, normalTex);
      gl.uniform1i(uNormalTex, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, alterTex);
      gl.uniform1i(uAlterTex, 1);

      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uNormalAspect, normalAspect);
      gl.uniform1f(uAlterAspect, alterAspect);
      gl.uniform1f(uIntroMelt, introMelt);
      gl.uniform1f(uAuraProgress, auraProgress);
      gl.uniform1f(uAuraMode, forceAlterRef.current ? 1.0 : 0.0);
      gl.uniform4fv(uNodes, flatNodes);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      wrapper.removeEventListener("pointermove", handlePointerMove);
      wrapper.removeEventListener("pointerleave", handlePointerLeave);
      wrapper.removeEventListener("touchstart", handleTouchStart);
      wrapper.removeEventListener("touchmove", handleTouchMove);
      wrapper.removeEventListener("touchend", handleTouchEnd);

      if (normalTex) gl.deleteTexture(normalTex);
      if (alterTex) gl.deleteTexture(alterTex);
      if (buffer) gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [normalSrc, alterSrc]);

  return (
    <div ref={wrapperRef} className="rin-hero-portrait" aria-label={alt}>
      {!webglReady && (
        <img
          src={normalSrc}
          alt={alt}
          className="h-full w-full object-contain object-bottom"
        />
      )}
      <canvas
        ref={canvasRef}
        className={`h-full w-full transition-opacity duration-300 ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
