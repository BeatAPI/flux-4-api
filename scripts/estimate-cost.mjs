/**
 * Zero-key BeatAPI cost estimator for Flux 4 (live baseline: flux-3.1-image).
 */
export const PRICING = [
  {
    "tier": "1K Fast (flux-3.1-image)",
    "rate": 0.015,
    "note": "Fast mode, up to 10 reference images at $0 extra"
  },
  {
    "tier": "2K Fast (flux-3.1-image)",
    "rate": 0.04,
    "note": "Fast mode at native 2K"
  },
  {
    "tier": "4K Fast (flux-3.1-image)",
    "rate": 0.11,
    "note": "Fast mode at native 4K"
  },
  {
    "tier": "1K Quality (flux-3.1-image)",
    "rate": 0.03,
    "note": "Max detail & typography mode"
  },
  {
    "tier": "2K Quality (flux-3.1-image)",
    "rate": 0.06,
    "note": "Max detail at native 2K"
  },
  {
    "tier": "4K Quality (flux-3.1-image)",
    "rate": 0.28,
    "note": "Studio 4K Quality mode"
  }
];

export function estimateCost(tierIndex = 0, units = 1) {
  const row = PRICING[tierIndex] ?? PRICING[0];
  return {
    tier: row.tier,
    unit: "image",
    units,
    rateUsd: row.rate,
    totalUsd: Number((row.rate * units).toFixed(4)),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const units = Number(process.argv[2] || 1);
  console.table(PRICING.map((_, i) => estimateCost(i, units)));
}
