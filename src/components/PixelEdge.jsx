// Blue block breaking up into pixels, after the logo. Fixed pattern, same on every load.
const COLS = 48;
const ROWS = 9;

const noise = (x, y) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

const pixels = [];
for (let y = 0; y < ROWS; y++) {
  for (let x = 0; x < COLS; x++) {
    // More pixels survive towards the right, like the logo's trail
    const keep = 1.05 - y / (3 + (x / COLS) * 6.5);
    if (noise(x, y) < keep) {
      pixels.push({ x, y, spark: y > 1 && noise(y + 40, x) > 0.88 });
    }
  }
}

export default function PixelEdge({ flipped = false }) {
  return (
    <svg viewBox={`0 0 ${COLS} ${ROWS}`} className={`block w-full ${flipped ? '-mb-0.5 rotate-180' : '-mt-0.5'}`} shapeRendering="crispEdges" aria-hidden="true">
      {pixels.map(({ x, y, spark }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" className={`motion-safe:animate-settle ${spark ? 'fill-spark' : 'fill-brand'}`} style={{ animationDelay: `${y * 70 + noise(y, x) * 250}ms` }} />
      ))}
    </svg>
  );
}
