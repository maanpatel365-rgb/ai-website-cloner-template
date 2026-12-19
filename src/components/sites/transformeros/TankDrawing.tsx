import type { CSSProperties } from "react";

// Source: design.transformeros.in/register — tank elevation, drawn stroke by stroke.
const d = (delay: string) => ({ "--d": delay }) as CSSProperties;

export function TankDrawing() {
  return (
    <svg className="bp-drawing bp-drawing-draw" viewBox="0 0 400 300" aria-hidden="true">
<g className="bp-stroke" style={d("0.0s")}>
<rect x="88" y="258" width="224" height="9" strokeWidth="1.2" fill="none" stroke="currentColor" pathLength="1" />
<line x1="70" y1="270" x2="330" y2="270" strokeWidth="1.6" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-stroke" style={d("0.35s")}>
<rect x="112" y="118" width="176" height="140" strokeWidth="1.4" fill="none" stroke="currentColor" pathLength="1" />
<rect x="104" y="110" width="192" height="8" strokeWidth="1.2" fill="none" stroke="currentColor" pathLength="1" />
<line x1="112" y1="165" x2="288" y2="165" strokeWidth=".6" opacity=".6" fill="none" stroke="currentColor" pathLength="1" />
<line x1="112" y1="212" x2="288" y2="212" strokeWidth=".6" opacity=".6" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-stroke" style={d("0.9s")}>
<line x1="62" y1="136" x2="112" y2="136" strokeWidth="1.2" fill="none" stroke="currentColor" pathLength="1" />
<line x1="62" y1="238" x2="112" y2="238" strokeWidth="1.2" fill="none" stroke="currentColor" pathLength="1" />
<rect x="64" y="140" width="6" height="94" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<rect x="74" y="140" width="6" height="94" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<rect x="84" y="140" width="6" height="94" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<rect x="94" y="140" width="6" height="94" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<rect x="104" y="140" width="6" height="94" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-stroke" style={d("1.05s")}>
<line x1="288" y1="136" x2="338" y2="136" strokeWidth="1.2" fill="none" stroke="currentColor" pathLength="1" />
<line x1="288" y1="238" x2="338" y2="238" strokeWidth="1.2" fill="none" stroke="currentColor" pathLength="1" />
<rect x="292" y="140" width="6" height="94" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<rect x="302" y="140" width="6" height="94" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<rect x="312" y="140" width="6" height="94" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<rect x="322" y="140" width="6" height="94" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<rect x="332" y="140" width="6" height="94" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-stroke" style={d("1.5s")}>
<rect x="150" y="60" width="172" height="30" rx="15" strokeWidth="1.3" fill="none" stroke="currentColor" pathLength="1" />
<line x1="306" y1="60" x2="306" y2="90" strokeWidth=".8" fill="none" stroke="currentColor" pathLength="1" />
<circle cx="318" cy="75" r="5" strokeWidth=".8" fill="none" stroke="currentColor" pathLength="1" />
<path d="M282 90 v20" strokeWidth="1" fill="none" stroke="currentColor" pathLength="1" />
<path d="M164 90 v8 h-10 v12" strokeWidth=".8" opacity=".7" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-stroke" style={d("1.9s")}>
<line x1="136" y1="110" x2="136" y2="62" strokeWidth="1.6" fill="none" stroke="currentColor" pathLength="1" />
<path d="M129 70 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<path d="M129 79 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<path d="M129 88 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<path d="M129 97 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<circle cx="136" cy="58" r="3" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-stroke" style={d("2.05s")}>
<line x1="174" y1="110" x2="174" y2="62" strokeWidth="1.6" fill="none" stroke="currentColor" pathLength="1" />
<path d="M167 70 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<path d="M167 79 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<path d="M167 88 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<path d="M167 97 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<circle cx="174" cy="58" r="3" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-stroke" style={d("2.2s")}>
<line x1="212" y1="110" x2="212" y2="62" strokeWidth="1.6" fill="none" stroke="currentColor" pathLength="1" />
<path d="M205 70 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<path d="M205 79 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<path d="M205 88 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<path d="M205 97 q7 -4 14 0" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
<circle cx="212" cy="58" r="3" strokeWidth=".9" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-stroke" style={d("2.35s")}>
<line x1="246" y1="110" x2="246" y2="94" strokeWidth="1.3" fill="none" stroke="currentColor" pathLength="1" />
<path d="M242 101 q4 -3 8 0" strokeWidth=".8" fill="none" stroke="currentColor" pathLength="1" />
<circle cx="246" cy="91" r="2.4" strokeWidth=".8" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-stroke" style={d("2.45s")}>
<line x1="262" y1="110" x2="262" y2="94" strokeWidth="1.3" fill="none" stroke="currentColor" pathLength="1" />
<path d="M258 101 q4 -3 8 0" strokeWidth=".8" fill="none" stroke="currentColor" pathLength="1" />
<circle cx="262" cy="91" r="2.4" strokeWidth=".8" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-stroke" style={d("2.55s")}>
<line x1="278" y1="110" x2="278" y2="94" strokeWidth="1.3" fill="none" stroke="currentColor" pathLength="1" />
<path d="M274 101 q4 -3 8 0" strokeWidth=".8" fill="none" stroke="currentColor" pathLength="1" />
<circle cx="278" cy="91" r="2.4" strokeWidth=".8" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-stroke" style={d("2.7s")}>
<rect x="288" y="240" width="12" height="7" strokeWidth=".8" fill="none" stroke="currentColor" pathLength="1" />
<rect x="178" y="178" width="44" height="22" strokeWidth=".7" fill="none" stroke="currentColor" pathLength="1" />
<line x1="184" y1="185" x2="216" y2="185" strokeWidth=".6" opacity=".7" fill="none" stroke="currentColor" pathLength="1" />
<line x1="184" y1="191" x2="210" y2="191" strokeWidth=".6" opacity=".7" fill="none" stroke="currentColor" pathLength="1" />
</g>
<g className="bp-dims" stroke="currentColor" strokeWidth=".8" fill="none">
<line x1="62" y1="284" x2="338" y2="284" />
<line x1="62" y1="278" x2="62" y2="290" />
<line x1="338" y1="278" x2="338" y2="290" />
<line x1="366" y1="58" x2="366" y2="270" />
<line x1="360" y1="58" x2="372" y2="58" />
<line x1="360" y1="270" x2="372" y2="270" />
</g>
<g className="bp-dimtext" fill="currentColor" fontSize="9" fontFamily="var(--mono)" textAnchor="middle">
<text x="200" y="296">OVERALL LENGTH</text>
<text x="382" y="164" transform="rotate(90 382 164)">OVERALL HEIGHT</text>
<text x="200" y="40">TANK ELEVATION · ONAN · 2 RADIATOR BANKS</text>
</g>
    </svg>
  );
}
