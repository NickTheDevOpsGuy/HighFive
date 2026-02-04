// Confetti launcher (safe wrapper around canvas-confetti)

export type ConfettiOpts = {
  particleCount?: number;
  spread?: number;
  startVelocity?: number;
  origin?: { x: number; y: number }; // 0..1 viewport coords
};

function isMobile() {
  return typeof window !== "undefined" && window.innerWidth < 480;
}

export async function fireConfetti(opts: ConfettiOpts = {}): Promise<void> {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const {
    particleCount = isMobile() ? 50 : 100,
    spread = 70,
    startVelocity = 40,
    origin = { x: 0.5, y: 0.85 },
  } = opts;

  try {
    const { default: confetti } = await import("canvas-confetti");
    confetti({
      particleCount,
      spread,
      startVelocity,
      origin,
      ticks: 200,
      gravity: 0.8,
    });
  } catch {
    // no-op if library not installed
  }
}
