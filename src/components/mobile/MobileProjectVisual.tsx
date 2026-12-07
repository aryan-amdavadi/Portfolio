'use client';

import type { Project } from '@/data/projects';

interface MobileProjectVisualProps {
  project: Project;
  interactiveMode?: 'encode' | 'decode';
}

export function MobileProjectVisual({
  project,
  interactiveMode = 'encode',
}: MobileProjectVisualProps) {
  return (
    <figure
      className="at-visual-frame at-grid-field"
      data-project={project.id}
      style={
        {
          '--p-accent-dark': project.accentColor || 'var(--at-accent)',
          '--p-accent-light': project.accentColorLight || 'var(--at-accent)',
        } as React.CSSProperties
      }
    >
      <div className="at-visual-chrome">
        <span className="at-visual-fig">
          {project.figureLabel || `FIG. // ${project.id.toUpperCase()}`}
        </span>
        <span className="at-visual-tag">VECTOR SCHEMATIC</span>
      </div>

      <div className="at-visual-canvas">
        {renderProjectSvg(project.id, interactiveMode)}
      </div>
    </figure>
  );
}

function renderProjectSvg(projectId: string, interactiveMode: 'encode' | 'decode') {
  switch (projectId) {
    case 'splitsphere':
      return (
        <svg
          viewBox="0 0 340 176"
          className="at-project-svg"
          role="img"
          aria-label="SplitSphere cyclic expense ledger reduced by minCashFlow into direct transfers"
        >
          <defs>
            <marker id="at-sp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--p-accent)" />
            </marker>
          </defs>

          <rect x="8" y="10" width="130" height="146" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
          <text x="16" y="26" fill="var(--at-ink-3)" fontSize="8" fontFamily="var(--at-font-mono)">01 // RAW LEDGER</text>

          <circle cx="42" cy="58" r="14" fill="var(--at-surface-recessed)" stroke="var(--at-border-strong)" />
          <text x="42" y="61" textAnchor="middle" fill="var(--at-ink-1)" fontSize="9" fontFamily="var(--at-font-mono)">A</text>
          <circle cx="104" cy="58" r="14" fill="var(--at-surface-recessed)" stroke="var(--at-border-strong)" />
          <text x="104" y="61" textAnchor="middle" fill="var(--at-ink-1)" fontSize="9" fontFamily="var(--at-font-mono)">B</text>
          <circle cx="42" cy="122" r="14" fill="var(--at-surface-recessed)" stroke="var(--at-border-strong)" />
          <text x="42" y="125" textAnchor="middle" fill="var(--at-ink-1)" fontSize="9" fontFamily="var(--at-font-mono)">C</text>
          <circle cx="104" cy="122" r="14" fill="var(--at-surface-recessed)" stroke="var(--at-border-strong)" />
          <text x="104" y="125" textAnchor="middle" fill="var(--at-ink-1)" fontSize="9" fontFamily="var(--at-font-mono)">D</text>

          <path d="M 56 58 H 88 M 104 72 V 106 M 88 122 H 56 M 42 106 V 72 M 53 68 L 93 110" stroke="var(--at-ink-3)" strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />

          <rect x="148" y="54" width="44" height="58" rx="2" fill="var(--at-surface-elevated)" stroke="var(--p-accent)" strokeWidth="1.2" />
          <text x="170" y="77" textAnchor="middle" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)" fontWeight="600">min</text>
          <text x="170" y="88" textAnchor="middle" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)" fontWeight="600">Cash</text>
          <text x="170" y="99" textAnchor="middle" fill="var(--at-ink-1)" fontSize="7" fontFamily="var(--at-font-mono)">Flow</text>

          <line x1="138" y1="83" x2="147" y2="83" stroke="var(--p-accent)" strokeWidth="1.4" />
          <line x1="192" y1="83" x2="201" y2="83" stroke="var(--p-accent)" strokeWidth="1.4" markerEnd="url(#at-sp-arr)" />

          <rect x="202" y="10" width="130" height="146" rx="2" fill="var(--at-surface)" stroke="var(--p-accent)" strokeWidth="1.2" />
          <text x="210" y="26" fill="var(--p-accent)" fontSize="8" fontFamily="var(--at-font-mono)" fontWeight="600">02 // TRANSFERS</text>

          <circle cx="234" cy="58" r="14" fill="var(--at-surface-recessed)" stroke="var(--at-border-strong)" />
          <text x="234" y="61" textAnchor="middle" fill="var(--at-ink-1)" fontSize="9" fontFamily="var(--at-font-mono)">A</text>
          <circle cx="300" cy="58" r="14" fill="var(--at-surface-recessed)" stroke="var(--p-accent)" strokeWidth="1.4" />
          <text x="300" y="61" textAnchor="middle" fill="var(--p-accent)" fontSize="9" fontFamily="var(--at-font-mono)" fontWeight="600">B</text>
          <circle cx="234" cy="122" r="14" fill="var(--at-surface-recessed)" stroke="var(--at-border-strong)" />
          <text x="234" y="125" textAnchor="middle" fill="var(--at-ink-1)" fontSize="9" fontFamily="var(--at-font-mono)">C</text>
          <circle cx="300" cy="122" r="14" fill="var(--at-surface-recessed)" stroke="var(--p-accent)" strokeWidth="1.4" />
          <text x="300" y="125" textAnchor="middle" fill="var(--p-accent)" fontSize="9" fontFamily="var(--at-font-mono)" fontWeight="600">D</text>

          <line x1="249" y1="58" x2="283" y2="58" stroke="var(--p-accent)" strokeWidth="2" markerEnd="url(#at-sp-arr)" />
          <line x1="246" y1="112" x2="287" y2="70" stroke="var(--p-accent)" strokeWidth="1.8" markerEnd="url(#at-sp-arr)" />
          <line x1="249" y1="122" x2="283" y2="122" stroke="var(--p-accent)" strokeWidth="1.8" markerEnd="url(#at-sp-arr)" />
          <text x="170" y="170" textAnchor="middle" fill="var(--at-ink-3)" fontSize="7.5" fontFamily="var(--at-font-mono)">MINOR-UNIT INTEGER ALLOCATION · EXACT LEDGER BALANCE</text>
        </svg>
      );

    case 'rapaport':
      return (
        <svg
          viewBox="0 0 340 176"
          className="at-project-svg"
          role="img"
          aria-label="Rapaport Calculator 2D diamond price lookup matrix and ExcelJS import pipeline"
        >
          <rect x="8" y="10" width="212" height="126" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
          <text x="18" y="27" fill="var(--at-ink-1)" fontSize="8.5" fontFamily="var(--at-font-mono)" fontWeight="600">GRADE MATRIX // 1.00–1.49 CT</text>

          <g transform="translate(52, 42)" fill="var(--at-ink-3)" fontSize="8.5" fontFamily="var(--at-font-mono)">
            <text x="20" y="0" textAnchor="middle">D</text>
            <text x="64" y="0" textAnchor="middle">E</text>
            <text x="108" y="0" textAnchor="middle">F</text>
            <text x="148" y="0" textAnchor="middle">G</text>
          </g>

          <g transform="translate(18, 52)">
            <text x="0" y="15" fill="var(--at-ink-3)" fontSize="8.5" fontFamily="var(--at-font-mono)">IF</text>
            <rect x="34" y="0" width="40" height="22" fill="var(--at-surface-elevated)" stroke="var(--p-accent)" strokeWidth="1.4" />
            <text x="54" y="14" textAnchor="middle" fill="var(--p-accent)" fontSize="8.5" fontFamily="var(--at-font-mono)" fontWeight="700">RATE</text>
            <rect x="78" y="0" width="40" height="22" fill="none" stroke="var(--at-border)" />
            <rect x="122" y="0" width="40" height="22" fill="none" stroke="var(--at-border)" />
            <rect x="166" y="0" width="26" height="22" fill="none" stroke="var(--at-border)" />

            <text x="0" y="42" fill="var(--at-ink-3)" fontSize="8.5" fontFamily="var(--at-font-mono)">VVS1</text>
            <rect x="34" y="27" width="40" height="22" fill="none" stroke="var(--at-border)" />
            <rect x="78" y="27" width="40" height="22" fill="none" stroke="var(--at-border)" />
            <rect x="122" y="27" width="40" height="22" fill="none" stroke="var(--at-border)" />
            <rect x="166" y="27" width="26" height="22" fill="none" stroke="var(--at-border)" />

            <text x="0" y="69" fill="var(--at-ink-3)" fontSize="8.5" fontFamily="var(--at-font-mono)">VS1</text>
            <rect x="34" y="54" width="40" height="22" fill="none" stroke="var(--at-border)" />
            <rect x="78" y="54" width="40" height="22" fill="none" stroke="var(--at-border)" />
            <rect x="122" y="54" width="40" height="22" fill="none" stroke="var(--at-border)" />
            <rect x="166" y="54" width="26" height="22" fill="none" stroke="var(--at-border)" />

            <line x1="54" y1="-4" x2="54" y2="79" stroke="var(--p-accent)" strokeWidth="0.8" strokeDasharray="2 2" />
            <line x1="28" y1="11" x2="195" y2="11" stroke="var(--p-accent)" strokeWidth="0.8" strokeDasharray="2 2" />
          </g>

          <g transform="translate(228, 10)">
            <rect width="104" height="36" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
            <text x="8" y="15" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)">01 // EXCELJS</text>
            <text x="8" y="28" fill="var(--at-ink-1)" fontSize="8.5" fontFamily="var(--at-font-sans)" fontWeight="600">Carry Bounds</text>

            <rect y="45" width="104" height="36" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
            <text x="8" y="60" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)">02 // PRISMA</text>
            <text x="8" y="73" fill="var(--at-ink-1)" fontSize="8.5" fontFamily="var(--at-font-sans)" fontWeight="600">Normalize FL→IF</text>

            <rect y="90" width="104" height="36" rx="2" fill="var(--at-surface-elevated)" stroke="var(--p-accent)" strokeWidth="1.2" />
            <text x="8" y="105" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)">03 // QUOTE</text>
            <text x="8" y="118" fill="var(--at-ink-1)" fontSize="8.5" fontFamily="var(--at-font-sans)" fontWeight="600">Carat × Rate</text>
          </g>

          <text x="170" y="160" textAnchor="middle" fill="var(--at-ink-3)" fontSize="7.5" fontFamily="var(--at-font-mono)">
            TOTAL = REFERENCE RATE × (1 + ADJUSTMENT / 100) × CARATS
          </text>
        </svg>
      );

    case 'secretspeak': {
      const forward = interactiveMode === 'encode';
      return (
        <svg
          viewBox="0 0 340 176"
          className="at-project-svg"
          role="img"
          aria-label="SecretSpeak seeded translation routing words, numbers, and punctuation separately"
        >
          <defs>
            <marker id="at-ss-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--p-accent)" />
            </marker>
          </defs>

          <text x="10" y="20" fill="var(--at-ink-3)" fontSize="8" fontFamily="var(--at-font-mono)">
            {forward ? 'FORWARD PASS // TOKENIZE → TRANSFORM' : 'REVERSE PASS // SAME SEED DECODE'}
          </text>

          <g transform="translate(10, 30)">
            <rect width="98" height="34" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
            <text x="49" y="14" textAnchor="middle" fill="var(--at-ink-3)" fontSize="7" fontFamily="var(--at-font-mono)">WORD SPAN</text>
            <text x="49" y="27" textAnchor="middle" fill="var(--at-ink-1)" fontSize="10" fontFamily="var(--at-font-mono)" fontWeight="600">
              {forward ? '"go"' : 'neigueferrei'}
            </text>

            <rect x="111" width="98" height="34" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
            <text x="160" y="14" textAnchor="middle" fill="var(--at-ink-3)" fontSize="7" fontFamily="var(--at-font-mono)">NUMBER SPAN</text>
            <text x="160" y="27" textAnchor="middle" fill="var(--at-ink-1)" fontSize="10" fontFamily="var(--at-font-mono)" fontWeight="600">
              {forward ? '"2"' : 'Tio'}
            </text>

            <rect x="222" width="98" height="34" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
            <text x="271" y="14" textAnchor="middle" fill="var(--at-ink-3)" fontSize="7" fontFamily="var(--at-font-mono)">PASS-THROUGH</text>
            <text x="271" y="27" textAnchor="middle" fill="var(--at-ink-1)" fontSize="10" fontFamily="var(--at-font-mono)" fontWeight="600">
              &quot;!&quot;
            </text>
          </g>

          <line x1="59" y1="64" x2="72" y2="82" stroke="var(--p-accent)" strokeWidth="1.3" markerEnd="url(#at-ss-arr)" />
          <line x1="170" y1="64" x2="170" y2="82" stroke="var(--p-accent)" strokeWidth="1.3" markerEnd="url(#at-ss-arr)" />
          <line x1="281" y1="64" x2="268" y2="82" stroke="var(--p-accent)" strokeWidth="1.3" markerEnd="url(#at-ss-arr)" />

          <rect x="26" y="84" width="288" height="34" rx="2" fill="var(--at-surface-elevated)" stroke="var(--p-accent)" strokeWidth="1.3" />
          <text x="170" y="100" textAnchor="middle" fill="var(--at-ink-1)" fontSize="8.5" fontFamily="var(--at-font-mono)" fontWeight="600">
            generateLanguage(seed) → DISPATCH BY TOKEN TYPE
          </text>
          <text x="170" y="112" textAnchor="middle" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)">
            words.ts · numbers.ts · translator.ts
          </text>

          <line x1="59" y1="118" x2="59" y2="134" stroke="var(--p-accent)" strokeWidth="1.3" markerEnd="url(#at-ss-arr)" />
          <line x1="170" y1="118" x2="170" y2="134" stroke="var(--p-accent)" strokeWidth="1.3" markerEnd="url(#at-ss-arr)" />
          <line x1="281" y1="118" x2="281" y2="134" stroke="var(--p-accent)" strokeWidth="1.3" markerEnd="url(#at-ss-arr)" />

          <g transform="translate(10, 136)">
            <rect width="98" height="28" rx="2" fill="var(--at-surface)" stroke="var(--p-accent)" />
            <text x="49" y="18" textAnchor="middle" fill="var(--p-accent)" fontSize="9.5" fontFamily="var(--at-font-mono)" fontWeight="700">
              {forward ? 'neigueferrei' : '"go"'}
            </text>

            <rect x="111" width="98" height="28" rx="2" fill="var(--at-surface)" stroke="var(--p-accent)" />
            <text x="160" y="18" textAnchor="middle" fill="var(--p-accent)" fontSize="9.5" fontFamily="var(--at-font-mono)" fontWeight="700">
              {forward ? 'Tio' : '"2"'}
            </text>

            <rect x="222" width="98" height="28" rx="2" fill="var(--at-surface)" stroke="var(--p-accent)" />
            <text x="271" y="18" textAnchor="middle" fill="var(--p-accent)" fontSize="9.5" fontFamily="var(--at-font-mono)" fontWeight="700">
              &quot;!&quot;
            </text>
          </g>
        </svg>
      );
    }

    case 'tabster':
      return (
        <svg
          viewBox="0 0 340 176"
          className="at-project-svg"
          role="img"
          aria-label="Tabster commerce storefront cart, Stripe payment intent, and MySQL order tables"
        >
          <defs>
            <marker id="at-tb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--p-accent)" />
            </marker>
          </defs>

          <rect x="10" y="12" width="145" height="44" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
          <text x="20" y="28" fill="var(--at-ink-3)" fontSize="7.5" fontFamily="var(--at-font-mono)">GUEST PATH</text>
          <text x="20" y="44" fill="var(--at-ink-1)" fontSize="9.5" fontFamily="var(--at-font-mono)" fontWeight="600">localStorage Cart</text>

          <rect x="185" y="12" width="145" height="44" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
          <text x="195" y="28" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)">ACCOUNT PATH</text>
          <text x="195" y="44" fill="var(--at-ink-1)" fontSize="9.5" fontFamily="var(--at-font-mono)" fontWeight="600">Express API + MySQL</text>

          <path d="M 82 56 V 72 H 170 V 82" fill="none" stroke="var(--p-accent)" strokeWidth="1.4" markerEnd="url(#at-tb-arr)" />
          <path d="M 258 56 V 72 H 170" fill="none" stroke="var(--p-accent)" strokeWidth="1.4" />

          <rect x="52" y="84" width="236" height="34" rx="2" fill="var(--at-surface-elevated)" stroke="var(--p-accent)" strokeWidth="1.4" />
          <text x="170" y="100" textAnchor="middle" fill="var(--at-ink-1)" fontSize="9.5" fontFamily="var(--at-font-mono)" fontWeight="700">
            REACT CHECKOUT · STRIPE INTENT
          </text>
          <text x="170" y="112" textAnchor="middle" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)">
            DELIVERY DETAILS + SUBTOTAL VALIDATION
          </text>

          <line x1="170" y1="118" x2="170" y2="132" stroke="var(--p-accent)" strokeWidth="1.4" markerEnd="url(#at-tb-arr)" />

          <rect x="30" y="134" width="132" height="32" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
          <text x="96" y="154" textAnchor="middle" fill="var(--at-ink-1)" fontSize="9" fontFamily="var(--at-font-mono)">orders (header)</text>

          <rect x="178" y="134" width="132" height="32" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
          <text x="244" y="154" textAnchor="middle" fill="var(--at-ink-1)" fontSize="9" fontFamily="var(--at-font-mono)">order_items (lines)</text>
        </svg>
      );

    case 'pulsesync':
      return (
        <svg
          viewBox="0 0 340 176"
          className="at-project-svg"
          role="img"
          aria-label="PulseSync documented hardware prototype pairing MAX30102 and AD8232 sensors with ESP32 FreeRTOS tasks and local OLED"
        >
          <defs>
            <marker id="at-ps-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--p-accent)" />
            </marker>
          </defs>

          <rect x="10" y="12" width="108" height="38" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
          <text x="18" y="27" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)">I2C OPTICAL</text>
          <text x="18" y="41" fill="var(--at-ink-1)" fontSize="9.5" fontFamily="var(--at-font-mono)" fontWeight="600">MAX30102</text>

          <rect x="10" y="60" width="108" height="38" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
          <text x="18" y="75" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)">ANALOG ECG</text>
          <text x="18" y="89" fill="var(--at-ink-1)" fontSize="9.5" fontFamily="var(--at-font-mono)" fontWeight="600">AD8232</text>

          <path d="M 118 31 H 136 V 55 H 148" fill="none" stroke="var(--p-accent)" strokeWidth="1.4" markerEnd="url(#at-ps-arr)" />
          <path d="M 118 79 H 136 V 55" fill="none" stroke="var(--p-accent)" strokeWidth="1.4" />

          <rect x="150" y="20" width="102" height="70" rx="2" fill="var(--at-surface-elevated)" stroke="var(--p-accent)" strokeWidth="1.3" />
          <text x="201" y="40" textAnchor="middle" fill="var(--p-accent)" fontSize="8" fontFamily="var(--at-font-mono)" fontWeight="700">ESP32</text>
          <text x="201" y="54" textAnchor="middle" fill="var(--at-ink-1)" fontSize="8.5" fontFamily="var(--at-font-sans)" fontWeight="600">FreeRTOS</text>
          <text x="201" y="68" textAnchor="middle" fill="var(--at-ink-3)" fontSize="7" fontFamily="var(--at-font-mono)">Acquire / Display</text>
          <text x="201" y="79" textAnchor="middle" fill="var(--at-ink-3)" fontSize="7" fontFamily="var(--at-font-mono)">Separate Tasks</text>

          <line x1="252" y1="55" x2="268" y2="55" stroke="var(--p-accent)" strokeWidth="1.4" markerEnd="url(#at-ps-arr)" />

          <rect x="270" y="20" width="60" height="70" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
          <text x="300" y="52" textAnchor="middle" fill="var(--at-ink-1)" fontSize="9.5" fontFamily="var(--at-font-mono)" fontWeight="700">OLED</text>
          <text x="300" y="66" textAnchor="middle" fill="var(--at-ink-3)" fontSize="7" fontFamily="var(--at-font-mono)">LOCAL</text>

          <rect x="10" y="110" width="320" height="44" rx="2" fill="var(--at-surface)" stroke="var(--at-border)" />
          <path
            d="M 20 134 L 68 134 Q 76 128 84 134 L 96 134 L 101 139 L 108 118 L 114 146 L 120 134 L 180 134 Q 188 128 196 134 L 208 134 L 213 139 L 220 118 L 226 146 L 232 134 L 320 134"
            fill="none"
            stroke="var(--p-accent)"
            strokeWidth="1.6"
          />
          <text x="170" y="168" textAnchor="middle" fill="var(--at-ink-3)" fontSize="7.5" fontFamily="var(--at-font-mono)">
            DOCUMENTED PROTOTYPE · ILLUSTRATIVE WAVEFORM ONLY
          </text>
        </svg>
      );

    case 'enginexus':
      return (
        <svg
          viewBox="0 0 340 176"
          className="at-project-svg"
          role="img"
          aria-label="EngiNexus greedy uncovered-skill matching from project brief and student profiles"
        >
          <defs>
            <marker id="at-en-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--p-accent)" />
            </marker>
          </defs>

          <rect x="10" y="14" width="136" height="46" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
          <text x="18" y="30" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)">BRIEF // SQLITE</text>
          <text x="18" y="46" fill="var(--at-ink-1)" fontSize="9.5" fontFamily="var(--at-font-sans)" fontWeight="600">Required Skills Set</text>

          <rect x="10" y="74" width="136" height="46" rx="2" fill="var(--at-surface)" stroke="var(--at-border-strong)" />
          <text x="18" y="90" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)">EVIDENCE // PRISMA</text>
          <text x="18" y="106" fill="var(--at-ink-1)" fontSize="9.5" fontFamily="var(--at-font-sans)" fontWeight="600">Student Profiles</text>

          <path d="M 146 37 H 165 V 67 H 179" fill="none" stroke="var(--p-accent)" strokeWidth="1.4" markerEnd="url(#at-en-arr)" />
          <path d="M 146 97 H 165 V 67" fill="none" stroke="var(--p-accent)" strokeWidth="1.4" />

          <rect x="181" y="28" width="149" height="78" rx="2" fill="var(--at-surface-elevated)" stroke="var(--p-accent)" strokeWidth="1.3" />
          <text x="255" y="48" textAnchor="middle" fill="var(--p-accent)" fontSize="8" fontFamily="var(--at-font-mono)" fontWeight="700">formProjectTeam()</text>
          <text x="255" y="65" textAnchor="middle" fill="var(--at-ink-1)" fontSize="8.5" fontFamily="var(--at-font-sans)" fontWeight="600">Score Uncovered Skills</text>
          <text x="255" y="81" textAnchor="middle" fill="var(--at-ink-3)" fontSize="7.5" fontFamily="var(--at-font-mono)">Remove Covered → Loop</text>
          <text x="255" y="95" textAnchor="middle" fill="var(--p-accent)" fontSize="7.5" fontFamily="var(--at-font-mono)">Members + Reasons JSON</text>

          <rect x="10" y="134" width="320" height="28" rx="2" fill="var(--at-surface)" stroke="var(--at-border)" />
          <text x="170" y="152" textAnchor="middle" fill="var(--at-ink-2)" fontSize="7.5" fontFamily="var(--at-font-mono)">
            RETURNS: MEMBERS · COVERAGE · CONFIDENCE · TEAM SCORE
          </text>
        </svg>
      );

    default:
      return null;
  }
}
