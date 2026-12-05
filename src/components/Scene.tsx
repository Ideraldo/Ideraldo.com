"use client";

import { useEffect, useRef } from "react";

// Nuvem de pontos 3D fixa atrás do conteúdo. Cada seção com [data-forma] define uma forma;
// conforme a página rola, os pontos se desmontam e remontam na forma da próxima seção.
// O mouse gira o objeto e afasta os pontos próximos do cursor. Canvas 2D puro, sem bibliotecas.

type Forma = "esfera" | "camadas" | "folha" | "onda" | "barras" | "cartas";
type P3 = [number, number, number];

const rnd = (a = 1) => (Math.random() * 2 - 1) * a;

function esfera(n: number): P3[] {
  const out: P3[] = [];
  const nucleo = Math.floor(n * 0.18);
  const casca = n - nucleo;
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < casca; i++) {
    const y = 1 - (i / (casca - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    out.push([Math.cos(phi * i) * r, y, Math.sin(phi * i) * r]);
  }
  for (let i = 0; i < nucleo; i++) {
    const u = Math.random() * Math.PI * 2, v = Math.acos(rnd()), r = 0.42 * Math.cbrt(Math.random());
    out.push([r * Math.sin(v) * Math.cos(u), r * Math.cos(v), r * Math.sin(v) * Math.sin(u)]);
  }
  return out;
}

// Quatro planos empilhados: sistemas em camadas.
function camadas(n: number): P3[] {
  const out: P3[] = [];
  const ys = [-0.78, -0.26, 0.26, 0.78];
  for (let i = 0; i < n; i++) {
    if (i % 12 === 0) {
      const cx = [-0.5, 0, 0.5][i % 3], cz = [-0.4, 0.4][i % 2];
      out.push([cx, rnd(0.78), cz]);
      continue;
    }
    const y = ys[i % 4];
    const borda = i % 5 === 0;
    let x = rnd(0.72), z = rnd(0.6);
    if (borda && i % 2) x = Math.sign(x) * 0.72;
    else if (borda) z = Math.sign(z) * 0.6;
    out.push([x, y, z]);
  }
  return out;
}

// Duas folhas de prova com linhas de texto.
function folha(n: number): P3[] {
  const out: P3[] = [];
  const W = 0.68, H = 0.92;
  for (let i = 0; i < n; i++) {
    const tras = i % 4 === 0;
    const z = tras ? -0.22 : 0.06, ox = tras ? 0.16 : -0.06, oy = tras ? 0.1 : -0.04;
    const k = i % 10;
    if (k < 3) {
      const t = rnd();
      const lado = i % 4;
      const p: P3 = lado < 2 ? [t * W, lado ? H : -H, z] : [lado === 2 ? W : -W, t * H, z];
      out.push([p[0] + ox, p[1] + oy, z]);
    } else {
      const linha = Math.floor(Math.random() * 11);
      const y = H - 0.2 - linha * 0.15;
      const comp = linha % 4 === 0 ? 0.55 : 0.9 - ((linha * 37) % 5) * 0.09;
      const x = -W + 0.14 + Math.random() * (2 * W - 0.28) * comp;
      out.push([x + ox, y + oy + rnd(0.008), z]);
    }
  }
  return out;
}

// Disco de ondas concêntricas: voz.
function onda(n: number): P3[] {
  const out: P3[] = [];
  const c = Math.cos(-1.02), s = Math.sin(-1.02);
  for (let i = 0; i < n; i++) {
    const anel = Math.floor(Math.random() * 16);
    const r = 0.08 + anel * 0.068 + rnd(0.004);
    const a = Math.random() * Math.PI * 2;
    const y0 = 0.26 * Math.sin(r * 11) * (1.15 - r);
    const x = Math.cos(a) * r, z0 = Math.sin(a) * r;
    out.push([x, y0 * c - z0 * s, y0 * s + z0 * c]);
  }
  return out;
}

// Gráfico de barras em 3D.
function barras(n: number): P3[] {
  const out: P3[] = [];
  const hs = [0.45, 0.8, 0.62, 1.15, 1.62];
  const total = hs.reduce((a, b) => a + b, 0);
  for (let i = 0; i < n; i++) {
    if (i % 9 === 0) { out.push([rnd(1.0), -0.82, rnd(0.3)]); continue; }
    let pick = Math.random() * total, b = 0;
    while (pick > hs[b]) pick -= hs[b++];
    const cx = -0.8 + b * 0.4, h = hs[b], w = 0.13;
    const face = Math.floor(Math.random() * 5);
    const y = -0.8 + Math.random() * h;
    if (face === 4) out.push([cx + rnd(w), -0.8 + h, rnd(w)]);
    else if (face < 2) out.push([cx + (face ? w : -w), y, rnd(w)]);
    else out.push([cx + rnd(w), y, face === 2 ? w : -w]);
  }
  return out;
}

// Leque de três cartas.
function cartas(n: number): P3[] {
  const out: P3[] = [];
  const W = 0.42, H = 0.64;
  for (let i = 0; i < n; i++) {
    const c = i % 3;
    const ang = (c - 1) * 0.42, z = (c === 1 ? 0.12 : -0.08) + (c - 1) * 0.02;
    let x: number, y: number;
    const k = i % 10;
    if (k < 5) {
      const t = rnd(); const lado = Math.floor(Math.random() * 4);
      [x, y] = lado < 2 ? [t * W, lado ? H : -H] : [lado === 2 ? W : -W, t * H];
    } else if (k < 8 && c === 1) {
      const t = Math.random() * 4, f = t % 1, q = Math.floor(t), d = 0.26;
      const vx = [0, d, 0, -d, 0], vy = [d * 1.3, 0, -d * 1.3, 0, d * 1.3];
      x = vx[q] + (vx[q + 1] - vx[q]) * f; y = vy[q] + (vy[q + 1] - vy[q]) * f;
    } else { x = rnd(W); y = rnd(H); }
    const py = y + H;
    const rx = x * Math.cos(ang) + py * Math.sin(ang);
    const ry = -x * Math.sin(ang) + py * Math.cos(ang) - H - 0.12;
    out.push([rx, ry, z]);
  }
  return out;
}

const GERADORES: Record<Forma, (n: number) => P3[]> = { esfera, camadas, folha, onda, barras, cartas };

export default function Scene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const toque = window.matchMedia("(pointer: coarse)").matches;
    const N = window.innerWidth < 720 ? 2600 : 6200;

    const formas = {} as Record<Forma, P3[]>;
    (Object.keys(GERADORES) as Forma[]).forEach((f) => (formas[f] = GERADORES[f](N)));
    const disp: P3[] = Array.from({ length: N }, () => [rnd(1.7), rnd(1.7), rnd(1.7)]);
    const tom = new Uint8Array(N).map(() => { const r = Math.random(); return r < 0.03 ? 2 : r < 0.2 ? 1 : 0; });
    const tam = new Float32Array(N).map(() => 0.7 + Math.random() * 0.9);

    let w = 0, h = 0, raf = 0;
    let cores = ["#fff", "#88f", "#fc0"];
    const lerCores = () => {
      const s = getComputedStyle(document.documentElement);
      cores = [s.getPropertyValue("--ink").trim(), s.getPropertyValue("--accent").trim(), s.getPropertyValue("--packet").trim()];
    };
    lerCores();
    const mo = new MutationObserver(lerCores);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let mx = -9999, my = -9999, alvoYaw = 0, alvoPitch = 0, yaw = 0, pitch = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      alvoYaw = (e.clientX / w - 0.5) * 1.5;
      alvoPitch = (e.clientY / h - 0.5) * 0.8;
    };
    const onLeave = () => { mx = my = -9999; };
    if (!toque) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    const secoes = Array.from(document.querySelectorAll<HTMLElement>("[data-forma]"));
    const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      // Em qual par de seções a rolagem está, e quanto já avançou entre elas.
      const meio = h / 2;
      // Cada seção "segura" sua forma enquanto o meio da tela está dentro dela; entre duas, morfa.
      const faixa = secoes.map((el) => {
        const r = el.getBoundingClientRect();
        const pad = Math.min(h * 0.45, r.height / 2);
        return [r.top + pad, r.bottom - pad];
      });
      let a = 0, k = 0;
      for (let i = 0; i < faixa.length; i++) if (meio >= faixa[i][0]) a = i;
      if (meio > faixa[a]?.[1] && faixa[a + 1]) {
        k = smooth((meio - faixa[a][1]) / Math.max(1, faixa[a + 1][0] - faixa[a][1]));
      }
      const A = formas[(secoes[a]?.dataset.forma as Forma) || "esfera"];
      const B = formas[(secoes[Math.min(a + 1, secoes.length - 1)]?.dataset.forma as Forma) || "esfera"];
      const explode = Math.sin(Math.PI * k);

      yaw += (alvoYaw - yaw) * 0.06; pitch += (alvoPitch - pitch) * 0.06;
      const ry = yaw + (reduce ? 0.5 : t * 0.00022), rx = pitch + 0.12;
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);

      const largo = w >= 960;
      const ox = largo ? w * 0.73 : w * 0.5, oy = h * 0.5;
      const escala = Math.min(largo ? w * 0.4 : w * 0.8, h * 0.72) * 0.46;
      const base = largo ? 1 : 0.34;

      ctx.clearRect(0, 0, w, h);
      for (let c = 0; c < 3; c++) {
        ctx.fillStyle = cores[c];
        for (let i = 0; i < N; i++) {
          if (tom[i] !== c) continue;
          const pa = A[i], pb = B[i], d = disp[i];
          const x0 = pa[0] + (pb[0] - pa[0]) * k + d[0] * explode;
          const y0 = pa[1] + (pb[1] - pa[1]) * k + d[1] * explode;
          const z0 = pa[2] + (pb[2] - pa[2]) * k + d[2] * explode;
          const x1 = x0 * cy + z0 * sy, z1 = -x0 * sy + z0 * cy;
          const y2 = y0 * cx - z1 * sx, z2 = y0 * sx + z1 * cx;
          const p = 3.4 / (3.4 - z2);
          let px = ox + x1 * escala * p, py = oy - y2 * escala * p;
          const dx = px - mx, dy = py - my, dist2 = dx * dx + dy * dy;
          if (dist2 < 14400) {
            const dist = Math.sqrt(dist2) || 1, f = (1 - dist / 120) ** 2 * 42;
            px += (dx / dist) * f; py += (dy / dist) * f;
          }
          const s = tam[i] * p * (c === 2 ? 1.5 : 1);
          ctx.globalAlpha = Math.min(1, Math.max(0.08, (0.2 + (z2 + 1.2) * 0.38) * base * (c ? 1.25 : 1)));
          ctx.fillRect(px - s / 2, py - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="scene" aria-hidden="true" />;
}
