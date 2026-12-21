/** Flakon-Grafik mit Füllstand (10–100 %). */
export function Bottle({ fill, width = 110, label }: { fill: number; width?: number; label?: string }) {
  const h = Math.round((140 * fill) / 100);
  return (
    <svg width={width} height={Math.round((width * 190) / 110)} viewBox="0 0 110 190" role="img" aria-label={label ?? `Flakon zu ${fill} Prozent gefüllt`}>
      <rect x="42" y="6" width="26" height="22" rx="3" fill="#17151F" />
      <rect x="48" y="28" width="14" height="12" fill="#B9B3C6" />
      <rect x="12" y="40" width="86" height="144" rx="14" fill="#FFFFFF" stroke="#B9B3C6" strokeWidth="2" />
      <rect x="14" y={182 - h} width="82" height={h} rx="12" fill="#C9A6E4" />
    </svg>
  );
}
