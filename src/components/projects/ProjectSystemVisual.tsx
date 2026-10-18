'use client';

import React from 'react';
import { Project } from '@/data/projects';
import './ProjectSystemVisual.css';

interface ProjectSystemVisualProps {
  project: Project;
}

/**
 * Image-Free System Visualizer for Engineering Atlas
 * Renders data-driven, project-specific architecture maps and state flows
 * using inline SVG and semantic CSS surfaces.
 */
export const ProjectSystemVisual: React.FC<ProjectSystemVisualProps> = ({ project }) => {
  const accentColor = 'var(--project-accent-color)';

  const renderVisual = () => {
    switch (project.id) {
      case 'splitsphere':
        return <SplitSphereVisual accentColor={accentColor} />;
      case 'rapaport':
        return <RapaportVisual accentColor={accentColor} />;
      case 'secretspeak':
        return <SecretSpeakVisual accentColor={accentColor} />;
      case 'tabster':
        return <TabsterVisual accentColor={accentColor} />;
      case 'pulsesync':
        return <PulseSyncVisual accentColor={accentColor} />;
      case 'enginexus':
        return <EnginexusVisual accentColor={accentColor} />;
      default:
        return <DefaultVisual project={project} accentColor={accentColor} />;
    }
  };

  return (
    <div
      className="atlas-system-visual"
      data-project-id={project.id}
      aria-label={`${project.title} Architectural System Diagram`}
      style={{
        '--project-accent-dark': project.accentColor || 'var(--accent-base)',
        '--project-accent-light': project.accentColorLight || 'var(--accent-base)'
      } as React.CSSProperties}
    >
      <div className="atlas-visual-chrome">
        <div className="chrome-left">
          <span className="chrome-dot" aria-hidden="true" />
          <span className="chrome-label">{project.figureLabel || `FIG. ARCHITECTURE // ${project.id.toUpperCase()}`}</span>
        </div>
        <div className="chrome-right">
          <span className="chrome-status-badge">TOPOLOGY // VERIFIED</span>
        </div>
      </div>

      <div className="atlas-visual-stage">
        {renderVisual()}
      </div>

      <div className="atlas-visual-footer">
        <span className="footer-coord">SCALE // 1:1 VECTOR MAPPING</span>
        <span className="footer-legend">PROJECTION // STRUCTURAL DIRECTED GRAPH</span>
      </div>
    </div>
  );
};

/* ==========================================================================
   1. SplitSphere: Directed Debt Graph & Greedy Minimum Cash Flow Engine
   ========================================================================== */
