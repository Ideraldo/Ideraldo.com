"use client";

import { useEffect, useRef } from "react";

// Nuvem de pontos 3D fixa atrás do conteúdo. Cada seção com [data-forma] define uma forma;
// conforme a página rola, os pontos se desmontam e remontam na forma da próxima seção.
// O mouse gira o objeto e afasta os pontos próximos do cursor. Canvas 2D puro, sem bibliotecas.

type Forma = "esfera" | "codigo" | "folha" | "robo" | "barras" | "cartas" | "envelope" | "nota";
type P3 = [number, number, number];

const rnd = (a = 1) => (Math.random() * 2 - 1) * a;

function esfera(n: number): P3[] {
  const out: P3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    out.push([Math.cos(phi * i) * r, y, Math.sin(phi * i) * r]);
  }
  return out;
}

// Pontos amostrados de um texto desenhado num canvas, com um pouco de profundidade.
function glifo(texto: string, fonte: string): [number, number][] {
  const S = 360, c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d");
  if (!g) return [[0, 0]];
  g.font = fonte; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff";
  g.fillText(texto, S / 2, S / 2);
  const px = g.getImageData(0, 0, S, S).data, pts: [number, number][] = [];
  for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) if (px[(y * S + x) * 4 + 3] > 120) pts.push([(x / S) * 2 - 1, 1 - (y / S) * 2]);
  return pts.length ? pts : [[0, 0]];
}

// Aresta ou face de uma caixa: usado no robô.
function caixa(c: P3, h: P3, aresta = 0.6): P3 {
  const p: P3 = [rnd(h[0]), rnd(h[1]), rnd(h[2])];
  const eixo = Math.floor(Math.random() * 3);
  if (Math.random() < aresta) { for (let k = 0; k < 3; k++) if (k !== eixo) p[k] = Math.sign(p[k] || 1) * h[k]; }
  else p[eixo] = Math.sign(p[eixo] || 1) * h[eixo];
  return [c[0] + p[0], c[1] + p[1], c[2] + p[2]];
}

// </> em relevo: engenharia de software.
function codigo(n: number): P3[] {
  const g = glifo("</>", '700 150px "JetBrains Mono", ui-monospace, monospace');
  return Array.from({ length: n }, (_, i) => {
    const [x, y] = g[Math.floor(Math.random() * g.length)];
    return [x * 1.65 + rnd(0.006), y * 1.65 + rnd(0.006), i % 3 === 0 ? rnd(0.16) : (i % 2 ? 0.16 : -0.16)] as P3;
  });
}

// Robozinho: cabeça com rosto, antena, corpo, braços e pernas.
function robo(n: number): P3[] {
  const out: P3[] = [];
  for (let i = 0; i < n; i++) {
    const k = Math.random();
    if (k < 0.34) out.push(caixa([0, 0.36, 0], [0.5, 0.36, 0.36]));
    else if (k < 0.44) { // olhos
      const lado = i % 2 ? 1 : -1, a = Math.random() * 6.283, r = 0.085 * Math.sqrt(Math.random());
      out.push([lado * 0.21 + Math.cos(a) * r, 0.43 + Math.sin(a) * r, 0.37]);
    } else if (k < 0.5) { // sorriso
      const a = Math.PI * (1.2 + Math.random() * 0.6);
      out.push([Math.cos(a) * 0.17, 0.33 + Math.sin(a) * 0.12, 0.37]);
    } else if (k < 0.55) { // antena
      if (i % 3) out.push([rnd(0.008), 0.72 + Math.random() * 0.2, 0]);
      else { const a = Math.random() * 6.283, b = Math.acos(rnd()); out.push([0.07 * Math.sin(b) * Math.cos(a), 0.98 + 0.07 * Math.cos(b), 0.07 * Math.sin(b) * Math.sin(a)]); }
    } else if (k < 0.6) out.push(caixa([i % 2 ? 0.57 : -0.57, 0.36, 0], [0.06, 0.14, 0.14]));
    else if (k < 0.82) out.push(caixa([0, -0.36, 0], [0.33, 0.28, 0.25]));
    else if (k < 0.91) { // braços
      const lado = i % 2 ? 1 : -1, t = Math.random();
      out.push([lado * (0.36 + t * 0.26) + rnd(0.03), -0.2 - t * 0.3 + rnd(0.03), rnd(0.05)]);
    } else out.push(caixa([i % 2 ? 0.17 : -0.17, -0.82, 0.02], [0.09, 0.17, 0.11]));
  }
  return out;
}

