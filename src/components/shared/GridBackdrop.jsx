/**
 * Subtle blueprint-grid background layer, with an optional aurora
 * radial glow to anchor focal points.
 */
export default function GridBackdrop({ glow = false, light = false }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className={`absolute inset-0 ${light ? 'blueprint-grid-light' : 'blueprint-grid'}`} />
      {glow && (
        <>
          {/* primary red glow — centre */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-ci-red/20 blur-[160px]" />
          {/* secondary ambient — top-left */}
          <div className="absolute -top-20 -left-20 h-[350px] w-[350px] rounded-full bg-ci-red/10 blur-[120px]" />
        </>
      )}
    </div>
  );
}
