import { BAND_COLORS } from '../../utils/colorBands';

export function ColorBadge({ color }) {
  const band = BAND_COLORS[color];
  if (!band) return null;
  return (
    <span className="badge" style={{ background: band.bg, color: band.text }}>
      {band.emoji} {color.charAt(0).toUpperCase() + color.slice(1)}
    </span>
  );
}

export function BandDot({ color }) {
  const band = BAND_COLORS[color];
  if (!band) return null;
  return <span className="band-dot" style={{ background: band.hex }} />;
}
