/**
 * Non-payable dummy UPI QR code SVG for Phase 10 demo simulation.
 * Generates a deterministic visual matrix (not a real UPI payment payload).
 */
export default function DemoQrCode({ planName = 'Membership', amountLabel = '₹9,000' }) {
  const size = 21;
  const cells = [];

  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (isFinder(r, c)) continue;
      // Deterministic visual pattern
      if ((r * 7 + c * 11 + (r ^ c)) % 3 === 0) {
        cells.push({ r, c });
      }
    }
  }

  return (
    <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4 flex flex-col items-center gap-3">
      <div className="p-3 bg-white rounded-xl border-2 border-primary">
        <svg
          viewBox="0 0 21 21"
          className="w-40 h-40"
          role="img"
          aria-label={`Non-payable dummy UPI QR code for ${planName} ${amountLabel}`}
        >
          <rect width="21" height="21" fill="#FFFFFF" />
          {/* Top-left finder */}
          <rect x="0" y="0" width="7" height="7" fill="#090909" />
          <rect x="1" y="1" width="5" height="5" fill="#FFFFFF" />
          <rect x="2" y="2" width="3" height="3" fill="#090909" />
          {/* Top-right finder */}
          <rect x="14" y="0" width="7" height="7" fill="#090909" />
          <rect x="15" y="1" width="5" height="5" fill="#FFFFFF" />
          <rect x="16" y="2" width="3" height="3" fill="#090909" />
          {/* Bottom-left finder */}
          <rect x="0" y="14" width="7" height="7" fill="#090909" />
          <rect x="1" y="15" width="5" height="5" fill="#FFFFFF" />
          <rect x="2" y="16" width="3" height="3" fill="#090909" />
          {/* Data modules */}
          {cells.map(({ r, c }) => (
            <rect
              key={`${r}-${c}`}
              x={c}
              y={r}
              width="0.9"
              height="0.9"
              fill="#090909"
            />
          ))}
        </svg>
      </div>

      <div className="text-center">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container border border-warning/40 font-mono text-[11px] uppercase tracking-wider">
          NON-PAYABLE DEMO QR
        </span>
        <p className="font-mono text-xs text-on-surface-variant mt-1.5 tabular-nums">
          {planName} — {amountLabel}
        </p>
      </div>
    </div>
  );
}
