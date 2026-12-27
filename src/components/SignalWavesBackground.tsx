'use client';

import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec3 position;
  varying vec2 vTexCoord;
  void main() {
    vec3 pos = position;
    vTexCoord = (pos.xy + 1.0) * 0.5;
    gl_Position = vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vTexCoord;
  uniform float u_time;
  uniform float u_amplitude;
  uniform float u_frequency;
  uniform float u_opacity;

  float rand(vec2 n) {
    return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = rand(i);
    float b = rand(i + vec2(1.0, 0.0));
    float c = rand(i + vec2(0.0, 1.0));
    float d = rand(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 uv = vTexCoord;
    float wave = sin(uv.x * u_frequency + u_time * 2.0) * u_amplitude;
    float noiseVal = noise(uv * 10.0 + u_time) * 0.1;
    float mask = smoothstep(0.0, 0.01, uv.y - (0.5 + wave + noiseVal));
    vec3 color = vec3(0.82, 0.85, 0.70) * mask * u_opacity;
    gl_FragColor = vec4(color, mask * u_opacity);
  }
`;

export default function SignalWavesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: true });
    if (!gl) return;

    function createShader(context: WebGLRenderingContext, type: number, source: string) {
      const shader = context.createShader(type);
      if (!shader) return null;
      context.shaderSource(shader, source);
      context.compileShader(shader);
      if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) {
        console.error(context.getShaderInfoLog(shader));
        context.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1, 1, 0]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 3, gl.FLOAT, false, 0, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uAmp = gl.getUniformLocation(program, 'u_amplitude');
    const uFreq = gl.getUniformLocation(program, 'u_frequency');
    const uOp = gl.getUniformLocation(program, 'u_opacity');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startTime = Date.now();
    let rafId: number | null = null;
    let isVisible = false;
    let disposed = false;

    function resize() {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    function drawFrame() {
      if (!gl) return;
      const elapsed = (Date.now() - startTime) / 1000;
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uAmp, 0.15);
      gl.uniform1f(uFreq, 8.0);
      gl.uniform1f(uOp, 0.25);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    function renderLoop() {
      if (disposed || !isVisible) {
        rafId = null;
        return;
      }
      drawFrame();
      rafId = requestAnimationFrame(renderLoop);
    }

    function startLoop() {
      if (!prefersReducedMotion && rafId === null && !disposed) {
        rafId = requestAnimationFrame(renderLoop);
      }
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    const handleResize = () => {
      resize();
      if (prefersReducedMotion) drawFrame();
    };

    resize();
    window.addEventListener('resize', handleResize);
    drawFrame();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    return () => {
      disposed = true;
      stopLoop();
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