const SplitSphereVisual: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  return (
    <div className="visual-container splitsphere-canvas">
      <svg
        viewBox="0 0 760 360"
        className="atlas-svg"
        role="img"
        aria-label="SplitSphere directed debt graph and greedy cash flow reduction diagram"
      >
        <defs>
          {/* Muted directional arrow for raw cyclic transactions */}
          <marker
            id="arrow-raw"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor" fillOpacity="0.55" />
          </marker>

          {/* High-contrast directional arrow for active settlements */}
          <marker
            id="arrow-settle"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={accentColor} />
          </marker>

          {/* Precision Blueprint Grid */}
          <pattern id="grid-splitsphere" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.06" />
          </pattern>
        </defs>

        {/* Blueprint Grid Canvas */}
        <rect width="100%" height="100%" fill="url(#grid-splitsphere)" />

        {/* ------------------------------------------------------------------
           STAGE 01: RAW DIRECTED DEBT GRAPH (LEFT PANEL)
           Shows cyclic debt transfers among 4 participants
           ------------------------------------------------------------------ */}
        <g>
          {/* Panel Container */}
          <rect x="28" y="24" width="318" height="280" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1" />

          {/* Header Tab */}
          <rect x="28" y="24" width="210" height="22" rx="2" fill="var(--bg-base)" stroke="var(--border-subtle)" />
          <text x="40" y="39" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">01 // RAW EXPENSE GRAPH (CYCLIC)</text>
          <text x="334" y="39" fill="currentColor" fillOpacity="0.45" fontSize="8" fontFamily="var(--font-mono)" textAnchor="end">5 CYCLIC TRANSFERS</text>

          {/* RAW TRANSACTIONS: Dotted & Dashed Vectors with Precise Tangent Arrows */}

          {/* Transfer 1: Alice → Bob ($45.00) */}
          <path
            d="M 129 108 Q 187 86 244 106"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="4 3"
            strokeOpacity="0.5"
            markerEnd="url(#arrow-raw)"
          />
          <rect x="170" y="75" width="35" height="15" rx="2" fill="var(--bg-base)" stroke="var(--border-subtle)" strokeWidth="0.8" />
          <text x="187.5" y="86" fill="var(--text-primary)" fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">$45.00</text>

          {/* Transfer 2: Bob → Dana ($60.00) */}
          <path
            d="M 276 139 Q 296 177 278 212"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="4 3"
            strokeOpacity="0.5"
            markerEnd="url(#arrow-raw)"
          />
          <rect x="286" y="169" width="35" height="15" rx="2" fill="var(--bg-base)" stroke="var(--border-subtle)" strokeWidth="0.8" />
          <text x="303.5" y="180" fill="var(--text-primary)" fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">$60.00</text>

          {/* Transfer 3: Dana → Charlie ($35.00) */}
          <path
            d="M 246 244 Q 187 264 131 246"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="4 3"
            strokeOpacity="0.5"
            markerEnd="url(#arrow-raw)"
          />
          <rect x="170" y="259" width="35" height="15" rx="2" fill="var(--bg-base)" stroke="var(--border-subtle)" strokeWidth="0.8" />
          <text x="187.5" y="270" fill="var(--text-primary)" fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">$35.00</text>

          {/* Transfer 4: Charlie → Alice ($70.00) */}
          <path
            d="M 99 213 Q 79 177 97 141"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="4 3"
            strokeOpacity="0.5"
            markerEnd="url(#arrow-raw)"
          />
          <rect x="53" y="169" width="35" height="15" rx="2" fill="var(--bg-base)" stroke="var(--border-subtle)" strokeWidth="0.8" />
          <text x="70.5" y="180" fill="var(--text-primary)" fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">$70.00</text>

          {/* Transfer 5: Alice → Dana ($40.00 Cross-Transfer) */}
          <line
            x1="124"
            y1="130"
            x2="249"
            y2="221"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="4 3"
            strokeOpacity="0.5"
            markerEnd="url(#arrow-raw)"
          />
          <rect x="170" y="169" width="35" height="15" rx="2" fill="var(--bg-base)" stroke="var(--border-subtle)" strokeWidth="0.8" />
          <text x="187.5" y="180" fill="var(--text-primary)" fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">$40.00</text>

          {/* Participant Nodes (Stage 1) */}
          {/* Peer A */}
          <g transform="translate(105, 115)">
            <circle r="24" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <circle r="2.5" fill="#FB7185" />
            <text y="-6" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">PEER A</text>
            <text y="7" fill="#FB7185" fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">NET -$85</text>
            <text y="17" fill="currentColor" fillOpacity="0.45" fontSize="6.5" fontFamily="var(--font-mono)" textAnchor="middle">MAX DEBTOR</text>
          </g>

          {/* Peer B */}
          <g transform="translate(270, 115)">
            <circle r="24" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <circle r="2.5" fill={accentColor} />
            <text y="-6" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">PEER B</text>
            <text y="7" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">NET +$110</text>
            <text y="17" fill="currentColor" fillOpacity="0.45" fontSize="6.5" fontFamily="var(--font-mono)" textAnchor="middle">MAX CREDITOR</text>
          </g>

          {/* Peer C */}
          <g transform="translate(105, 237)">
            <circle r="24" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <circle r="2.5" fill="#FB7185" />
            <text y="-6" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">PEER C</text>
            <text y="7" fill="#FB7185" fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">NET -$40</text>
            <text y="17" fill="currentColor" fillOpacity="0.45" fontSize="6.5" fontFamily="var(--font-mono)" textAnchor="middle">DEBTOR</text>
          </g>

          {/* Peer D */}
          <g transform="translate(270, 237)">
            <circle r="24" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <circle r="2.5" fill={accentColor} />
            <text y="-6" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">PEER D</text>
            <text y="7" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">NET +$15</text>
            <text y="17" fill="currentColor" fillOpacity="0.45" fontSize="6.5" fontFamily="var(--font-mono)" textAnchor="middle">CREDITOR</text>
          </g>
        </g>

        {/* ------------------------------------------------------------------
           CENTER CONDUIT: minCashFlow() GREEDY SOLVER ENGINE
           ------------------------------------------------------------------ */}
        <g>
          {/* Data Flow Conduit Lines */}
          <line x1="346" y1="164" x2="357" y2="164" stroke={accentColor} strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#arrow-settle)" />
          <line x1="403" y1="164" x2="414" y2="164" stroke={accentColor} strokeWidth="1.8" markerEnd="url(#arrow-settle)" />

          {/* Solver Block */}
          <g transform="translate(380, 164)">
            <rect x="-24" y="-52" width="48" height="104" rx="4" fill="var(--bg-base)" stroke={accentColor} strokeWidth="1.4" />
            <circle cx="0" cy="-34" r="5" fill="none" stroke={accentColor} strokeWidth="1.5" />
            <circle cx="0" cy="-34" r="2" fill={accentColor} />
            <text y="-14" fill="var(--text-primary)" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">minCashFlow</text>
            <text y="-2" fill={accentColor} fontSize="7" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">SOLVER</text>
            <line x1="-16" y1="8" x2="16" y2="8" stroke="var(--border-subtle)" strokeWidth="1" />
            <text y="20" fill="currentColor" fillOpacity="0.5" fontSize="6.5" fontFamily="var(--font-mono)" textAnchor="middle">O(V+E)</text>
            <text y="30" fill="currentColor" fillOpacity="0.5" fontSize="6.5" fontFamily="var(--font-mono)" textAnchor="middle">GREEDY</text>
            <text y="40" fill={accentColor} fontSize="6.5" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">REDUCE</text>
          </g>
        </g>

        {/* ------------------------------------------------------------------
           STAGE 02: RESOLVED SETTLEMENT PLAN (RIGHT PANEL)
           Shows minimal acyclic settlements (N - 1 = 3 transactions)
           ------------------------------------------------------------------ */}
        <g>
          {/* Panel Container */}
          <rect x="414" y="24" width="318" height="280" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1" />

          {/* Header Tab */}
          <rect x="414" y="24" width="236" height="22" rx="2" fill="var(--bg-base)" stroke="var(--border-subtle)" />
          <text x="426" y="39" fill={accentColor} fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">02 // RESOLVED SETTLEMENTS (ACYCLIC)</text>
          <text x="720" y="39" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)" textAnchor="end">3 TRANSFERS (N - 1)</text>

          {/* OPTIMIZED SETTLEMENT VECTORS: Solid & High-Contrast Direct Chords */}

          {/* Settle 1: Alice → Bob ($85.00) */}
          <line
            x1="513"
            y1="115"
            x2="628"
            y2="115"
            stroke={accentColor}
            strokeWidth="2.5"
            markerEnd="url(#arrow-settle)"
          />
          <rect x="536" y="105" width="70" height="20" rx="3" fill="var(--bg-base)" stroke={accentColor} strokeWidth="1.2" />
          <text x="571" y="119" fill="var(--text-primary)" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">SETTLE $85</text>

          {/* Settle 2: Charlie → Bob ($25.00 Diagonal) */}
          <line
            x1="508"
            y1="222"
            x2="633"
            y2="130"
            stroke={accentColor}
            strokeWidth="2.2"
            markerEnd="url(#arrow-settle)"
          />
          <rect x="536" y="167" width="70" height="20" rx="3" fill="var(--bg-base)" stroke={accentColor} strokeWidth="1.2" />
          <text x="571" y="181" fill="var(--text-primary)" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">SETTLE $25</text>

          {/* Settle 3: Charlie → Dana ($15.00) */}
          <line
            x1="513"
            y1="237"
            x2="628"
            y2="237"
            stroke={accentColor}
            strokeWidth="2.2"
            markerEnd="url(#arrow-settle)"
          />
          <rect x="536" y="227" width="70" height="20" rx="3" fill="var(--bg-base)" stroke={accentColor} strokeWidth="1.2" />
          <text x="571" y="241" fill="var(--text-primary)" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">SETTLE $15</text>

          {/* Participant Nodes (Stage 2) */}
          {/* Peer A */}
          <g transform="translate(489, 115)">
            <circle r="24" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <circle r="2.5" fill="#FB7185" />
            <text y="-6" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">PEER A</text>
            <text y="7" fill="#FB7185" fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">NET -$85</text>
            <text y="17" fill="currentColor" fillOpacity="0.45" fontSize="6.5" fontFamily="var(--font-mono)" textAnchor="middle">DEBTOR</text>
          </g>

          {/* Peer B */}
          <g transform="translate(654, 115)">
            <circle r="25" fill="var(--bg-base)" stroke={accentColor} strokeWidth="2" />
            <circle r="3" fill={accentColor} />
            <text y="-7" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">PEER B</text>
            <text y="7" fill={accentColor} fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">NET +$110</text>
            <text y="18" fill="currentColor" fillOpacity="0.45" fontSize="6.5" fontFamily="var(--font-mono)" textAnchor="middle">MAX CREDITOR</text>
          </g>

          {/* Peer C */}
          <g transform="translate(489, 237)">
            <circle r="24" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <circle r="2.5" fill="#FB7185" />
            <text y="-6" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">PEER C</text>
            <text y="7" fill="#FB7185" fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">NET -$40</text>
            <text y="17" fill="currentColor" fillOpacity="0.45" fontSize="6.5" fontFamily="var(--font-mono)" textAnchor="middle">DEBTOR</text>
          </g>

          {/* Peer D */}
          <g transform="translate(654, 237)">
            <circle r="24" fill="var(--bg-base)" stroke={accentColor} strokeWidth="1.5" />
            <circle r="2.5" fill={accentColor} />
            <text y="-6" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">PEER D</text>
            <text y="7" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">NET +$15</text>
            <text y="17" fill="currentColor" fillOpacity="0.45" fontSize="6.5" fontFamily="var(--font-mono)" textAnchor="middle">CREDITOR</text>
          </g>
        </g>

        {/* Telemetry Legend */}
        <g transform="translate(36, 335)">
          <circle cx="0" cy="0" r="3" fill="#FB7185" />
          <text x="8" y="3" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)">RAW GRAPH: 5 CYCLIC TRANSFERS</text>
          <circle cx="240" cy="0" r="3" fill={accentColor} />
          <text x="248" y="3" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)">OPTIMIZED: 3 DIRECT SETTLEMENTS (N - 1)</text>
          <text x="540" y="3" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)">BALANCE CONSERVATION: ΣΔ = $0.00</text>
        </g>
      </svg>
    </div>
  );
};

