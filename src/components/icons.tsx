// Ícones desenhados em SVG, todos com o mesmo traço, no lugar de símbolos Unicode.
type P = { size?: number };
const svg = (size: number) => ({
  width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor",
  strokeWidth: 1.5, strokeLinecap: "square" as const, "aria-hidden": true, focusable: false,
});

export const Seta = ({ size = 14 }: P) => (
  <svg {...svg(size)}><path d="M5 11 11 5M6 4.5h5.5V10" /></svg>
);

export const Tocar = ({ size = 14 }: P) => (
  <svg {...svg(size)}><path d="M5 3.5v9l7-4.5z" fill="currentColor" strokeLinejoin="round" /></svg>
);

export const Pausar = ({ size = 14 }: P) => (
  <svg {...svg(size)}><path d="M5.5 3.5v9M10.5 3.5v9" strokeWidth={2} /></svg>
);

export const Sol = ({ size = 16 }: P) => (
  <svg {...svg(size)}>
    <circle cx="8" cy="8" r="2.75" />
    <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" />
  </svg>
);

export const Lua = ({ size = 16 }: P) => (
  <svg {...svg(size)}><path d="M13 9.6A5.5 5.5 0 1 1 6.4 3a4.5 4.5 0 0 0 6.6 6.6z" strokeLinejoin="round" /></svg>
);
