"use client";

import { useEffect, useRef } from "react";

// Nuvem de pontos 3D fixa atrás do conteúdo. Cada seção com [data-forma] define uma forma;
// conforme a página rola, os pontos se desmontam e remontam na forma da próxima seção.
// O mouse gira o objeto e afasta os pontos próximos do cursor. Canvas 2D puro, sem bibliotecas.

type Forma = "esfera" | "codigo" | "folha" | "robo" | "barras" | "cartas" | "envelope" | "nota" | "retrato";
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

// Retrato do Ideraldo em pontos (hero). Os dados vêm de public/retrato.bin, gerados a partir de
// uma foto recortada do fundo: 4 bytes por ponto, uint32 little-endian com
// x (11 bits) | y (11 bits) << 11 | z (6 bits) << 22 | brilho (4 bits) << 28.
// Os pontos vêm por ordem de importância, então os primeiros n já formam o retrato inteiro.
const RXY = 1.12, RZ0 = -0.15, RZ1 = 0.55;
function decodificarRetrato(buf: ArrayBuffer): Float32Array {
  const dv = new DataView(buf), total = Math.floor(buf.byteLength / 4), out = new Float32Array(total * 4);
  for (let i = 0; i < total; i++) {
    const u = dv.getUint32(i * 4, true);
    out[i * 4] = ((u & 2047) / 2047) * 2 * RXY - RXY;
    out[i * 4 + 1] = (((u >>> 11) & 2047) / 2047) * 2 * RXY - RXY;
    out[i * 4 + 2] = (((u >>> 22) & 63) / 63) * (RZ1 - RZ0) + RZ0;
    out[i * 4 + 3] = (u >>> 28) / 15;
  }
  return out;
}
// Retrato 3D (public/retrato-3d.bin): frente, laterais e nuca, com normais. 8 bytes por ponto,
// dois uint32 little-endian: A = x (11) | y (11) << 11 | zAlto (6) << 22 | brilho (4) << 28 e
// B = nx (8) | ny (8) << 8 | nz (8) << 16 | zBaixo (8) << 24. z tem 14 bits e faixa maior,
// para caber a nuca. Devolve 7 floats por ponto: x, y, z, brilho, nx, ny, nz.
const R3Z0 = -0.65, R3Z1 = 0.55;
function decodificarRetrato3d(buf: ArrayBuffer): Float32Array {
  const dv = new DataView(buf), total = Math.floor(buf.byteLength / 8), out = new Float32Array(total * 7);
  for (let i = 0; i < total; i++) {
    const a = dv.getUint32(i * 8, true), b = dv.getUint32(i * 8 + 4, true), o = i * 7;
    out[o] = ((a & 2047) / 2047) * 2 * RXY - RXY;
    out[o + 1] = (((a >>> 11) & 2047) / 2047) * 2 * RXY - RXY;
    out[o + 2] = (((((a >>> 22) & 63) << 8) | (b >>> 24)) / 16383) * (R3Z1 - R3Z0) + R3Z0;
    out[o + 3] = (a >>> 28) / 15;
    out[o + 4] = ((b & 255) / 255) * 2 - 1;
    out[o + 5] = (((b >>> 8) & 255) / 255) * 2 - 1;
    out[o + 6] = (((b >>> 16) & 255) / 255) * 2 - 1;
  }
  return out;
}

// Sem dados (ainda carregando ou falhou), o retrato nasce como esfera.
function retrato(n: number, base: Float32Array | null = null): P3[] {
  if (!base || base.length < 4) return esfera(n);
  const total = base.length / 4;
  return Array.from({ length: n }, (_, i) => {
    const j = (i % total) * 4, d = i < total ? 0 : 0.008;
    return [base[j] + rnd(d), base[j + 1] + rnd(d), base[j + 2] + rnd(d)] as P3;
  });
}

const GERADORES: Record<Forma, (n: number) => P3[]> = { esfera, codigo, folha, robo, barras, cartas, envelope, nota, retrato };

