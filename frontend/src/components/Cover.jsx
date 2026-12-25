// 圖片放進 src/assets/images/ 就會自動套用，檔名要跟 name 相同（webp、jpg、png 都可以）。
// 還沒放圖時，改畫一張夜間道路的示意圖。
const files = import.meta.glob('../assets/images/*.{webp,jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' });
const images = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]));

function NightRoad({ name }) {
  // 用名稱算出固定的天際線，每場活動長得不一樣
  let seed = [...(name ?? 'x')].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);
  const rand = () => (seed = (seed * 7919 + 17) % 9973) / 9973;
  const buildings = Array.from({ length: 22 }, (_, i) => ({ x: i * 75 - 10, w: 48 + rand() * 40, h: 50 + rand() * 190 }));
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="1600" height="900" fill="#15151c" />
      <rect y="440" width="1600" height="60" fill="#2a2a36" />
      {buildings.map((b) => (
        <rect key={b.x} x={b.x} y={500 - b.h} width={b.w} height={b.h} fill="#1f1f29" />
      ))}
      <path d="M0 500H1600V900H0Z" fill="#0f0f15" />
      <path d="M740 500H860L1500 900H100Z" fill="#1b1b24" />
      {[
        [740, 100],
        [860, 1500],
      ].map(([a, b]) => (
        <g key={a} stroke="#ff2e88" strokeLinecap="round">
          <path d={`M${a} 500L${b} 900`} strokeWidth="22" opacity="0.18" />
          <path d={`M${a} 500L${b} 900`} strokeWidth="5" />
        </g>
      ))}
      <path d="M800 520V560M800 600V670M800 730V850" stroke="#b8b8c2" strokeWidth="6" opacity="0.5" />
    </svg>
  );
}

export default function Cover({ name, className = '', eager = false, children }) {
  const src = images[name];
  return (
    <div className={`cover ${className}`}>
      {src ? <img src={src} alt="" loading={eager ? 'eager' : 'lazy'} /> : <NightRoad name={name} />}
      {children}
    </div>
  );
}