/* ==========================================================================
   2. Rapaport Calculator: 2D Pricing Matrix & Coordinate Lookup Pipeline
   ========================================================================== */
const RapaportVisual: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  return (
    <div className="visual-container rapaport-canvas">
      <svg
        viewBox="0 0 760 360"
        className="atlas-svg"
        role="img"
        aria-label="Rapaport pricing matrix grid and ingestion pipeline"
      >
        <defs>
          <marker id="arrow-pipeline" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={accentColor} />
          </marker>
        </defs>

        {/* SECTION 1: 2D PRICING MATRIX GRID (Left) */}
        <g transform="translate(40, 40)">
          <rect width="360" height="220" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1" />
          <text x="14" y="22" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">CARAT / CLARITY MATRIX // 2D INDEX</text>
          <text x="345" y="22" fill="currentColor" fillOpacity="0.4" fontSize="9" fontFamily="var(--font-mono)" textAnchor="end">POSTGRES TABLE</text>

          {/* Matrix Columns (Color Grades) */}
          <g transform="translate(70, 40)">
            <text x="25" y="0" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">D</text>
            <text x="85" y="0" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">E</text>
            <text x="145" y="0" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">F</text>
            <text x="205" y="0" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">G</text>
            <text x="265" y="0" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">H</text>
          </g>

          {/* Matrix Rows (Clarity Grades & Values) */}
          {/* Row 1: IF */}
          <g transform="translate(15, 65)">
            <text x="15" y="16" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">IF</text>
            {/* Active Cell (D, IF) with CAD crosshair */}
            <rect x="55" y="0" width="55" height="26" fill="var(--bg-surface-elevated)" stroke={accentColor} strokeWidth="1.5" />
            <text x="82" y="17" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">14.2k</text>
            <line x1="82" y1="-4" x2="82" y2="30" stroke={accentColor} strokeWidth="0.75" strokeDasharray="2 2" />

            <rect x="115" y="0" width="55" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="142" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">12.8k</text>

            <rect x="175" y="0" width="55" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="202" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">11.4k</text>

            <rect x="235" y="0" width="55" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="262" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">10.1k</text>

            <rect x="295" y="0" width="45" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="317" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">8.9k</text>
          </g>

          {/* Row 2: VVS1 */}
          <g transform="translate(15, 100)">
            <text x="15" y="16" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">VVS1</text>
            <rect x="55" y="0" width="55" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="82" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">12.5k</text>
            <rect x="115" y="0" width="55" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="142" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">11.2k</text>
            <rect x="175" y="0" width="55" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="202" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">10.0k</text>
            <rect x="235" y="0" width="55" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="262" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">8.9k</text>
            <rect x="295" y="0" width="45" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="317" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">7.8k</text>
          </g>

          {/* Row 3: VS1 */}
          <g transform="translate(15, 135)">
            <text x="15" y="16" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">VS1</text>
            <rect x="55" y="0" width="55" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="82" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">10.8k</text>
            <rect x="115" y="0" width="55" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="142" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">9.7k</text>
            <rect x="175" y="0" width="55" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="202" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">8.8k</text>
            <rect x="235" y="0" width="55" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="262" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">7.9k</text>
            <rect x="295" y="0" width="45" height="26" fill="none" stroke="var(--border-subtle)" strokeWidth="0.75" />
            <text x="317" y="17" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">6.9k</text>
          </g>

          {/* Carat Bracket Tag */}
          <rect x="14" y="180" width="130" height="24" rx="2" fill="var(--bg-base)" stroke="var(--border-subtle)" />
          <text x="22" y="196" fill={accentColor} fontSize="9" fontFamily="var(--font-mono)" fontWeight="600">BRACKET: 1.00–1.49 CT</text>
        </g>

        {/* SECTION 2: PARSER & QUERY PIPELINE (Right) */}
        <g transform="translate(430, 40)">
          <rect width="290" height="220" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1" />
          <text x="14" y="22" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">INGESTION & VALUATION FLOW</text>

          {/* Step 1 */}
          <g transform="translate(14, 45)">
            <rect width="260" height="32" rx="2" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
            <text x="12" y="20" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600">01 // EXCEL 2D WORKBOOK</text>
            <text x="248" y="20" fill="currentColor" fillOpacity="0.4" fontSize="9" fontFamily="var(--font-mono)" textAnchor="end">RAW SHEET</text>
          </g>

          <line x1="144" y1="77" x2="144" y2="92" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-pipeline)" />

          {/* Step 2 */}
          <g transform="translate(14, 95)">
            <rect width="260" height="32" rx="2" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" />
            <text x="12" y="20" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600">02 // ZOD COORDINATE SANITIZER</text>
            <text x="248" y="20" fill={accentColor} fontSize="9" fontFamily="var(--font-mono)" textAnchor="end">VERIFIED</text>
          </g>

          <line x1="144" y1="127" x2="144" y2="142" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-pipeline)" />

          {/* Step 3 */}
          <g transform="translate(14, 145)">
            <rect width="260" height="42" rx="2" fill="var(--bg-base)" stroke={accentColor} strokeWidth="1.2" />
            <text x="12" y="18" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">03 // TANSTACK VALUATION QUERY</text>
            <text x="12" y="32" fill={accentColor} fontSize="8.5" fontFamily="var(--font-mono)">RATE: $14,200 × CARAT × (1 - DISC%)</text>
          </g>
        </g>

        {/* Telemetry Footer Row */}
        <g transform="translate(50, 310)">
          <text x="0" y="0" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">COORDINATE LOOKUP LATENCY: &lt; 1ms</text>
          <text x="260" y="0" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">ATOMIC BATCH PRISMA ROLLBACK ON ERROR</text>
          <text x="560" y="0" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">INDEXED POSTGRES ENGINE</text>
        </g>
      </svg>
    </div>
  );
};

