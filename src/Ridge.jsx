// A mountain drawn the way the Mozy IT logo is drawn: parallel bars, with the
// tops cut along the slope. `points` is the ridge line, from [x, y] pairs in a
// 720 x 240 box.
const W = 720;
const H = 240;
const BAR = 18;
const STEP = 36;

const heightAt = (points, x) => {
  for (let i = 1; i < points.length; i += 1) {
    const [x1, y1] = points[i - 1];
    const [x2, y2] = points[i];
    if (x <= x2) return y1 + ((x - x1) / (x2 - x1)) * (y2 - y1);
  }
  return points[points.length - 1][1];
};

export const ridges = {
  left: [[0, 150], [90, 96], [170, 140], [400, 12], [560, 130], [630, 104], [720, 168]],
  right: [[0, 168], [120, 92], [200, 136], [330, 60], [400, 100], [540, 24], [720, 140]],
};

export default function Ridge({ shape = 'left', className = '' }) {
  const points = ridges[shape];
  const bars = [];
  for (let x = STEP / 4; x < W; x += STEP) {
    const a = heightAt(points, x).toFixed(1);
    const b = heightAt(points, x + BAR).toFixed(1);
    bars.push(<path key={x} d={`M${x} ${a}L${x + BAR} ${b}V${H}H${x}Z`} style={{ '--i': bars.length }} />);
  }
  return (
    <svg className={`ridge ${className}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      {bars}
    </svg>
  );
}
