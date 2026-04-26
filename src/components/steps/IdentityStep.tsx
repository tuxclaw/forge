import type { StepProps } from '../../types';

export const IdentityStep = ({ formData, updateFormData }: StepProps) => (
  <div className="space-y-5">
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-github-text">Agent name</span>
      <input
        className="input"
        value={formData.name}
        onChange={(event) => updateFormData({ name: event.target.value })}
        placeholder="Dash"
      />
    </label>
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-github-text">Emoji</span>
      <input
        className="input max-w-32 text-2xl"
        value={formData.emoji}
        onChange={(event) => updateFormData({ emoji: event.target.value })}
        placeholder="⚡"
      />
    </label>
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-github-text">One-line role description</span>
      <input
        className="input"
        value={formData.role}
        onChange={(event) => updateFormData({ role: event.target.value })}
        placeholder="Frontend builder for fast React/Vite UI work."
      />
    </label>
  </div>
);