/* ==========================================================================
   3. SecretSpeak: Deterministic Procedural Language Studio
   ========================================================================== */
const SecretSpeakVisual: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  return (
    <div className="visual-container secretspeak-canvas">
      <svg
        viewBox="0 0 760 360"
        className="atlas-svg"
        role="img"
        aria-label="SecretSpeak procedural token-to-symbol lattice diagram"
      >
        <defs>
          <marker id="arrow-symbol" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={accentColor} />
          </marker>
        </defs>

        {/* Top Tier: Source Tokens */}
        <g transform="translate(60, 40)">
          <text x="0" y="-12" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">REGISTER 01 // NORMALIZED INPUT TOKENS</text>

          <g transform="translate(0, 0)">
            <rect width="180" height="40" rx="2" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="14" y="24" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">TOKEN_01: &quot;KERNEL&quot;</text>
          </g>

          <g transform="translate(230, 0)">
            <rect width="180" height="40" rx="2" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="14" y="24" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">TOKEN_02: &quot;BUFFER&quot;</text>
          </g>

          <g transform="translate(460, 0)">
            <rect width="180" height="40" rx="2" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="14" y="24" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">TOKEN_03: &quot;SYNTAX&quot;</text>
          </g>
        </g>

        {/* Inter-tier Vector Lines */}
        <line x1="150" y1="80" x2="190" y2="150" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-symbol)" />
        <line x1="380" y1="80" x2="380" y2="150" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-symbol)" />
        <line x1="610" y1="80" x2="570" y2="150" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-symbol)" />

        {/* Center: Seeded Transformation Matrix */}
        <g transform="translate(160, 150)">
          <rect width="440" height="60" rx="3" fill="var(--bg-base)" stroke={accentColor} strokeWidth="1.5" />
          <text x="220" y="26" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">
            DETERMINISTIC PROCEDURAL MAPPING ENGINE
          </text>
          <text x="220" y="44" fill={accentColor} fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">
            POSTGRESQL SEED MATRIX // BIJECTIVE 1:1 SYMBOL BINDING
          </text>
        </g>

        {/* Downward Reversibility Vectors */}
        <line x1="220" y1="210" x2="150" y2="260" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-symbol)" />
        <line x1="380" y1="210" x2="380" y2="260" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-symbol)" />
        <line x1="540" y1="210" x2="610" y2="260" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-symbol)" />

        {/* Bottom Tier: Structured Procedural Glyphs */}
        <g transform="translate(60, 260)">
          <text x="0" y="55" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">
            REGISTER 02 // LOSSLESS SYMBOLIC EMISSION (BIDIRECTIONAL DECODE VERIFIED)
          </text>

          <g transform="translate(0, 0)">
            <rect width="180" height="40" rx="2" fill="var(--bg-surface-elevated)" stroke={accentColor} strokeWidth="1" />
            <text x="14" y="24" fill={accentColor} fontSize="12" fontFamily="var(--font-mono)" fontWeight="700">⟠-92 // [KRNL_Ω]</text>
          </g>

          <g transform="translate(230, 0)">
            <rect width="180" height="40" rx="2" fill="var(--bg-surface-elevated)" stroke={accentColor} strokeWidth="1" />
            <text x="14" y="24" fill={accentColor} fontSize="12" fontFamily="var(--font-mono)" fontWeight="700">⎊-04 // [BFFR_Ψ]</text>
          </g>

          <g transform="translate(460, 0)">
            <rect width="180" height="40" rx="2" fill="var(--bg-surface-elevated)" stroke={accentColor} strokeWidth="1" />
            <text x="14" y="24" fill={accentColor} fontSize="12" fontFamily="var(--font-mono)" fontWeight="700">⍟-61 // [SYNT_Δ]</text>
          </g>
        </g>

        {/* Verification Invariant Note */}
        <g transform="translate(60, 340)">
          <text x="0" y="0" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)">
            DISCLAIMER: PROCEDURAL GENERATION LAB // NON-CRYPTOGRAPHIC LOSSLESS SYNTAX EXPERIMENT
          </text>
        </g>
      </svg>
    </div>
  );
};

