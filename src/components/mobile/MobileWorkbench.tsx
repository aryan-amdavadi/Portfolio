'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { getWorkbenchData } from '@/data/workbench';
import type { Project } from '@/data/projects';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type WorkbenchTab = 'topology' | 'flow' | 'decisions';

const ROW_HEIGHT = 92;
const ROW_GAP = 10;
const ROW_STRIDE = ROW_HEIGHT + ROW_GAP;

export function MobileWorkbench({ project }: { project: Project }) {
  const data = getWorkbenchData(project.id);
  const uid = useId();
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('topology');
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const flowCount = data?.flowSteps.length ?? 0;

  useEffect(() => {
    if (!isPlaying || flowCount === 0 || activeTab !== 'flow') return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= flowCount - 1) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPlaying, flowCount, activeTab]);

  if (!data || !data.nodes.length) return null;

  const { nodes, edges, flowSteps, decisions } = data;
  const node = nodes[selected] || nodes[0];
  const nodeIndex = (id: string) => nodes.findIndex((item) => item.id === id);

  const relatedEdges = edges.filter(
    (edge) => edge.source === node.id || edge.target === node.id
  );
  const connectedIds = new Set(
    relatedEdges.flatMap((edge) => [edge.source, edge.target])
  );

  const activeStep = flowSteps[stepIndex] || flowSteps[0];
  const svgHeight = nodes.length * ROW_STRIDE - ROW_GAP;

  function chooseNode(index: number, focusNode = false) {
    setSelected(index);
    setExpanded(true);
    if (focusNode) {
      nodeRefs.current[index]?.focus();
    }
  }

  function handleNodeKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      chooseNode((idx + 1) % nodes.length, true);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      chooseNode((idx - 1 + nodes.length) % nodes.length, true);
    }
  }

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const order: WorkbenchTab[] = ['topology', 'flow', 'decisions'];
    const pos = order.indexOf(activeTab);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setIsPlaying(false);
      setActiveTab(order[(pos + 1) % order.length]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setIsPlaying(false);
      setActiveTab(order[(pos - 1 + order.length) % order.length]);
    }
  }

  const accentStyle = {
    '--p-accent-dark': project.accentColor || 'var(--at-accent)',
    '--p-accent-light': project.accentColorLight || 'var(--at-accent)',
  } as React.CSSProperties;

  return (
    <section
      className="at-wb"
      data-project={project.id}
      style={accentStyle}
      aria-label={`${project.title} engineering workbench`}
    >
      <header className="at-wb-header">
        <div className="at-wb-eyebrow-row">
          <span className="at-wb-badge">
            <span className="at-status-pip" aria-hidden="true" />
            <span>{project.title.toUpperCase()} {'//'} WORKBENCH</span>
          </span>
          <span className="at-wb-telemetry">
            0{nodes.length} UNITS · 0{flowSteps.length} STEPS
          </span>
        </div>

        <h3 className="at-wb-title">{data.systemTitle}</h3>
        <p className="at-wb-sub">{data.subsystem}</p>
      </header>

      {data.verifiedScopeNote && (
        <div className="at-wb-scope" role="note">
          <strong className="atelier-micro">SCOPE SPECIFICATION {'//'} </strong>
          <span>{data.verifiedScopeNote}</span>
        </div>
      )}

      {/* Mode Switcher */}
      <div
        className="at-wb-tabs"
        role="tablist"
        aria-label="Workbench inspection modes"
        onKeyDown={handleTabKeyDown}
      >
        <button
          type="button"
          role="tab"
          id={`${uid}-tab-topology`}
          aria-selected={activeTab === 'topology'}
          aria-controls={`${uid}-panel-topology`}
          className="at-wb-tab"
          onClick={() => {
            setIsPlaying(false);
            setActiveTab('topology');
          }}
        >
          <span className="at-wb-tab-num">01</span>
          <span>Topology</span>
        </button>

        <button
          type="button"
          role="tab"
          id={`${uid}-tab-flow`}
          aria-selected={activeTab === 'flow'}
          aria-controls={`${uid}-panel-flow`}
          className="at-wb-tab"
          onClick={() => setActiveTab('flow')}
        >
          <span className="at-wb-tab-num">02</span>
          <span>Execution</span>
        </button>

        <button
          type="button"
          role="tab"
          id={`${uid}-tab-decisions`}
          aria-selected={activeTab === 'decisions'}
          aria-controls={`${uid}-panel-decisions`}
          className="at-wb-tab"
          onClick={() => {
            setIsPlaying(false);
            setActiveTab('decisions');
          }}
        >
          <span className="at-wb-tab-num">03</span>
          <span>Decisions</span>
        </button>
      </div>

      {/* PANEL 01: TOPOLOGY */}
      {activeTab === 'topology' && (
        <div
          id={`${uid}-panel-topology`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-topology`}
          className="at-stack"
        >
          <div className="at-wb-stage at-grid-field">
            <div className="at-wb-stage-meta">
              <span className="atelier-micro">DIRECTED ARCHITECTURE</span>
              <span className="atelier-micro">TAP NODE TO INSPECT</span>
            </div>

            <div className="at-wb-topology">
              <svg
                width="56"
                height={svgHeight}
                viewBox={`0 0 56 ${svgHeight}`}
                className="at-wb-rail-svg"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id={`${uid}-arr-dim`}
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto"
                  >
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--at-border-strong)" />
                  </marker>
                  <marker
                    id={`${uid}-arr-active`}
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="5.5"
                    markerHeight="5.5"
                    orient="auto"
                  >
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--wb-accent)" />
                  </marker>
                </defs>

                {edges.map((edge, i) => {
                  const fromIdx = nodeIndex(edge.source);
                  const toIdx = nodeIndex(edge.target);
                  if (fromIdx < 0 || toIdx < 0) return null;

                  const y1 = fromIdx * ROW_STRIDE + ROW_HEIGHT / 2;
                  const y2 = toIdx * ROW_STRIDE + ROW_HEIGHT / 2;
                  const lane = 40 - (i % 3) * 13;
                  const pathD = `M 56 ${y1} H ${lane} V ${y2} H 52`;
                  const isActive = relatedEdges.some((item) => item.id === edge.id);

                  return (
                    <g key={edge.id}>
                      <path
                        d={pathD}
                        className="at-wb-edge-base"
                        data-dimmed={!isActive}
                        markerEnd={`url(#${uid}-${isActive ? 'arr-active' : 'arr-dim'})`}
                      />
                      {isActive && (
                        <>
                          <path
                            d={pathD}
                            className="at-wb-edge-active"
                            markerEnd={`url(#${uid}-arr-active)`}
                          />
                          {!reducedMotion && (
                            <circle r="2.8" fill="var(--wb-accent)">
                              <animateMotion path={pathD} dur="2s" repeatCount="indefinite" />
                            </circle>
                          )}
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>

              <div className="at-wb-nodes" role="group" aria-label="Architecture nodes">
                {nodes.map((item, i) => {
                  const isSelected = selected === i;
                  const isConnected = connectedIds.has(item.id);
                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        nodeRefs.current[i] = el;
                      }}
                      type="button"
                      className="at-wb-node-btn"
                      aria-pressed={isSelected}
                      data-connected={isConnected && !isSelected}
                      data-dimmed={!isConnected}
                      onClick={() => chooseNode(i)}
                      onKeyDown={(e) => handleNodeKeyDown(e, i)}
                    >
                      <span className="at-wb-node-port" aria-hidden="true" />
                      <div className="at-wb-node-top">
                        <span className="at-wb-node-cat">[{item.category}]</span>
                        <span className="at-wb-node-index">
                          {isSelected ? 'ACTIVE' : String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <span className="at-wb-node-title">{item.label}</span>
                      {item.tech && <span className="at-wb-node-tech">{item.tech}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="at-wb-controls-row">
            <button
              type="button"
              className="at-wb-step-btn"
              aria-label="Previous node"
              disabled={selected === 0}
              onClick={() => chooseNode(selected - 1)}
            >
              ← Prev
            </button>
            <span className="atelier-micro">
              NODE 0{selected + 1} OF 0{nodes.length}
            </span>
            <button
              type="button"
              className="at-wb-step-btn"
              aria-label="Next node"
              disabled={selected === nodes.length - 1}
              onClick={() => chooseNode(selected + 1)}
            >
              Next →
            </button>
          </div>

          <button
            type="button"
            className="at-wb-disclose-btn"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            <span>{expanded ? 'Hide node details' : 'Show node details'}</span>
            <span aria-hidden="true">{expanded ? '−' : '+'}</span>
          </button>

          {expanded && (
            <div className="at-wb-inspector" aria-live="polite">
              <div className="at-wb-inspector-head">
                <div className="at-stack" style={{ gap: '0.2rem' }}>
                  <span className="at-wb-node-cat">
                    {node.category} {'//'} {node.stage.toUpperCase()}
                  </span>
                  <h4 className="at-wb-inspector-title">{node.label}</h4>
                </div>
                {node.tech && <span className="at-tech-chip">{node.tech}</span>}
              </div>

              <p className="atelier-prose">{node.responsibility}</p>

              {relatedEdges.length > 0 && (
                <div className="at-wb-channels">
                  <span className="atelier-micro">CONNECTED CHANNELS ({relatedEdges.length})</span>
                  {relatedEdges.map((edge) => {
                    const incoming = edge.target === node.id;
                    const peerIdx = nodeIndex(incoming ? edge.source : edge.target);
                    const peer = nodes[peerIdx];
                    if (!peer) return null;
                    return (
                      <button
                        key={edge.id}
                        type="button"
                        className="at-wb-channel-btn"
                        onClick={() => chooseNode(peerIdx)}
                      >
                        <span className="at-wb-channel-dir">
                          {incoming ? 'FROM ←' : 'TO →'}
                        </span>
                        <span className="at-wb-channel-peer">{peer.label}</span>
                        <span className="at-wb-channel-label">{edge.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* PANEL 02: EXECUTION FLOW */}
      {activeTab === 'flow' && activeStep && (
        <div
          id={`${uid}-panel-flow`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-flow`}
          className="at-wb-flow"
        >
          <div className="at-wb-flow-nodes" aria-label="Active pipeline nodes">
            {nodes.map((n, i) => {
              const isStepActive = activeStep.activeNodeIds.includes(n.id);
              return (
                <div
                  key={n.id}
                  className="at-wb-flow-chip"
                  data-active={isStepActive}
                >
                  <span>0{i + 1}</span>
                  <span>{n.label}</span>
                </div>
              );
            })}
          </div>

          <div className="at-wb-controls-row">
            <button
              type="button"
              className="at-wb-step-btn"
              disabled={stepIndex === 0}
              onClick={() => {
                setIsPlaying(false);
                setStepIndex((prev) => Math.max(0, prev - 1));
              }}
              aria-label="Previous execution step"
            >
              ← Prev
            </button>

            <button
              type="button"
              className="at-wb-step-btn"
              onClick={() => {
                if (!isPlaying && stepIndex === flowSteps.length - 1) setStepIndex(0);
                setIsPlaying(!isPlaying);
              }}
              aria-label={isPlaying ? 'Pause execution walkthrough' : 'Play execution walkthrough'}
            >
              {isPlaying ? 'Pause ❚❚' : 'Play ▶'}
            </button>

            <button
              type="button"
              className="at-wb-step-btn"
              disabled={stepIndex === flowSteps.length - 1}
              onClick={() => {
                setIsPlaying(false);
                setStepIndex((prev) => Math.min(flowSteps.length - 1, prev + 1));
              }}
              aria-label="Next execution step"
            >
              Next →
            </button>
          </div>

          <div className="at-wb-flow-scrubber" role="group" aria-label="Execution steps">
            {flowSteps.map((s, idx) => (
              <button
                key={s.stepNumber}
                type="button"
                className="at-wb-scrub-pill"
                aria-pressed={stepIndex === idx}
                onClick={() => {
                  setIsPlaying(false);
                  setStepIndex(idx);
                }}
              >
                {s.stepNumber} · {s.phase.slice(0, 4)}
              </button>
            ))}
          </div>

          <div className="at-wb-inspector" aria-live="polite">
            <div className="at-wb-eyebrow-row">
              <span className="at-wb-node-cat">
                STEP {activeStep.stepNumber} {'//'} {activeStep.phase}
              </span>
            </div>
            <h4 className="at-wb-inspector-title">{activeStep.title}</h4>
            <p className="atelier-prose">{activeStep.summary}</p>

            <div className="at-wb-contract-grid">
              {activeStep.inputPayload && (
                <div className="at-wb-contract-box">
                  <span className="atelier-micro">INPUT CONTRACT</span>
                  <span className="at-spec-val">{activeStep.inputPayload}</span>
                </div>
              )}
              {activeStep.processingAction && (
                <div className="at-wb-contract-box">
                  <span className="atelier-micro">PROCESSING ACTION</span>
                  <span className="at-spec-val">{activeStep.processingAction}</span>
                </div>
              )}
              {activeStep.outputResult && (
                <div className="at-wb-contract-box at-wb-contract-box--out">
                  <span className="atelier-micro">OUTPUT RESULT</span>
                  <span className="at-spec-val">{activeStep.outputResult}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 03: DECISIONS & CONSTRAINTS */}
      {activeTab === 'decisions' && (
        <div
          id={`${uid}-panel-decisions`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-decisions`}
          className="at-wb-decisions"
        >
          <div className="at-wb-constraint-card">
            <span className="at-wb-node-cat">PRIMARY SYSTEM CONSTRAINT</span>
            <p className="atelier-prose">{data.primaryConstraint}</p>
          </div>

          {decisions.map((decision, idx) => (
            <article key={decision.id} className="at-wb-decision-card">
              <span className="at-wb-node-cat">DECISION 0{idx + 1} {'//'} {decision.title}</span>

              <div className="at-wb-decision-row">
                <span className="atelier-micro">CHOICE</span>
                <p className="at-spec-val">{decision.choice}</p>
              </div>

              <div className="at-wb-decision-row">
                <span className="atelier-micro">RATIONALE</span>
                <p className="atelier-prose">{decision.rationale}</p>
              </div>

              <div className="at-wb-decision-row">
                <span className="atelier-micro">TRADE-OFF</span>
                <p className="atelier-prose">{decision.tradeOff}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
