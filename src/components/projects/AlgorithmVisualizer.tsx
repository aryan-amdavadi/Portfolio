'use client';

import { useEffect, useState } from 'react';
import { getWorkbenchData, type ProjectWorkbench } from '@/data/workbench';

export function AlgorithmVisualizer({ projectId = 'splitsphere' }: { projectId?: string }) {
  const system = getWorkbenchData(projectId);
  if (!system?.flowSteps.length) return null;
  return <Workflow key={system.projectId} system={system} />;
}

function Workflow({ system }: { system: ProjectWorkbench }) {
  const steps = system.flowSteps;
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const lastStep = steps.length - 1;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(currentStep + 1, lastStep);
      setCurrentStep(next);
      if (next === lastStep) setIsPlaying(false);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [currentStep, isPlaying, lastStep]);

  function selectStep(index: number) {
    setIsPlaying(false);
    setCurrentStep(index);
  }

  function togglePlayback() {
    if (!isPlaying && currentStep === lastStep) setCurrentStep(0);
    setIsPlaying(!isPlaying);
  }

  const step = steps[currentStep];
  return (
    <div className="algo-visualizer" role="region" aria-label={`${system.subsystem} Interactive Walkthrough`}>
      {/* Top Banner Tag */}
      <div className="algo-pipeline-badge">
        <span className="algo-pipeline-icon">⚙</span>
        <span>{system.subsystem}</span>
      </div>

      {/* Header and Step Information */}
      <div className="algo-header">
        <div className="algo-title-group">
          <span className="algo-step-badge">{step.stepNumber} / {String(steps.length).padStart(2, '0')}</span>
          <h3 className="algo-step-title">{step.title}</h3>
        </div>

        {/* Interactive Controls */}
        <div className="algo-controls">
          <button
            type="button"
            className="algo-ctrl-btn"
            onClick={() => selectStep(currentStep - 1)}
            disabled={currentStep === 0}
            aria-label="Previous step"
          >
            ← PREV
          </button>

          <button
            type="button"
            className="algo-ctrl-btn"
            onClick={togglePlayback}
            aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}
          >
            {isPlaying ? 'PAUSE ❚❚' : 'PLAY ▶'}
          </button>

          <button
            type="button"
            className="algo-ctrl-btn"
            onClick={() => selectStep(currentStep + 1)}
            disabled={currentStep === steps.length - 1}
            aria-label="Next step"
          >
            NEXT →
          </button>

          <div className="algo-pills" role="group" aria-label="Step progress indicators">
            {steps.map((_, index) => (
              <button
                type="button"
                key={index}
                className={`algo-pill-dot ${index === currentStep ? 'active' : ''}`}
                onClick={() => selectStep(index)}
                aria-label={`Jump to step ${index + 1}`}
                aria-pressed={index === currentStep}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Narrative explanation */}
      <p className="algo-desc">{step.summary}</p>

      {/* Stage Visualizer */}
      <div className="algo-stage">
        <div className="algo-cards-container">
          {[
            ['Input', step.inputPayload],
            ['Processing', step.processingAction],
            ['Output', step.outputResult],
          ].map(([label, value]) => value && (
            <div key={label} className={label === 'Output' ? 'algo-card-row accented' : 'algo-card-row'}>
              <div className="algo-card-primary-col">
                <span className="algo-item-tag">{label}</span>
                <span className="algo-item-name">{value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