/* ==========================================================================
   4. Tabster: Asynchronous Commerce Order State Machine
   ========================================================================== */
const TabsterVisual: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  return (
    <div className="visual-container tabster-canvas">
      <svg
        viewBox="0 0 760 360"
        className="atlas-svg"
        role="img"
        aria-label="Tabster asynchronous commerce state machine flowchart"
      >
        <defs>
          <marker id="arrow-tabster" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={accentColor} />
          </marker>
        </defs>

        {/* Linear State Progression */}
        {/* State 1: CART_LOCK */}
        <g transform="translate(40, 110)">
          <rect width="140" height="85" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1.2" />
          <text x="12" y="22" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)">STAGE 01</text>
          <text x="12" y="42" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">CART_LOCK</text>
          <text x="12" y="60" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">Provisional hold</text>
          <text x="12" y="72" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)">Stock TTL: 15 min</text>
        </g>

        <line x1="180" y1="152" x2="220" y2="152" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-tabster)" />

        {/* State 2: PAYMENT_INTENT */}
        <g transform="translate(220, 110)">
          <rect width="150" height="85" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1.2" />
          <text x="12" y="22" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)">STAGE 02</text>
          <text x="12" y="42" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">PAYMENT_INTENT</text>
          <text x="12" y="60" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">Stripe client secret</text>
          <text x="12" y="72" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">Coupon deducted</text>
        </g>

        <line x1="370" y1="152" x2="410" y2="152" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-tabster)" />

        {/* State 3: WEBHOOK_HMAC */}
        <g transform="translate(410, 110)">
          <rect width="145" height="85" rx="3" fill="var(--bg-surface-elevated)" stroke={accentColor} strokeWidth="1.5" />
          <text x="12" y="22" fill={accentColor} fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600">CRITICAL GATE</text>
          <text x="12" y="42" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">WEBHOOK_HMAC</text>
          <text x="12" y="60" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">Signed signature</text>
          <text x="12" y="72" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)">payment.succeeded</text>
        </g>

        <line x1="555" y1="152" x2="595" y2="152" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-tabster)" />

        {/* State 4: ORDER_FULFILLED */}
        <g transform="translate(595, 110)">
          <rect width="130" height="85" rx="3" fill="var(--bg-surface)" stroke={accentColor} strokeWidth="1.2" />
          <text x="12" y="22" fill={accentColor} fontSize="8.5" fontFamily="var(--font-mono)">FINAL STATE</text>
          <text x="12" y="42" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">FULFILLED</text>
          <text x="12" y="60" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">Stock committed</text>
          <text x="12" y="72" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">Invoice recorded</text>
        </g>

        {/* Rollback Branch on Timeout/Failure */}
        <path d="M 295 195 L 295 240 L 110 240 L 110 195" fill="none" stroke="#FB7185" strokeWidth="1.2" strokeDasharray="4 4" />
        <rect x="150" y="230" width="105" height="20" rx="2" fill="var(--bg-base)" stroke="#FB7185" strokeWidth="0.75" />
        <text x="202" y="244" fill="#FB7185" fontSize="8" fontFamily="var(--font-mono)" textAnchor="middle">ROLLBACK // RELEASE LOCK</text>

        {/* Telemetry Footer */}
        <g transform="translate(50, 310)">
          <text x="0" y="0" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">CONCURRENCY GUARD: DEFERRED STOCK DECREMENT PREVENTS OVERSOLD INVENTORY</text>
          <text x="560" y="0" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">STRIPE WEBHOOK HMAC-SHA256</text>
        </g>
      </svg>
    </div>
  );
};

