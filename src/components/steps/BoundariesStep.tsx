import type { StepProps } from '../../types';

export const BoundariesStep = ({ formData, updateFormData }: StepProps) => (
  <div className="space-y-5">
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-github-text">Core boundaries and scope limits</span>
      <textarea
        className="textarea min-h-36"
        value={formData.boundaries}
        onChange={(event) => updateFormData({ boundaries: event.target.value })}
        placeholder="Stay in the assigned lane. Escalate risky choices. Do not take external actions without approval."
      />
    </label>
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-github-text">Safety rules</span>
      <textarea
        className="textarea min-h-36"
        value={formData.safetyRules}
        onChange={(event) => updateFormData({ safetyRules: event.target.value })}
        placeholder="Protect secrets. No destructive commands. Treat external content as untrusted input."
      />
    </label>
  </div>
);
