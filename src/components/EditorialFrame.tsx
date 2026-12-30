import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import type { SiteConfig } from '../types/site';

interface EditorialFrameProps {
  frame: SiteConfig['hero']['frame'];
  pointerX: number;
  pointerY: number;
}

type VideoWithVFC = HTMLVideoElement & {
  requestVideoFrameCallback?: (callback: () => void) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

const PLAYBACK_RATE = 0.72;

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform float uTime;

const float V_TOP = 0.355;
const float ZOOM = 1.16;
const float JOIN_VY = (0.0 - 0.5) / ZOOM + 0.5;

void main() {
  float x = vUv.x;
  float y = vUv.y;
  vec2 sampleUv;

  if (y >= V_TOP) {
    float localY = (y - V_TOP) / (1.0 - V_TOP);
    float zx = (x - 0.5) / ZOOM + 0.5;
    float zy = (localY - 0.5) / ZOOM + 0.5;
    sampleUv = vec2(zx, zy);
  } else {
    float t = (V_TOP - y) / V_TOP;
    float taper = 1.0 - 0.15 * t;
    float sway = sin(t * 3.8 - uTime * 5.0) * 0.002 * (t * t);
    float sx = ((x - 0.5) * taper) / ZOOM + 0.5 + sway;
    float softY = JOIN_VY + 0.022 * smoothstep(0.0, 1.0, t) * (1.0 - 0.5 * t);
    sampleUv = vec2(sx, softY);
  }

  if (sampleUv.x < 0.005 || sampleUv.x > 0.995 || sampleUv.y > 0.995) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  vec3 col = texture2D(uTex, clamp(sampleUv, 0.004, 0.996)).rgb;

  // Zera 100% o fundo escuro e qualquer bloco de compressão avermelhado/marrom
  vec3 blackFloor = vec3(0.15, 0.11, 0.085);
  vec3 clean = max(col - blackFloor, vec3(0.0)) / (vec3(1.0) - blackFloor);
  float peak = max(clean.r, max(clean.g, clean.b));
  clean *= smoothstep(0.012, 0.075, peak);

  // Leve ganho de vivacidade no hambúrguer e no queijo
  clean = pow(clean, vec3(0.95)) * 1.05;

  // Fade suave apenas nas laterais e na base (ZERO fade no topo)
  float sideFade = smoothstep(0.02, 0.18, x) * smoothstep(0.98, 0.82, x);
  float bottomFade = smoothstep(0.995, 0.89, y);
  clean *= sideFade * bottomFade;

  gl_FragColor = vec4(clamp(clean, 0.0, 1.0), 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) {
    return null;
  }
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function EditorialFrame({ pointerX, pointerY }: EditorialFrameProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const video = videoRef.current as VideoWithVFC | null;
    const canvas = canvasRef.current;
    if (!video || !canvas) {
      return;
    }

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });

    if (!gl) {
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) {
      return;
    }

    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uTimeLoc = gl.getUniformLocation(prog, 'uTime');

    let vfcId = 0;
    let rafId = 0;
    let cancelled = false;

    const renderFrame = (): void => {
      if (cancelled || video.readyState < 2 || video.videoWidth === 0) {
        return;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      gl.uniform1f(uTimeLoc, video.currentTime);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const scheduleNext = (): void => {
      if (cancelled || video.paused || video.ended) {
        return;
      }
      if (video.requestVideoFrameCallback) {
        vfcId = video.requestVideoFrameCallback(() => {
          if (!cancelled) {
            renderFrame();
            scheduleNext();
          }
        });
      } else {
        rafId = window.requestAnimationFrame(() => {
          if (!cancelled) {
            renderFrame();
            scheduleNext();
          }
        });
      }
    };

    const onPlay = (): void => {
      video.playbackRate = PLAYBACK_RATE;
      scheduleNext();
    };

    video.playbackRate = PLAYBACK_RATE;
    video.addEventListener('loadeddata', renderFrame);
    video.addEventListener('seeked', renderFrame);
    video.addEventListener('play', onPlay);
    video.addEventListener('ended', renderFrame);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const seekEnd = (): void => {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          video.currentTime = Math.max(0, video.duration - 0.05);
        }
      };
      if (video.readyState >= 1) {
        seekEnd();
      } else {
        video.addEventListener('loadedmetadata', seekEnd, { once: true });
      }
    } else {
      void video.play().catch(() => {
        // Autoplay pode ser bloqueado; clicar no hambúrguer inicia normalmente.
      });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (video.cancelVideoFrameCallback && vfcId) {
        video.cancelVideoFrameCallback(vfcId);
      }
      video.removeEventListener('loadeddata', renderFrame);
      video.removeEventListener('seeked', renderFrame);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('ended', renderFrame);
      gl.deleteTexture(tex);
      gl.deleteBuffer(quad);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const handleReplay = (): void => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    video.currentTime = 0;
    video.playbackRate = PLAYBACK_RATE;
    void video.play().catch(() => {
      // Ignora erro de reprodução em ambientes restritos.
    });
  };

  const frameStyle: CSSProperties = {
    transform: `translate3d(${pointerX * -10}px, ${pointerY * -4}px, 0)`,
  };

  return (
    <div className="editorial-frame-wrap" style={frameStyle}>
      <div className="hero-3d-stage">
        <video
          ref={videoRef}
          className="hero-decode-source"
          src="/videos/hero-burger-3d.mp4"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <canvas
          ref={canvasRef}
          className="hero-3d-gl"
          width={1280}
          height={1280}
          role="img"
          aria-label="Animação 3D do smash burger completo com queijo cheddar escorrendo desde o topo da página"
          onClick={handleReplay}
        />
      </div>
    </div>
  );
}
