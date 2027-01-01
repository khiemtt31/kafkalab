"use client";

import { useEffect, useRef } from "react";
import { HEX_FRAGMENT_SHADER, HEX_VERTEX_SHADER } from "@/lib/hexShader";

interface UniformLocations {
  resolution: WebGLUniformLocation | null;
  time: WebGLUniformLocation | null;
  mouse: WebGLUniformLocation | null;
  mouseTrail: WebGLUniformLocation | null;
  mouseNorm: WebGLUniformLocation | null;
  focusStrength: WebGLUniformLocation | null;
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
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

function initProgram(gl: WebGLRenderingContext): {
  program: WebGLProgram;
  buffer: WebGLBuffer;
  uniforms: UniformLocations;
} | null {
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, HEX_VERTEX_SHADER);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, HEX_FRAGMENT_SHADER);
  if (!vertexShader || !fragmentShader) {
    if (vertexShader) gl.deleteShader(vertexShader);
    if (fragmentShader) gl.deleteShader(fragmentShader);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const buffer = gl.createBuffer();
  if (!buffer) {
    gl.deleteProgram(program);
    return null;
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  // Full-screen triangle covers clip space cleanly with zero diagonal seam.
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );

  const posLoc = gl.getAttribLocation(program, "a_position");
  if (posLoc < 0) {
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    return null;
  }
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  return {
    program,
    buffer,
    uniforms: {
      resolution: gl.getUniformLocation(program, "u_resolution"),
      time: gl.getUniformLocation(program, "u_time"),
      mouse: gl.getUniformLocation(program, "u_mouse"),
      mouseTrail: gl.getUniformLocation(program, "u_mouseTrail"),
      mouseNorm: gl.getUniformLocation(program, "u_mouseNorm"),
      focusStrength: gl.getUniformLocation(program, "u_focusStrength"),
    },
  };
}

function damp(current: number, target: number, lambda: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

export function HexGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" }) ??
      canvas.getContext("webgl", { antialias: true, alpha: false, powerPreference: "high-performance" });

    if (!gl) return;

    let resources = initProgram(gl);
    if (!resources) return;

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let lastTimestamp = performance.now();
    let elapsed = 0;
    let pointerActive = false;
    let hasInteracted = false;

    let targetX = 0.52;
    let targetY = 0.5;
    let targetFocus = 0.82;

    let mouseX = 0.52;
    let mouseY = 0.5;
    let trailX = 0.52;
    let trailY = 0.5;
    let focusStrength = 0.82;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(window.innerWidth * dpr));
      const height = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };

    const draw = () => {
      if (!resources) return;
      gl.useProgram(resources.program);
      gl.uniform2f(resources.uniforms.resolution, canvas.width, canvas.height);
      gl.uniform1f(resources.uniforms.time, elapsed);
      gl.uniform2f(resources.uniforms.mouse, mouseX, mouseY);
      gl.uniform2f(resources.uniforms.mouseTrail, trailX, trailY);
      gl.uniform2f(resources.uniforms.mouseNorm, (mouseX - 0.5) * 2, (mouseY - 0.5) * 2);
      gl.uniform1f(resources.uniforms.focusStrength, focusStrength);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastTimestamp) / 1000, 0), 0.05);
      lastTimestamp = now;
      elapsed += dt;

      if (!hasInteracted) {
        targetX = 0.5 + Math.sin(elapsed * 0.28) * 0.16;
        targetY = 0.5 + Math.sin(elapsed * 0.42 + 0.8) * 0.11;
        targetFocus = 0.78 + Math.sin(elapsed * 0.55) * 0.06;
      } else {
        targetFocus = pointerActive ? 1.0 : 0.0;
      }

      // Asymmetric hover-in / hover-out damping per transitions-polish rules.
      const focusLambda = targetFocus > focusStrength ? 8.5 : 3.2;
      mouseX = damp(mouseX, targetX, 9.5, dt);
      mouseY = damp(mouseY, targetY, 9.5, dt);
      trailX = damp(trailX, mouseX, 3.2, dt);
      trailY = damp(trailY, mouseY, 3.2, dt);
      focusStrength = damp(focusStrength, targetFocus, focusLambda, dt);

      draw();
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      hasInteracted = true;
      pointerActive = true;
      targetX = event.clientX / Math.max(window.innerWidth, 1);
      // WebGL gl_FragCoord.y runs bottom-to-top.
      targetY = 1.0 - event.clientY / Math.max(window.innerHeight, 1);
      if (reducedMotion) {
        mouseX = targetX;
        mouseY = targetY;
        trailX = targetX;
        trailY = targetY;
        focusStrength = 1.0;
        draw();
      }
    };

    const handlePointerLeave = () => {
      if (!hasInteracted) return;
      pointerActive = false;
      if (reducedMotion) {
        focusStrength = 0.0;
        draw();
      }
    };

    const handleResize = () => {
      syncSize();
      draw();
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      resources = null;
    };

    const handleContextRestored = () => {
      resources = initProgram(gl);
      if (!resources) return;
      syncSize();
      draw();
      if (!reducedMotion && !rafId) {
        lastTimestamp = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    syncSize();
    draw();

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    if (!reducedMotion) {
      lastTimestamp = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      if (resources && !gl.isContextLost()) {
        gl.deleteBuffer(resources.buffer);
        gl.deleteProgram(resources.program);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
}