/* ==========================================================================
   5. PulseSync: Dual-Core FreeRTOS Telemetry Flow
   ========================================================================== */
const PulseSyncVisual: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  return (
    <div className="visual-container pulsesync-canvas">
      <svg
        viewBox="0 0 760 360"
        className="atlas-svg"
        role="img"
        aria-label="PulseSync dual-core FreeRTOS task pinning and telemetry oscilloscope trace"
      >
        <defs>
          <marker id="arrow-rtos" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill={accentColor} />
          </marker>
        </defs>

        {/* LANE A: ESP32 CORE 0 (ADC INTERRUPT SAMPLING) */}
        <g>
          {/* Lane Container */}
          <rect x="30" y="24" width="700" height="114" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1" />
          
          {/* Header Tab */}
          <rect x="30" y="24" width="180" height="22" rx="2" fill="var(--bg-base)" stroke="var(--border-subtle)" />
          <text x="42" y="39" fill={accentColor} fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">CORE 0 // SENSOR ACQUISITION</text>
          <text x="715" y="39" fill="currentColor" fillOpacity="0.45" fontSize="8" fontFamily="var(--font-mono)" textAnchor="end">PRIORITY: HIGH (250 Hz RTOS ISR)</text>

          {/* Processing Card 1: Sensors */}
          <g transform="translate(46, 54)">
            <rect width="142" height="68" rx="3" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" strokeWidth="1" />
            <text x="12" y="20" fill="var(--text-primary)" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">MAX30102 &amp; AD8232</text>
            <text x="12" y="36" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">Analog ECG + I2C PPG</text>
            <text x="12" y="52" fill={accentColor} fontSize="7.5" fontFamily="var(--font-mono)">RAW VOLTAGE INGRESS</text>
          </g>

          <line x1="188" y1="88" x2="214" y2="88" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-rtos)" />

          {/* Processing Card 2: ADC Interrupt */}
          <g transform="translate(216, 54)">
            <rect width="142" height="68" rx="3" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" strokeWidth="1" />
            <text x="12" y="20" fill="var(--text-primary)" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">ADC ISR SAMPLER</text>
            <text x="12" y="36" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">250 Hz Continuous ISR</text>
            <text x="12" y="52" fill={accentColor} fontSize="7.5" fontFamily="var(--font-mono)">Δt = 4.0ms DETERMINISTIC</text>
          </g>

          <line x1="358" y1="88" x2="384" y2="88" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-rtos)" />

          {/* Processing Card 3: Filter & Ring Buffer */}
          <g transform="translate(386, 54)">
            <rect width="142" height="68" rx="3" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" strokeWidth="1" />
            <text x="12" y="20" fill="var(--text-primary)" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">RING BUFFER &amp; FIR</text>
            <text x="12" y="36" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">Moving-Avg Digital Filter</text>
            <text x="12" y="52" fill="currentColor" fillOpacity="0.4" fontSize="7.5" fontFamily="var(--font-mono)">LOCKLESS CIRCULAR BUFFER</text>
          </g>

          <line x1="528" y1="88" x2="554" y2="88" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-rtos)" />

          {/* Processing Card 4: FreeRTOS Queue Push */}
          <g transform="translate(556, 54)">
            <rect width="142" height="68" rx="3" fill="var(--bg-base)" stroke={accentColor} strokeWidth="1.2" />
            <text x="12" y="20" fill={accentColor} fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">xQueueSend()</text>
            <text x="12" y="36" fill="var(--text-primary)" fontSize="8" fontFamily="var(--font-mono)">FreeRTOS FIFO Push</text>
            <text x="12" y="52" fill="currentColor" fillOpacity="0.5" fontSize="7.5" fontFamily="var(--font-mono)">THREAD-SAFE IPC BRIDGE</text>
          </g>
        </g>

        {/* INTER-CORE IPC BRIDGE CONNECTOR */}
        <line x1="627" y1="138" x2="627" y2="188" stroke={accentColor} strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#arrow-rtos)" />
        <rect x="557" y="152" width="140" height="22" rx="3" fill="var(--bg-base)" stroke={accentColor} strokeWidth="1" />
        <text x="627" y="167" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">FREERTOS IPC QUEUE</text>

        {/* LANE B: ESP32 CORE 1 (TELEMETRY & DISPLAY) */}
        <g>
          {/* Lane Container */}
          <rect x="30" y="194" width="700" height="120" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1" />
          
          {/* Header Tab */}
          <rect x="30" y="194" width="200" height="22" rx="2" fill="var(--bg-base)" stroke="var(--border-subtle)" />
          <text x="42" y="209" fill="var(--text-primary)" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">CORE 1 // DISPLAY &amp; TELEMETRY</text>
          <text x="715" y="209" fill="currentColor" fillOpacity="0.45" fontSize="8" fontFamily="var(--font-mono)" textAnchor="end">ISOLATED FROM ADC JITTER</text>

          {/* Module 1: Oscilloscope ECG Cardiac Spline Trace */}
          <g transform="translate(46, 226)">
            <rect width="325" height="76" rx="3" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" strokeWidth="1" />
            <text x="10" y="15" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)" fontWeight="700">SSD1306 OLED BUFFER // ECG TRACE</text>
            <text x="315" y="15" fill="currentColor" fillOpacity="0.4" fontSize="7" fontFamily="var(--font-mono)" textAnchor="end">128 × 64 PIXEL ROLLING BUFFER</text>
            
            {/* Scope Display Screen */}
            <rect x="8" y="22" width="309" height="46" rx="2" fill="var(--bg-base)" stroke="var(--border-subtle)" strokeWidth="0.8" />
            <line x1="8" y1="45" x2="317" y2="45" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" strokeOpacity="0.15" />
            
            {/* Cardiac ECG Spline (P-Q-R-S-T wave) cleanly placed between y=28 and y=60 */}
            <path
              d="M 12 45 L 35 45 Q 42 41 49 45 L 60 45 L 64 49 L 71 28 L 77 60 L 82 45 L 98 45 Q 106 40 114 45 L 145 45 Q 152 41 159 45 L 170 45 L 174 49 L 181 28 L 187 60 L 192 45 L 208 45 Q 216 40 224 45 L 255 45 Q 262 41 269 45 L 280 45 L 284 49 L 291 28 L 297 60 L 302 45 L 313 45"
              fill="none"
              stroke={accentColor}
              strokeWidth="1.8"
            />
          </g>

          <line x1="385" y1="264" x2="373" y2="264" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-rtos)" />

          {/* Module 2: Serial Telemetry Stream */}
          <g transform="translate(385, 226)">
            <rect width="155" height="76" rx="3" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" strokeWidth="1" />
            <text x="12" y="20" fill="var(--text-primary)" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">SERIAL &amp; BLUETOOTH</text>
            <text x="12" y="38" fill="currentColor" fillOpacity="0.55" fontSize="8" fontFamily="var(--font-mono)">115200 Baud UART Stream</text>
            <text x="12" y="52" fill={accentColor} fontSize="7.5" fontFamily="var(--font-mono)">JITTER-FREE: 0% LOSS</text>
            <text x="12" y="66" fill="currentColor" fillOpacity="0.4" fontSize="7" fontFamily="var(--font-mono)">STREAM LATENCY: &lt; 2ms</text>
          </g>

          <line x1="556" y1="264" x2="542" y2="264" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-rtos)" />

          {/* Module 3: Queue Receiver Dequeue Task */}
          <g transform="translate(556, 226)">
            <rect width="142" height="76" rx="3" fill="var(--bg-base)" stroke={accentColor} strokeWidth="1.2" />
            <text x="12" y="20" fill={accentColor} fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">xQueueReceive()</text>
            <text x="12" y="38" fill="var(--text-primary)" fontSize="8" fontFamily="var(--font-mono)">Async Sample Dequeue</text>
            <text x="12" y="52" fill="currentColor" fillOpacity="0.5" fontSize="7.5" fontFamily="var(--font-mono)">ZERO-COPY HANDOFF</text>
            <text x="12" y="66" fill={accentColor} fontSize="7" fontFamily="var(--font-mono)">NON-BLOCKING WORKER</text>
          </g>
        </g>

        {/* Telemetry Footer */}
        <g transform="translate(46, 340)">
          <text x="0" y="0" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)">SMP TASK PINNING: xTaskCreatePinnedToCore()</text>
          <text x="334" y="0" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)" textAnchor="middle">CORE 0: SAMPLING ISR // CORE 1: DISPLAY &amp; COMM</text>
          <text x="669" y="0" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)" textAnchor="end">SENSOR TELEMETRY PROTOTYPE</text>
        </g>
      </svg>
    </div>
  );
};

