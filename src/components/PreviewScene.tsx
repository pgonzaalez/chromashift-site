const towers = [
  { x: 36, w: 42, h: 118, fill: "#171326", glow: "#7ad7ff" },
  { x: 84, w: 30, h: 78, fill: "#221838", glow: "#ffe08a" },
  { x: 120, w: 58, h: 168, fill: "#120e20", glow: "#ff7ad9" },
  { x: 184, w: 36, h: 96, fill: "#1b1430", glow: "#9bffb0" },
  { x: 226, w: 48, h: 140, fill: "#100c1c", glow: "#7ad7ff" },
  { x: 280, w: 26, h: 70, fill: "#241838", glow: "#ffd60a" },
];

function Windows({ x, y, w, h, color }: { x: number; y: number; w: number; h: number; color: string }) {
  const columns = Math.max(2, Math.floor((w - 8) / 12));
  const rows = Math.max(2, Math.floor((h - 12) / 16));
  const cells = [];
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      if ((row * 3 + column * 5) % 4 === 0) continue;
      cells.push(
        <rect
          key={`${row}-${column}`}
          x={x + 5 + column * 12}
          y={y + 8 + row * 16}
          width="5"
          height="8"
          rx="1"
          fill={color}
          opacity={0.35 + ((row + column) % 3) * 0.2}
        />,
      );
    }
  }
  return <g>{cells}</g>;
}

export function PreviewScene({
  appName,
  profileName,
  label,
}: {
  appName: string;
  profileName: string;
  label: string;
}) {
  return (
    <div className="w-full max-w-full min-w-0 overflow-hidden rounded-[22px] border border-black/10 bg-black shadow-[0_16px_40px_rgba(0,0,0,0.18)] dark:border-white/10">
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#141418] px-3 py-2 text-[11px] text-white/70">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="ml-1 min-w-0 truncate font-medium tracking-wide text-white/85">{appName}</span>
        <span className="ml-auto max-w-[46%] truncate font-medium text-white/80">{profileName}</span>
      </div>
      <div className="chroma-screen relative aspect-[16/10] w-full min-w-0">
        <svg viewBox="0 0 800 500" className="absolute inset-0 h-full w-full" role="img" aria-label={label}>
          <defs>
            <linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1a237e" />
              <stop offset="32%" stopColor="#6a1b9a" />
              <stop offset="58%" stopColor="#e91e63" />
              <stop offset="78%" stopColor="#ff9800" />
              <stop offset="100%" stopColor="#ff6d00" />
            </linearGradient>
            <linearGradient id="scene-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14c8d4" />
              <stop offset="45%" stopColor="#0a6e8a" />
              <stop offset="100%" stopColor="#06263a" />
            </linearGradient>
            <radialGradient id="scene-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff6c8" />
              <stop offset="38%" stopColor="#ffd54a" />
              <stop offset="100%" stopColor="#ff7a00" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="500" fill="url(#scene-sky)" />
          <circle cx="590" cy="132" r="108" fill="url(#scene-sun)" />
          <circle cx="590" cy="132" r="34" fill="#fff4c4" />
          <path
            d="M0 292 C90 274 130 188 210 206 C300 226 320 150 410 168 C500 186 530 126 620 156 C700 182 740 230 800 206 L800 348 L0 348 Z"
            fill="#4a2d78"
          />
          <path
            d="M0 328 C70 300 120 246 190 268 C270 292 310 214 400 236 C490 258 530 210 620 246 C700 278 750 250 800 268 L800 372 L0 372 Z"
            fill="#1a102c"
          />
          <rect x="0" y="348" width="800" height="152" fill="url(#scene-water)" />
          <ellipse cx="590" cy="386" rx="54" ry="12" fill="#ffe082" opacity="0.8" />
          <g>
            {towers.map((tower) => (
              <g key={tower.x}>
                <rect x={tower.x} y={348 - tower.h} width={tower.w} height={tower.h} rx="3" fill={tower.fill} />
                <Windows x={tower.x} y={348 - tower.h} w={tower.w} h={tower.h} color={tower.glow} />
              </g>
            ))}
          </g>
          <rect x="392" y="250" width="86" height="28" rx="6" fill="#ff2d55" />
          <text x="435" y="269" textAnchor="middle" fill="#fff" fontSize="13" fontFamily="system-ui, sans-serif" fontWeight="700">
            NEON
          </text>
          <circle cx="700" cy="300" r="28" fill="#30d158" />
          <rect x="694" y="300" width="12" height="48" rx="3" fill="#3a2412" />
          <g opacity="0.55" fill="#fff">
            <rect x="150" y="368" width="3" height="36" />
            <rect x="210" y="374" width="3" height="22" />
            <rect x="430" y="366" width="46" height="4" rx="2" />
          </g>
        </svg>

        <div className="pointer-events-none absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
          <div className="relative size-12">
            <div className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-white" />
            <div className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-white" />
            <div className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white" />
          </div>
        </div>

        <div className="absolute top-3 right-3 left-3 flex min-w-0 items-start justify-between gap-3">
          <div className="rounded-xl bg-black/45 px-2.5 py-1.5 text-[11px] font-semibold text-white">
            <div className="mb-1 h-1.5 w-16 overflow-hidden rounded-full bg-white/25">
              <div className="h-full w-4/5 rounded-full bg-[#30d158]" />
            </div>
            <span className="tabular-nums text-white/90">128</span>
          </div>
          <div className="rounded-full bg-[#0a84ff] px-2.5 py-1 text-[11px] font-semibold text-white">FPS</div>
        </div>

        <div className="absolute right-3 bottom-3 left-3">
          <div className="flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl bg-black/50 p-1.5">
            <div className="flex overflow-hidden rounded-md">
              {["#111111", "#555555", "#8e8e93", "#d1d1d6", "#ffffff"].map((color) => (
                <span key={color} className="h-8 w-4 sm:w-5" style={{ background: color }} />
              ))}
            </div>
            <div className="flex min-w-0 gap-1">
              {["#ff3b30", "#ff9f0a", "#ffd60a", "#34c759", "#00c7be", "#0a84ff", "#5e5ce6", "#bf5af2"].map((color) => (
                <span key={color} className="size-4 shrink-0 rounded-[4px] sm:size-5" style={{ background: color }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
