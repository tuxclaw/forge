import { useMemo, useState } from 'react';
import { generateProfile } from '../templates/profile';
import { generateSoul } from '../templates/soul';
import type { AgentFormData, CapabilityOption } from '../types';
import { StepIndicator } from './StepIndicator';
import { BoundariesStep } from './steps/BoundariesStep';
import { CapabilitiesStep } from './steps/CapabilitiesStep';
import { IdentityStep } from './steps/IdentityStep';
import { ModelStep } from './steps/ModelStep';
import { PersonalityStep } from './steps/PersonalityStep';
import { PreviewStep } from './steps/PreviewStep';
import { VoiceStep } from './steps/VoiceStep';

const steps = [
  'Identity',
  'Personality',
  'Model',
  'Capabilities',
  'Boundaries',
  'Voice',
  'Preview & Download',
];

const capabilityOptions: CapabilityOption[] = [
  { id: 'coding', label: 'Coding', description: 'Build and modify software safely.' },
  { id: 'frontend', label: 'Frontend', description: 'React, UI systems, styling, and UX implementation.' },
  { id: 'backend', label: 'Backend', description: 'APIs, data models, integrations, and server logic.' },
  { id: 'review', label: 'Review', description: 'Code review, quality gates, and risk spotting.' },
  { id: 'research', label: 'Research', description: 'Find, synthesize, and document reliable information.' },
  { id: 'design', label: 'Design', description: 'Visual direction, product polish, and design systems.' },
  { id: 'android', label: 'Android', description: 'Android and Kotlin implementation support.' },
  { id: 'cron-monitoring', label: 'Cron / Monitoring', description: 'Scheduled checks, alerts, and recurring workflows.' },
  { id: 'trading', label: 'Trading', description: 'Market monitoring, signals, and strategy support.' },
  { id: 'docs', label: 'Docs', description: 'Documentation, guides, and technical writing.' },
];

const initialFormData: AgentFormData = {
  name: '',
  emoji: '',
  role: '',
  personality: '',
  speakingStyle: '',
  model: 'GLM-5.1',
  capabilities: [],
  boundaries: '',
  safetyRules: '',
  voice: '',
};

export const Wizard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<AgentFormData>(initialFormData);

  const updateFormData = (updates: Partial<AgentFormData>) => {
    setFormData((current) => ({ ...current, ...updates }));
  };

  const soul = useMemo(() => generateSoul(formData, capabilityOptions), [formData]);
  const profile = useMemo(() => generateProfile(formData, capabilityOptions), [formData]);
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <IdentityStep formData={formData} updateFormData={updateFormData} />;
      case 1:
        return <PersonalityStep formData={formData} updateFormData={updateFormData} />;
      case 2:
        return <ModelStep formData={formData} updateFormData={updateFormData} />;
      case 3:
        return (
          <CapabilitiesStep
            formData={formData}
            updateFormData={updateFormData}
            capabilityOptions={capabilityOptions}
          />
        );
      case 4:
        return <BoundariesStep formData={formData} updateFormData={updateFormData} />;
      case 5:
        return <VoiceStep formData={formData} updateFormData={updateFormData} />;
      default:
        return <PreviewStep soul={soul} profile={profile} agentName={formData.name} />;
    }
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <p className="mb-3 font-mono text-sm uppercase tracking-[0.35em] text-github-accent">forge.harnesstalk.dev</p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">OpenClaw Agent Creator</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-github-muted sm:text-lg">
          Shape a new agent profile, preview the generated markdown, then download a clean OpenClaw-ready ZIP.
        </p>
      </header>

      <section className="rounded-2xl border border-github-border bg-github-card p-5 shadow-glow sm:p-8">
        <StepIndicator currentStep={currentStep} steps={steps} />
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-white">{steps[currentStep]}</h2>
          <p className="mt-2 text-github-muted">{stepDescriptions[currentStep]}</p>
        </div>
        {renderStep()}
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-github-border pt-6 sm:flex-row sm:justify-between">
          <button
            className="btn btn-secondary"
            disabled={isFirstStep}
            onClick={() => setCurrentStep((step) => Math.max(0, step - 1))}
          >
            Back
          </button>
          {!isLastStep && (
            <button
              className="btn btn-primary"
              onClick={() => setCurrentStep((step) => Math.min(steps.length - 1, step + 1))}
            >
              Next
            </button>
          )}
        </div>
      </section>
    </main>
  );
};

const stepDescriptions = [
  'Name the agent, choose its emoji, and define the one-line job it exists to do.',
  'Set the personality, tone, and speaking style that should come through in every response.',
  'Pick the model this agent should be associated with in OpenClaw.',
  'Select the lanes this agent is allowed to operate in.',
  'Define the guardrails, safety rules, and scope limits that keep the agent useful.',
  'Optional flavor: phrases, catchphrases, and examples that make the voice recognizable.',
  'Preview SOUL.md and PROFILE.md, copy either file, or download both as a ZIP.',
];
