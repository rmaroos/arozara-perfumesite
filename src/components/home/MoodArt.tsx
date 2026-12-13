/** Gold line-art scenes, one per personality. Drawn on a 200×200 canvas, cropped round by the picker. */
const rays = Array.from({ length: 13 }, (_, i) => -72 + i * 12);

export default function MoodArt({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`art art-${slug}`} aria-hidden="true">
      {slug === "minimalist" && (
        <>
          <circle cx="146" cy="58" r="10" className="fill-soft" />
          <line x1="52" y1="148" x2="148" y2="148" className="ln" />
          {/* bottle: nothing but the essentials */}
          <rect x="78" y="98" width="44" height="50" rx="7" className="ln" />
          <rect x="92" y="86" width="16" height="12" className="ln" />
          <rect x="87" y="72" width="26" height="14" rx="3" className="ln" />
          <path d="M78 122h44" className="ln thin" />
          <g className="sway" style={{ transformOrigin: "142px 148px" }}>
            <path d="M142 148c0-18 2-30 8-42" className="ln" />
            <path d="M150 106c-10-2-14-10-12-18 10 0 15 8 12 18z" className="ln fill-soft" />
          </g>
        </>
      )}

      {slug === "romantic" && (
        <>
          <g className="beat" style={{ transformOrigin: "100px 108px" }}>
            <path d="M100 152C58 124 48 92 68 76c14-11 29-4 32 9 3-13 18-20 32-9 20 16 10 48-32 76z" className="ln fill-soft" />
            {/* a rose inside the heart */}
            <circle cx="100" cy="106" r="4" className="ln" />
            <path d="M92 104a9 9 0 0 1 16-4M108 108a9 9 0 0 1-16 4M88 112a14 14 0 0 1 8-20M112 100a14 14 0 0 1-8 20" className="ln thin" />
          </g>
          {[[48, 40, 0], [150, 34, 1.2], [160, 120, 2.2], [36, 130, 3]].map(([x, y, d]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="6" ry="3.5" transform={`rotate(-35 ${x} ${y})`} className="ln fall fill-soft" style={{ animationDelay: `${d}s` }} />
          ))}
          <path d="M150 62l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" className="fill-gold twinkle" />
        </>
      )}

      {slug === "sophisticate" && (
        <>
          {rays.map((a) => (
            <line key={a} x1="100" y1="160" x2="100" y2="22" transform={`rotate(${a} 100 160)`} className="ln thin ray" />
          ))}
          <path d="M44 176a56 56 0 0 1 112 0M60 176a40 40 0 0 1 80 0" className="ln" />
          <g className="shine">
            <path d="M100 70l30 24-30 48-30-48z" className="ln fill-soft" />
            <path d="M70 94h60M86 94l14-24 14 24M86 94l14 48 14-48" className="ln thin" />
          </g>
          <path d="M156 52l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" className="fill-gold twinkle" />
          <path d="M44 66l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" className="fill-gold twinkle late" />
        </>
      )}

      {slug === "adventurer" && (
        <>
          <circle cx="146" cy="56" r="17" className="ln fill-soft sun" />
          <path d="M14 156l62-76 34 42 22-26 54 60z" className="ln fill-soft" />
          <path d="M76 80l-12 15 8-3 6 7 5-6 7 6z" className="ln thin" />
          <path d="M76 80V58" className="ln" />
          <path d="M76 58l16 5-16 5z" className="fill-gold flag" style={{ transformOrigin: "76px 63px" }} />
          <path d="M30 170c20-6 36-14 44-30s26-20 34-32" className="ln thin trail" />
          <path d="M44 44q6-7 12 0q6-7 12 0" className="ln bird" />
          <path d="M96 34q4-5 8 0q4-5 8 0" className="ln thin bird late" />
        </>
      )}
    </svg>
  );
}
