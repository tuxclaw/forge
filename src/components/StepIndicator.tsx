interface StepIndicatorProps {
  currentStep: number;
  steps: string[];
}

export const StepIndicator = ({ currentStep, steps }: StepIndicatorProps) => (
  <div className="mb-8">
    <div className="mb-3 flex items-center justify-between text-sm text-github-muted">
      <span>
        Step {currentStep + 1} / {steps.length}
      </span>
      <span className="font-medium text-github-text">{steps[currentStep]}</span>
    </div>
    <div className="grid grid-cols-7 gap-2" aria-label="Wizard progress">
      {steps.map((step, index) => (
        <div
          key={step}
          className={`h-2 rounded-full transition-colors ${
            index <= currentStep ? 'bg-github-accent' : 'bg-github-subtle'
          }`}
          title={step}
        />
      ))}
    </div>
  </div>
);