// Envelope: mensagem.
function envelope(n: number): P3[] {
  const out: P3[] = [];
  const W = 0.98, H = 0.64;
  for (let i = 0; i < n; i++) {
    const k = Math.random(), z = i % 2 ? 0.05 : -0.05, t = Math.random();
    if (k < 0.4) { const lado = i % 4, u = rnd(); out.push(lado < 2 ? [u * W, lado ? H : -H, z] : [lado === 2 ? W : -W, u * H, z]); }
    else if (k < 0.66) { const lado = i % 2 ? 1 : -1; out.push([lado * W * (1 - t), H - t * (H + 0.08), 0.06]); }
    else if (k < 0.82) { const lado = i % 2 ? 1 : -1; out.push([lado * W * (1 - t * 0.62), -H + t * (H * 0.74), 0.06]); }
    else out.push([rnd(W), rnd(H), -0.05]);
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

// Gráfico de barras com uma moeda de cifrão por cima.
function barras(n: number): P3[] {
  const out: P3[] = [];
  const hs = [0.4, 0.68, 0.54, 0.95, 1.3];
  const total = hs.reduce((a, b) => a + b, 0);
  const cifrao = glifo("$", '700 250px "Schibsted Grotesk", system-ui, sans-serif');
  const mx = -0.5, my = 0.66, R = 0.36;
  for (let i = 0; i < n; i++) {
    const k = Math.random();
    if (k < 0.16) { // aro da moeda
      const a = Math.random() * 6.283, r = Math.random() < 0.3 ? R * 0.84 : R;
      out.push([mx + Math.cos(a) * r, my + Math.sin(a) * r, i % 3 === 0 ? rnd(0.05) : (i % 2 ? 0.05 : -0.05)]);
      continue;
    }
    if (k < 0.3) { // cifrão
      const [gx, gy] = cifrao[Math.floor(Math.random() * cifrao.length)];
      out.push([mx + gx * 0.5, my + gy * 0.5, i % 2 ? 0.055 : -0.055]);
      continue;
    }
    if (k < 0.37) { out.push([rnd(1.0), -0.92, rnd(0.3)]); continue; }
    let pick = Math.random() * total, b = 0;
    while (pick > hs[b]) pick -= hs[b++];
    const cx = -0.8 + b * 0.4, h = hs[b], w = 0.13;
    const face = Math.floor(Math.random() * 5);
    const y = -0.9 + Math.random() * h;
    if (face === 4) out.push([cx + rnd(w), -0.9 + h, rnd(w)]);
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

// Duas colcheias ligadas por uma barra: música/banda.
function nota(n: number): P3[] {
  const out: P3[] = [];
  const heads: P3[] = [[-0.55, -0.45, 0], [0.33, -0.18, 0]]; // centros das cabeças
  const sx = [heads[0][0] + 0.24, heads[1][0] + 0.24]; // haste no lado direito de cada cabeça
  const topA = 0.56, topB = 0.82; // topo das hastes (onde a barra conecta)
  const rx = 0.27, ry = 0.19, tilt = -0.5; // cabeça = elipse levemente inclinada
  for (let i = 0; i < n; i++) {
    const k = Math.random();
    const z = i % 3 === 0 ? rnd(0.08) : (i % 2 ? 0.07 : -0.07);
    if (k < 0.5) { // cabeças preenchidas
      const h = heads[i % 2];
      const a = Math.random() * 6.283, r = Math.sqrt(Math.random());
      const px = Math.cos(a) * rx * r, py = Math.sin(a) * ry * r;
      out.push([h[0] + px * Math.cos(tilt) - py * Math.sin(tilt), h[1] + px * Math.sin(tilt) + py * Math.cos(tilt), z]);
    } else if (k < 0.8) { // hastes verticais
      const s = i % 2, top = s ? topB : topA;
      out.push([sx[s] + rnd(0.012), heads[s][1] + Math.random() * (top - heads[s][1]), z]);
    } else { // barra dupla ligando os topos das hastes
      const t = Math.random();
      out.push([sx[0] + (sx[1] - sx[0]) * t, topA + (topB - topA) * t + (i % 2 ? 0 : -0.15) + rnd(0.02), z]);
    }
  }
  return out;
}

const GERADORES: Record<Forma, (n: number) => P3[]> = { esfera, codigo, folha, robo, barras, cartas, envelope, nota };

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
    // As formas feitas de texto são refeitas quando as fontes do site terminam de carregar.
    Promise.all([document.fonts.load('700 150px "JetBrains Mono"'), document.fonts.load('700 250px "Schibsted Grotesk"')])
      .then(() => { formas.codigo = codigo(N); formas.barras = barras(N); })
      .catch(() => {});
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
        const pad = Math.min(h * 0.40, r.height / 2);
        return [r.top + pad, r.bottom - pad];
      });
      let a = 0, k = 0;
      for (let i = 0; i < faixa.length; i++) if (meio >= faixa[i][0]) a = i;
      if (meio > faixa[a]?.[1] && faixa[a + 1]) {
        k = smooth((meio - faixa[a][1]) / Math.max(1, faixa[a + 1][0] - faixa[a][1]));
      }
      const A = formas[(secoes[a]?.dataset.forma as Forma) || "esfera"];
      const B = formas[(secoes[Math.min(a + 1, secoes.length - 1)]?.dataset.forma as Forma) || "esfera"];
      // Dispersão suave: sin² fica baixa nas pontas e só atinge o pico no meio
      // da transição, então uma rolagem pequena quase não desmonta a forma.
      const e = Math.sin(Math.PI * k);
      const explode = e * e;

      yaw += (alvoYaw - yaw) * 0.06; pitch += (alvoPitch - pitch) * 0.06;
      const ry = yaw + (reduce ? 0.5 : t * 0.00022), rx = pitch + 0.12;
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);

      const largo = w >= 960;
      const ox = largo ? w * 0.73 : w * 0.5, oy = h * 0.5;
      const escala = Math.min(largo ? w * 0.4 : w * 0.8, h * 0.72) * 0.46;
      const base = largo ? 1 : 0.26;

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
