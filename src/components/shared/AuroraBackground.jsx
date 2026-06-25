/**
 * AuroraBackground — cinematic red-and-black glow overlay.
 *
 * Renders multiple blurred radial gradient orbs positioned around
 * the container. Heavy blur (120–220 px) and low opacity (20–35%)
 * keep the effect subtle and never distracting.
 *
 * Props:
 *   variant  "hero" | "page" | "cta" | "subtle"  — controls intensity/placement
 *   grid     boolean  — whether to also show the blueprint grid lines
 */
export default function AuroraBackground({ variant = 'subtle', grid = false }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Blueprint grid — optional */}
      {grid && <div className="absolute inset-0 blueprint-grid" />}

      {/* ── HERO variant — most dramatic, two drifting orbs ── */}
      {variant === 'hero' && (
        <>
          {/* top-left corner burst */}
          <div
            className="aurora-a absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full"
            style={{
              background: 'radial-gradient(circle at center, rgba(200,16,46,0.32) 0%, rgba(200,16,46,0.08) 50%, transparent 75%)',
              filter: 'blur(80px)',
            }}
          />
          {/* bottom-right warm red */}
          <div
            className="aurora-b absolute -bottom-32 -right-32 w-[600px] h-[600px] rounded-full"
            style={{
              background: 'radial-gradient(circle at center, rgba(200,16,46,0.28) 0%, rgba(43,5,5,0.12) 55%, transparent 80%)',
              filter: 'blur(100px)',
            }}
          />
          {/* centre soft glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(200,16,46,0.15) 0%, transparent 65%)',
              filter: 'blur(120px)',
            }}
          />
        </>
      )}

      {/* ── PAGE variant — for inner page heroes ── */}
      {variant === 'page' && (
        <>
          <div
            className="aurora-c absolute -top-20 left-0 w-[500px] h-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle at center, rgba(200,16,46,0.25) 0%, rgba(200,16,46,0.05) 55%, transparent 75%)',
              filter: 'blur(100px)',
            }}
          />
          <div
            className="absolute top-0 right-0 w-[350px] h-[350px] rounded-full"
            style={{
              background: 'radial-gradient(circle at center, rgba(43,5,5,0.4) 0%, transparent 70%)',
              filter: 'blur(80px)',
            }}
          />
        </>
      )}

      {/* ── CTA variant — strong central glow ── */}
      {variant === 'cta' && (
        <>
          <div
            className="aurora-a absolute -top-32 -left-20 w-[600px] h-[600px] rounded-full"
            style={{
              background: 'radial-gradient(circle at center, rgba(200,16,46,0.35) 0%, rgba(200,16,46,0.08) 55%, transparent 75%)',
              filter: 'blur(90px)',
            }}
          />
          <div
            className="aurora-b absolute -bottom-20 -right-20 w-[500px] h-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle at center, rgba(200,16,46,0.30) 0%, transparent 70%)',
              filter: 'blur(100px)',
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[200px] rounded-full"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(200,16,46,0.12) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
          />
        </>
      )}

      {/* ── DEFAULT / SUBTLE — ambient side glows ── */}
      {variant === 'subtle' && (
        <>
          <div
            className="absolute -top-20 -left-20 w-[400px] h-[400px] rounded-full"
            style={{
              background: 'radial-gradient(circle at center, rgba(200,16,46,0.18) 0%, transparent 70%)',
              filter: 'blur(120px)',
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full"
            style={{
              background: 'radial-gradient(circle at center, rgba(200,16,46,0.14) 0%, transparent 70%)',
              filter: 'blur(140px)',
            }}
          />
        </>
      )}

      {/* ── SECTION variant — horizontal ambient strip ── */}
      {variant === 'section' && (
        <>
          <div
            className="absolute top-1/2 -left-40 -translate-y-1/2 w-[500px] h-[400px] rounded-full"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(200,16,46,0.20) 0%, transparent 70%)',
              filter: 'blur(140px)',
            }}
          />
          <div
            className="absolute top-1/2 -right-40 -translate-y-1/2 w-[500px] h-[400px] rounded-full"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(200,16,46,0.16) 0%, transparent 70%)',
              filter: 'blur(160px)',
            }}
          />
        </>
      )}
    </div>
  );
}
