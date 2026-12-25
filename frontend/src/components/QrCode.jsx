import { useEffect, useState } from 'react';

// 示意用的動態 QR Code：每 30 秒換一組圖樣。
// 正式版要由後端核發「隨機、有有效期限」的票券代碼（M08），前端再用 QR 套件把代碼畫成圖。
const SIZE = 25;
const PERIOD = 30;

function seeded(seed) {
  let x = seed % 2147483647;
  if (x <= 0) x += 2147483646;
  return () => (x = (x * 16807) % 2147483647) / 2147483647;
}

function hash(str) {
  let h = 0;
  for (const c of str) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
}

function inFinder(x, y) {
  const zones = [
    [0, 0],
    [SIZE - 7, 0],
    [0, SIZE - 7],
  ];
  return zones.some(([zx, zy]) => x >= zx - 1 && x <= zx + 7 && y >= zy - 1 && y <= zy + 7);
}

export default function QrCode({ ticketId }) {
  const [slot, setSlot] = useState(() => Math.floor(Date.now() / 1000 / PERIOD));
  const [left, setLeft] = useState(() => PERIOD - (Math.floor(Date.now() / 1000) % PERIOD));

  useEffect(() => {
    const t = setInterval(() => {
      const s = Math.floor(Date.now() / 1000);
      setSlot(Math.floor(s / PERIOD));
      setLeft(PERIOD - (s % PERIOD));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const rand = seeded(hash(`${ticketId}-${slot}`));
  const cells = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!inFinder(x, y) && rand() > 0.55) cells.push([x, y]);
    }
  }
  const finder = (x, y) => (
    <g key={`f${x}${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="#14181a" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#14181a" />
    </g>
  );

  return (
    <>
      <svg width="220" height="220" viewBox={`-1 -1 ${SIZE + 2} ${SIZE + 2}`} role="img" aria-label="報到用 QR Code">
        <rect x="-1" y="-1" width={SIZE + 2} height={SIZE + 2} fill="#fff" />
        {finder(0, 0)}
        {finder(SIZE - 7, 0)}
        {finder(0, SIZE - 7)}
        {cells.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#14181a" />
        ))}
      </svg>
      <p className="small muted" aria-live="polite">
        <span className="num">{left}</span> 秒後自動換新，截圖的舊碼無法報到
      </p>
    </>
  );
}