/* ==========================================================================
   6. EngiNexus: 15-Model Relational Campus Ontology & Matchmaking Graph
   ========================================================================== */
const EnginexusVisual: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  return (
    <div className="visual-container enginexus-canvas">
      <svg
        viewBox="0 0 760 360"
        className="atlas-svg"
        role="img"
        aria-label="EngiNexus 15-model relational database campus ontology diagram"
      >
        <defs>
          <marker id="arrow-rel" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={accentColor} />
          </marker>
        </defs>

        {/* Central Core: Prisma 15-Model Relational Core */}
        <g transform="translate(380, 170)">
          <rect x="-110" y="-35" width="220" height="70" rx="4" fill="var(--bg-base)" stroke={accentColor} strokeWidth="2" />
          <text y="-14" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">PRISMA RELATIONAL CORE</text>
          <text y="4" fill={accentColor} fontSize="9" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">15-MODEL POSTGRESQL SCHEMA</text>
          <text y="20" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)" textAnchor="middle">COMPOSITE JUNCTION INDEXES</text>
        </g>

        {/* Satellite Node 1: Students & Skills (Top Left) */}
        <line x1="170" y1="85" x2="280" y2="145" stroke={accentColor} strokeWidth="1.2" strokeDasharray="4 2" />
        <g transform="translate(60, 45)">
          <rect width="180" height="60" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1" />
          <text x="12" y="20" fill="var(--text-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700">STUDENT_PROFILES</text>
          <text x="12" y="36" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">Skill Taxonomies & Ratings</text>
          <text x="12" y="48" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)">Department Affiliation</text>
        </g>

        {/* Satellite Node 2: Multi-disciplinary Projects (Top Right) */}
        <line x1="590" y1="85" x2="480" y2="145" stroke={accentColor} strokeWidth="1.2" strokeDasharray="4 2" />
        <g transform="translate(520, 45)">
          <rect width="180" height="60" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1" />
          <text x="12" y="20" fill="var(--text-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700">RESEARCH_PROJECTS</text>
          <text x="12" y="36" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">SIH Hackathon Teams</text>
          <text x="12" y="48" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)">Required Capability Vectors</text>
        </g>

        {/* Satellite Node 3: Laboratories (Bottom Left) */}
        <line x1="170" y1="260" x2="280" y2="195" stroke={accentColor} strokeWidth="1.2" strokeDasharray="4 2" />
        <g transform="translate(60, 230)">
          <rect width="180" height="60" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1" />
          <text x="12" y="20" fill="var(--text-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700">LAB_FACILITIES</text>
          <text x="12" y="36" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">Department Testing Labs</text>
          <text x="12" y="48" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)">Access Schedules & Hours</text>
        </g>

        {/* Satellite Node 4: Equipment & Inventory (Bottom Right) */}
        <line x1="590" y1="260" x2="480" y2="195" stroke={accentColor} strokeWidth="1.2" strokeDasharray="4 2" />
        <g transform="translate(520, 230)">
          <rect width="180" height="60" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1" />
          <text x="12" y="20" fill="var(--text-primary)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700">EQUIPMENT_INVENTORY</text>
          <text x="12" y="36" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="var(--font-mono)">Specialized Hardware Rigs</text>
          <text x="12" y="48" fill={accentColor} fontSize="8" fontFamily="var(--font-mono)">Calibration & Booking Logs</text>
        </g>

        {/* Telemetry Footer */}
        <g transform="translate(50, 335)">
          <text x="0" y="0" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)">ONTOLOGY COVERAGE: 15 RELATIONAL PRISMA MODELS</text>
          <text x="350" y="0" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono)">MATCHMAKING ALGORITHM: COMPOSITE UNIQUE KEYS</text>
        </g>
      </svg>
    </div>
  );
};

/* ==========================================================================
   Default Generic Visual Fallback (Self-contained, image-free)
   ========================================================================== */
const DefaultVisual: React.FC<{ project: Project; accentColor: string }> = ({ project, accentColor }) => {
  return (
    <div className="visual-container default-canvas">
      <svg viewBox="0 0 760 360" className="atlas-svg" role="img" aria-label="System topology diagram">
        <rect width="100%" height="100%" fill="none" stroke="var(--border-subtle)" strokeDasharray="4 4" />
        <text x="380" y="170" fill="var(--text-primary)" fontSize="14" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">
          {`${project.title.toUpperCase()} // TOPOLOGY`}
        </text>
        <text x="380" y="195" fill={accentColor} fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle">
          {project.category.toUpperCase()}
        </text>
      </svg>
    </div>
  );
};
