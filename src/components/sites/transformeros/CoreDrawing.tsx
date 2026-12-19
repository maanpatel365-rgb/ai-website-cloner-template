// Source: design.transformeros.in/login — three-limb step-lap core with windings.
const LIMBS = [
  { x: 0, delay: "0.25s" },
  { x: 120, delay: "0.43s" },
  { x: 240, delay: "0.61s" },
];
const ROWS = Array.from({ length: 12 }, (_, i) => 82 + i * 11.5);
const line = { fill: "none", stroke: "currentColor" } as const;

export function CoreDrawing() {
  return (
    <svg className="bp-drawing" viewBox="0 0 400 300" aria-hidden="true">
      <defs>
        <pattern id="bp-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeWidth=".6" opacity=".5" />
        </pattern>
      </defs>
      <rect x="40" y="40" width="320" height="26" fill="url(#bp-hatch)" stroke="currentColor" strokeWidth="1.2" />
      <rect x="40" y="234" width="320" height="26" fill="url(#bp-hatch)" stroke="currentColor" strokeWidth="1.2" />
      {LIMBS.map(({ x, delay }) => (
        <g key={x} className="bp-limb" style={{ animationDelay: delay }}>
          <rect x={67 + x} y="66" width="26" height="168" fill="url(#bp-hatch)" stroke="currentColor" strokeWidth="1.2" />
          <rect x={54 + x} y="78" width="9" height="144" {...line} strokeWidth="1.1" />
          <rect x={97 + x} y="78" width="9" height="144" {...line} strokeWidth="1.1" />
          {ROWS.map((y) => (
            <g key={y}>
              <rect x={38 + x} y={y} width="10" height="8" {...line} strokeWidth=".9" />
              <rect x={112 + x} y={y} width="10" height="8" {...line} strokeWidth=".9" />
            </g>
          ))}
          <line x1={80 + x} y1="30" x2={80 + x} y2="270" stroke="currentColor" strokeWidth=".6" strokeDasharray="8 4 2 4" opacity=".7" />
        </g>
      ))}
      <g className="bp-dims" stroke="currentColor" strokeWidth=".8" fill="none">
        <line x1="80" y1="284" x2="200" y2="284" />
        <line x1="200" y1="284" x2="320" y2="284" />
        <line x1="80" y1="278" x2="80" y2="290" />
        <line x1="200" y1="278" x2="200" y2="290" />
        <line x1="320" y1="278" x2="320" y2="290" />
        <line x1="372" y1="66" x2="372" y2="234" />
        <line x1="366" y1="66" x2="378" y2="66" />
        <line x1="366" y1="234" x2="378" y2="234" />
      </g>
      <g className="bp-dimtext" fill="currentColor" fontSize="9" fontFamily="var(--mono)" textAnchor="middle">
        <text x="140" y="296">LC</text>
        <text x="260" y="296">LC</text>
        <text x="386" y="153" transform="rotate(90 386 153)">WINDOW</text>
        <text x="200" y="26">D-TYPE STEP-LAP CORE · Ø166</text>
      </g>
    </svg>
  );
}
