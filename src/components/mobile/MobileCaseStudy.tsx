import Link from 'next/link';
import { projects, type Project } from '@/data/projects';
import { getWorkbenchData } from '@/data/workbench';
import { MobileWorkbench } from './MobileWorkbench';
import { ProjectResources } from './MobileHome';

export function MobileCaseStudy({ project }: { project: Project }) {
  const study = project.caseStudy;
  const system = getWorkbenchData(project.id);
  if (!study || !system) return null;
  const index = projects.findIndex(item => item.id === project.id);
  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index + projects.length - 1) % projects.length];
  return <main className="folio folio-study">
    <header className="folio-intro"><Link href="/projects">← Project archive</Link>
      <small>Study 0{index + 1} / {project.category}</small><h1>{project.title}</h1>
      <p>{project.solution}</p><p className="folio-stack">{project.role} · {project.technology.join(' · ')}</p>
      <a href="#architecture">Explore the architecture ↓</a>
    </header>
    <section><h2>The problem</h2><p>{study.problem}</p></section>
    <section><h2>Technical approach</h2><p>{study.system}</p></section>
    <section id="architecture"><h2>Architecture</h2><MobileWorkbench key={project.id} project={project} /></section>
    <section><h2>Implementation</h2><p>{study.solution}</p>
      {system.flowSteps.map(step => <details key={step.stepNumber}><summary>{step.stepNumber} / {step.title}</summary><p>{step.summary}</p><dl>
        <dt>Input</dt><dd>{step.inputPayload}</dd><dt>Processing</dt><dd>{step.processingAction}</dd><dt>Output</dt><dd>{step.outputResult}</dd>
      </dl></details>)}
    </section>
    <section><h2>Engineering decisions</h2>{system.decisions.map(decision => <article key={decision.id}><h3>{decision.title}</h3><p>{decision.choice} {decision.rationale}</p><p><strong>Trade-off.</strong> {decision.tradeOff}</p></article>)}</section>
    <section><h2>Challenge</h2><p>{study.challenge}</p></section>
    <section><h2>{project.id === 'pulsesync' ? 'Documented result' : 'Result'}</h2><p>{study.result}</p><ProjectResources project={project} /></section>
    <nav aria-label="More case studies" className="folio-neighbors"><Link href={'/projects/' + previous.id}>← {previous.title}</Link><Link href={'/projects/' + next.id}>{next.title} →</Link></nav>
  </main>;
}
