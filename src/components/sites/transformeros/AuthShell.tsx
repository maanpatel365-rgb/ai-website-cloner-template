"use client";

import { useState, type ReactNode } from "react";
import { CoreDrawing } from "./CoreDrawing";
import { LegalDialog } from "./LegalDialog";
import { TankDrawing } from "./TankDrawing";
import "./transformeros.css";

const SHEETS = {
  1: {
    title: ["Every guarantee,", "checked before you save."],
    lede: "Specification in, ranked designs out. Core, windings, impedance, losses, thermal, short-circuit, tank and BOM in one verified chain.",
    Drawing: CoreDrawing,
  },
  2: {
    title: ["Your drawing office,", "open in two minutes."],
    lede: "Verify your work email, set a password and start designing. Organisations invite their designers and managers from Settings once inside.",
    Drawing: TankDrawing,
  },
} as const;

const FACTS = [
  ["Ratings", "100 kVA – 80 MVA"],
  ["Standards", "IS 1180 · IS 2026 · IEC 60076"],
  ["Verified", "Against built and tested units"],
] as const;

export function AuthShell({ sheet, children }: { sheet: 1 | 2; children: ReactNode }) {
  const [legalOpen, setLegalOpen] = useState(false);
  const { title, lede, Drawing } = SHEETS[sheet];

  return (
    <div className="tos">
      <div className="bp-screen">
        <aside className="bp-panel">
          <div className="bp-grid" aria-hidden="true" />
          <header className="bp-brand">
            <a className="bp-brand-home" href="https://www.transformeros.in" title="www.transformeros.in">
              <svg className="bp-brand-mark" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect width="24" height="24" rx="7" fill="#E87722" />
                <circle cx="9.3" cy="12" r="4.4" fill="none" stroke="#fff" strokeWidth="2.1" />
                <circle cx="14.7" cy="12" r="4.4" fill="none" stroke="#fff" strokeWidth="2.1" />
              </svg>
              <span className="bp-brand-name">TransformerOS</span>
            </a>
            <span className="bp-brand-tag">Design office</span>
          </header>
          <div className="bp-titleblock">
            <h1>
              {title[0]}
              <br />
              {title[1]}
            </h1>
            <p>{lede}</p>
          </div>
          <Drawing />
          <dl className="bp-facts">
            {FACTS.map(([dt, dd]) => (
              <div key={dt}>
                <dt>{dt}</dt>
                <dd>{dd}</dd>
              </div>
            ))}
          </dl>
          <footer className="bp-foot">
            <span>SHEET {sheet} OF 2 · SCALE NTS</span>
            <button type="button" className="bp-legal" onClick={() => setLegalOpen(true)}>
              Terms &amp; design disclaimer
            </button>
          </footer>
        </aside>
        <main className="bp-side">{children}</main>
      </div>
      {legalOpen && <LegalDialog onClose={() => setLegalOpen(false)} />}
    </div>
  );
}
