"use client";

import { LEGAL_LEAD, LEGAL_SECTIONS, LEGAL_VERSION } from "./legal-content";

export function LegalDialog({ onClose }: { onClose: () => void }) {
  // Source closes on backdrop click and the two buttons; Escape does not close it.
  return (
    <div className="legal-backdrop" role="presentation" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="legal-dialog" role="dialog" aria-modal="true" aria-labelledby="legal-title">
        <header className="legal-head">
          <div>
            <h2 id="legal-title">Terms of Use &amp; Design Disclaimer</h2>
            <em>{LEGAL_VERSION}</em>
          </div>
          <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}>
            ✕
          </button>
        </header>
        <div className="legal-body" tabIndex={0}>
          <p className="legal-lead">{LEGAL_LEAD}</p>
          {LEGAL_SECTIONS.map((s) => (
            <section key={s.title}>
              <h3>{s.title}</h3>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
        </div>
        <footer className="legal-foot">
          <button type="button" className="set-btn-ghost" onClick={onClose}>
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
