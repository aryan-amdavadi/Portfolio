'use client';

import { useState } from 'react';
import { getWorkbenchData } from '@/data/workbench';
import type { Project } from '@/data/projects';

export function MobileWorkbench({ project }: { project: Project }) {
  const data = getWorkbenchData(project.id);
  const [selected, select] = useState(0);
  const [expanded, expand] = useState(true);
  if (!data || !data.nodes.length) return null;

  const { nodes, edges } = data;
  const node = nodes[selected];
  const related = edges.filter(edge => edge.source === node.id || edge.target === node.id);
  const nodeIndex = (id: string) => nodes.findIndex(item => item.id === id);
  function choose(index: number) {
    select(index);
    expand(true);
  }

  return <section className="folio-bench" aria-label={project.title + ' engineering workbench'}>
    <small>{project.title} / Engineering workbench</small><h3>{data.systemTitle}</h3>
    <p>{data.subsystem}</p>
    <div className="folio-topology">
      <svg width="48" height={nodes.length * 72} aria-hidden="true">
        {edges.map((edge, i) => {
          const from = nodeIndex(edge.source) * 72 + 36;
          const to = nodeIndex(edge.target) * 72 + 36;
          const lane = 5 + (i * 7) % 32;
          return <path key={edge.id} data-active={related.includes(edge)} d={`M48 ${from} H${lane} V${to} H48 m-5 -4 5 4 -5 4`} />;
        })}
      </svg>
      <div className="folio-nodes" role="group" aria-label="Architecture nodes">
        {nodes.map((item, i) => <button key={item.id} aria-pressed={selected === i} onClick={() => choose(i)}>
          <span>{selected === i ? '✓' : String(i + 1).padStart(2, '0')}</span>{item.label}
        </button>)}
      </div>
    </div>
    <div className="folio-pager"><button aria-label="Previous node" disabled={selected === 0} onClick={() => choose(selected - 1)}>←</button>
      <span>Node {selected + 1} of {nodes.length}</span>
      <button aria-label="Next node" disabled={selected === nodes.length - 1} onClick={() => choose(selected + 1)}>→</button>
    </div>
    <button className="folio-disclose" aria-expanded={expanded} onClick={() => expand(!expanded)}>{expanded ? 'Hide' : 'Show'} node details</button>
    {expanded && <div className="folio-node-detail" aria-live="polite">
      <small>{node.category}</small><h4>{node.label}</h4><p>{node.responsibility}</p>
      {node.tech && <p className="folio-stack">{node.tech}</p>}
      <ul>{related.map(edge => {
        const incoming = edge.target === node.id;
        const other = nodes[nodeIndex(incoming ? edge.source : edge.target)];
        return <li key={edge.id}><strong>{incoming ? 'From' : 'To'} {other.label}</strong> · {edge.label}</li>;
      })}</ul>
    </div>}
    {data.verifiedScopeNote && <p className="folio-scope">{data.verifiedScopeNote}</p>}
  </section>;
}