export default function Scene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const toque = window.matchMedia("(pointer: coarse)").matches;
    // O retrato 3D gasta cerca de um quarto dos pontos na nuca e nas laterais,
    // então com ele há mais pontos para a frente continuar tão densa.
    const pedido = new URLSearchParams(window.location.search).get("retrato");
    const tresDPedido = !pedido || pedido === "3d";
    const N = window.innerWidth < 720 ? (tresDPedido ? 4400 : 3600) : (tresDPedido ? 8000 : 6200);

    const formas = {} as Record<Forma, P3[]>;
    (Object.keys(GERADORES) as Forma[]).forEach((f) => (formas[f] = GERADORES[f](N)));
    // As formas feitas de texto são refeitas quando as fontes do site terminam de carregar.
    Promise.all([document.fonts.load('700 150px "JetBrains Mono"'), document.fonts.load('700 250px "Schibsted Grotesk"')])
      .then(() => { formas.codigo = codigo(N); formas.barras = barras(N); })
      .catch(() => {});
    // Brilho por ponto do retrato (0 a 1), no mesmo índice dos pontos.
    let brilhoRet = new Float32Array(N).fill(0.5);
    // Normais do retrato 3D (nx, ny, nz por ponto). Com elas, os pontos virados para trás
    // somem quando a cabeça gira, senão a nuca apareceria através do rosto.
    let normRet: Float32Array | null = null;
    let vivo = true;
    // Padrão: retrato sorrindo só de frente (o preferido). ?retrato=3d mostra a versão com laterais e nuca
    // e ?retrato=2 a foto séria, para comparar.
    // Padrão: retrato no estilo Dot Portrait (rosto liso, sem feições; óculos e cachos acesos), com volume 3D
    // (laterais e nuca), no mesmo formato de retrato-3d.bin.
    // ?retrato=sorrindo|3d|2 mostram as versões antigas, para comparar.
    const qual = new URLSearchParams(window.location.search).get("retrato");
    const arquivo = qual && ["2", "3d", "sorrindo"].includes(qual) ? `/retrato-${qual}.bin` : "/retrato.bin";
    fetch(arquivo)
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((buf) => {
        if (!vivo || !buf) return;
        const tresD = arquivo === "/retrato.bin" || arquivo === "/retrato-3d.bin";
        const base = tresD ? decodificarRetrato3d(buf) : decodificarRetrato(buf);
        const passo = tresD ? 7 : 4, total = base.length / passo;
        formas.retrato = Array.from({ length: N }, (_, i) => {
          const o = (i % total) * passo;
          return [base[o], base[o + 1], base[o + 2]] as P3;
        });
        brilhoRet = new Float32Array(N).map((_, i) => base[(i % total) * passo + 3]);
        if (tresD) {
          const nr = new Float32Array(N * 3);
          for (let i = 0; i < N; i++) {
            const o = (i % total) * passo;
            nr[i * 3] = base[o + 4]; nr[i * 3 + 1] = base[o + 5]; nr[i * 3 + 2] = base[o + 6];
          }
          normRet = nr;
        }
      })
      .catch(() => {});
    // Com menos pontos (celular), cada ponto do retrato fica maior para o rosto não ficar ralo.
    const ganho = Math.min(1.05, Math.sqrt(9000 / N));
    const disp: P3[] = Array.from({ length: N }, () => [rnd(1.25), rnd(1.25), rnd(1.25)]);
    // Uma cor só. O "tom" de cada ponto vira só brilho: normal, apagado ou destaque.
    const tom = new Uint8Array(N).map(() => { const r = Math.random(); return r < 0.04 ? 2 : r < 0.3 ? 1 : 0; });
    const BRILHO = [1, 0.6, 1.5];
    const tam = new Float32Array(N).map(() => 0.7 + Math.random() * 0.9);
    const fase = new Float32Array(N).map(() => Math.random() * 6.283);

    let w = 0, h = 0, raf = 0;
    let cor = "#fff";
    const lerCores = () => { cor = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || cor; };
    lerCores();
    const mo = new MutationObserver(lerCores);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    // Posições das seções (e das faixas do celular) só são lidas quando algo muda,
    // não a cada quadro.
    const secoes = Array.from(document.querySelectorAll<HTMLElement>("[data-forma]"));
    let caixas: DOMRect[] = [], faixas: (DOMRect | null)[] = [], sujo = true;
    const marcar = () => { sujo = true; };
    const medir = () => {
      caixas = secoes.map((el) => el.getBoundingClientRect());
      faixas = secoes.map((el) => {
        const r = el.querySelector(".band")?.getBoundingClientRect();
        return r && r.height > 0 ? r : null;
      });
      sujo = false;
    };
    window.addEventListener("scroll", marcar, { passive: true });
    const ro = new ResizeObserver(marcar);
    ro.observe(document.body);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sujo = true;
    };
    resize();
    window.addEventListener("resize", resize);

    let mx = -9999, my = -9999, alvoYaw = 0, alvoPitch = 0, yaw = 0, pitch = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      // Giro curto: as formas planas (código, folha, envelope) nunca ficam de perfil.
      alvoYaw = (e.clientX / w - 0.5) * 0.9;
      alvoPitch = (e.clientY / h - 0.5) * 0.5;
    };
    const onLeave = () => { mx = my = -9999; };
    if (!toque) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }
    // No celular, inclinar o aparelho gira o objeto, como o mouse faz no computador.
    // O "neutro" é como a pessoa segura o celular, e ele acompanha devagar a postura dela,
    // então deitar no sofá não deixa a cabeça presa virada.
    let neutroG: number | null = null, neutroB = 0;
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null || reduce) return;
      // Em paisagem, o eixo esquerda/direita do aparelho passa a ser o beta.
      const ang = screen.orientation?.angle ?? 0;
      const s = ang === 270 ? -1 : 1;
      let g = ang === 90 || ang === 270 ? e.beta * s : e.gamma;
      let b = ang === 90 || ang === 270 ? -e.gamma * s : e.beta;
      if (neutroG === null) { neutroG = g; neutroB = b; }
      neutroG += (g - neutroG) * 0.004; neutroB += (b - neutroB) * 0.004;
      g -= neutroG; b -= neutroB;
      const lim = (v: number, m: number) => Math.max(-m, Math.min(m, v));
      // 30 graus de inclinação levam ao giro máximo.
      alvoYaw = lim(g / 30, 1) * 0.7;
      alvoPitch = lim(b / 30, 1) * 0.35;
    };
    if (toque) window.addEventListener("deviceorientation", onOrient);

    const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };

    // Onde e de que tamanho a forma de uma seção é desenhada.
    // Desktop: à direita, ou no centro em seções com data-pos="centro" (o hero).
    // Celular: dentro da faixa vazia (.band) no topo da seção, que rola junto com a página.
    const lugar = (i: number, largo: boolean) => {
      if (largo) {
        return secoes[i]?.dataset.pos === "centro"
          ? { ox: w * 0.5, oy: h * 0.57, esc: Math.min(w * 0.34, h * 0.45) * 0.8 }
          : { ox: w * 0.73, oy: h * 0.5, esc: Math.min(w * 0.4, h * 0.72) * 0.46 };
      }
      const f = faixas[i];
      return f
        ? { ox: w * 0.5, oy: f.top + f.height / 2, esc: Math.min(w * 0.42, f.height * 0.46) * (secoes[i]?.dataset.forma === "retrato" ? 0.85 : 1) }
        : { ox: w * 0.5, oy: h * 0.5, esc: Math.min(w * 0.8, h * 0.72) * 0.46 };
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (sujo) medir();
      const largo = w >= 960;
      // Cada seção segura sua forma enquanto o meio da tela está na parte central dela;
      // só nas bordas (cerca de meia tela entre uma seção e a próxima) a forma morfa.
      const meio = h / 2;
      const faixa = caixas.map((r) => {
        const pad = Math.min(h * 0.26, r.height / 2);
        return [r.top + pad, r.bottom - pad];
      });
      let a = 0, k = 0;
      for (let i = 0; i < faixa.length; i++) if (meio >= faixa[i][0]) a = i;
      const b = Math.min(a + 1, secoes.length - 1);
      if (meio > faixa[a]?.[1] && faixa[a + 1]) {
        k = smooth((meio - faixa[a][1]) / Math.max(1, faixa[a + 1][0] - faixa[a][1]));
      }
      const A = formas[(secoes[a]?.dataset.forma as Forma) || "esfera"];
      const B = formas[(secoes[b]?.dataset.forma as Forma) || "esfera"];
      // Dispersão suave: sin² fica baixa nas pontas e só atinge o pico no meio da transição.
      const e = Math.sin(Math.PI * k);
      const explode = e * e;
      // Quanto do que está na tela é retrato (0 a 1): o brilho dele só vale quando montado.
      const wr = ((secoes[a]?.dataset.forma === "retrato" ? 1 - k : 0) + (secoes[b]?.dataset.forma === "retrato" ? k : 0)) * (1 - explode);

      const la = lugar(a, largo), lb = lugar(b, largo);
      const ox = la.ox + (lb.ox - la.ox) * k, oy = la.oy + (lb.oy - la.oy) * k;
      const escala = la.esc + (lb.esc - la.esc) * k;
      // No celular a forma tem a faixa só dela, então pode aparecer inteira.
      const base = largo || faixas[a] ? 1 : 0.26;

      // O retrato quase não balança sozinho (rosto que se mexe sem motivo incomoda), mas segue o mouse quase inteiro
      // para mostrar as laterais e a nuca.
      const calma = 1 - 0.1 * wr;
      yaw += (alvoYaw * calma - yaw) * 0.06; pitch += (alvoPitch * calma - pitch) * 0.06;
      // Oscila em vez de girar sem parar: a forma sempre fica de frente o bastante para ler.
      const ry = yaw + (reduce ? 0.2 : Math.sin(t * 0.00035) * (0.35 - 0.25 * wr)), rx = pitch + 0.1;
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      const tt = reduce ? 0 : t * 0.0011;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = cor;
      for (let i = 0; i < N; i++) {
        const pa = A[i], pb = B[i], d = disp[i];
        let x0 = pa[0] + (pb[0] - pa[0]) * k + d[0] * explode;
        let y0 = pa[1] + (pb[1] - pa[1]) * k + d[1] * explode;
        const z0 = pa[2] + (pb[2] - pa[2]) * k + d[2] * explode;
        // Dissolução viva: as bordas da forma respiram devagar, o miolo fica firme.
        const r2 = x0 * x0 + y0 * y0;
        if (r2 > 0.36) {
          const amp = Math.min(0.05, (r2 - 0.36) * 0.06);
          x0 += Math.sin(tt + fase[i]) * amp;
          y0 += Math.cos(tt * 0.8 + fase[i]) * amp;
        }
        const x1 = x0 * cy + z0 * sy, z1 = -x0 * sy + z0 * cy;
        const y2 = y0 * cx - z1 * sx, z2 = y0 * sx + z1 * cx;
        const p = 3.4 / (3.4 - z2);
        let px = ox + x1 * escala * p, py = oy - y2 * escala * p;
        if (py < -20 || py > h + 20) continue;
        const dx = px - mx, dy = py - my, dist2 = dx * dx + dy * dy;
        if (dist2 < 14400) {
          const dist = Math.sqrt(dist2) || 1, f = (1 - dist / 120) ** 2 * 42;
          px += (dx / dist) * f; py += (dy / dist) * f;
        }
        const c = wr > 0.5 ? 0 : tom[i];
        const br = brilhoRet[i];
        const fAlfa = 1 + wr * (1.2 * br - 0.6);
        const fTam = 1 + wr * ((0.6 + 0.9 * br) * ganho - 1);
        const s = tam[i] * p * (c === 2 ? 1.35 : 1) * fTam;
        let alfa = Math.min(1, Math.max(0.04, (0.2 + (z2 + 1.2) * 0.38) * base * BRILHO[c] * fAlfa));
        if (normRet && wr > 0) {
          // Backface culling: a normal girada com a mesma rotação do ponto diz se ele olha para a câmera.
          const nx = normRet[i * 3], ny = normRet[i * 3 + 1], nz = normRet[i * 3 + 2];
          const nz2 = ny * sx + (-nx * sy + nz * cy) * cx;
          const tc = Math.min(1, Math.max(0, (nz2 + 0.15) / 0.4));
          alfa *= 1 - wr * (1 - tc * tc * (3 - 2 * tc));
          if (alfa < 0.01) continue;
        }
        ctx.globalAlpha = alfa;
        ctx.fillRect(px - s / 2, py - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      mo.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", marcar);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onOrient);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="scene" aria-hidden="true" />;
}
