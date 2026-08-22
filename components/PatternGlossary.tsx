const PATTERNS = [
  {
    name: 'Quick Confirm',
    firesWhen: 'Low-stakes, reversible',
    principle: 'Minimal friction preserves flow',
    citation: 'CHI 2026 — "Terminal Is All You Need"',
    citationUrl: 'https://chi2026.acm.org',
    color: '#10b981',
    bgClass: 'bg-[#064e3b22]',
  },
  {
    name: 'Read + Confirm',
    firesWhen: 'Medium-stakes, reversible',
    principle: 'Forced reading creates informed consent',
    citation: 'arxiv 2603.21735 — Cognitive Agency Surrender',
    citationUrl: 'https://arxiv.org/abs/2603.21735',
    color: '#f59e0b',
    bgClass: 'bg-[#451a0322]',
  },
  {
    name: 'Type to Confirm',
    firesWhen: 'High-stakes, irreversible',
    principle: 'Deliberate motor action proves intent',
    citation: 'arxiv 2605.15064 — After the Interface (Human Agency)',
    citationUrl: 'https://arxiv.org/abs/2605.15064',
    color: '#ef4444',
    bgClass: 'bg-[#450a0a22]',
  },
  {
    name: 'Undo Affordance',
    firesWhen: 'After any allowed action',
    principle: 'Reversibility as safety net, not friction',
    citation: 'arxiv 2603.10664 — Agent Transparency',
    citationUrl: 'https://arxiv.org/abs/2603.10664',
    color: '#6366f1',
    bgClass: 'bg-[#1e1b4b22]',
  },
  {
    name: 'Confidence Signal',
    firesWhen: 'Before every agent action',
    principle: 'Expose uncertainty in plain language without pretending confidence equals safety.',
    citation: 'Fuselab Creative — Agent UX 2026',
    citationUrl: 'https://fuselabcreative.com/ui-design-for-ai-agents/',
    color: '#38bdf8',
    bgClass: 'bg-[#0c4a6e22]',
  },
] as const

export function PatternGlossary() {
  return (
    <div id="pattern-glossary">
      <div className="mb-5">
        <div className="text-[#64748b] text-xs font-semibold tracking-wider uppercase mb-1">
          Pattern Glossary
        </div>
        <div className="text-[#f1f5f9] text-sm">
          The 5 friction patterns used in this simulation
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PATTERNS.map(p => (
          <div
            key={p.name}
            className={`rounded-xl p-4 border border-[#334155] ${p.bgClass}`}
          >
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: p.color }}
              />
              <div className="text-[#f1f5f9] text-sm font-semibold">{p.name}</div>
            </div>

            <div className="space-y-1.5 text-xs">
              <div>
                <span className="text-[#475569]">Fires when: </span>
                <span className="text-[#94a3b8]">{p.firesWhen}</span>
              </div>
              <div>
                <span className="text-[#475569]">Principle: </span>
                <span className="text-[#94a3b8]">{p.principle}</span>
              </div>
              <div className="pt-0.5">
                <a
                  href={p.citationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-dotted transition-colors"
                  style={{ color: p.color }}
                >
                  {p.citation} ↗
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
