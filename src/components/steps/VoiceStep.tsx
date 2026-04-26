import type { StepProps } from '../../types';

export const VoiceStep = ({ formData, updateFormData }: StepProps) => (
  <label className="block">
    <span className="mb-2 block text-sm font-medium text-github-text">Example phrases and catchphrases</span>
    <textarea
      className="textarea min-h-48"
      value={formData.voice}
      onChange={(event) => updateFormData({ voice: event.target.value })}
      placeholder="Optional — add phrases, catchphrases, or examples that make the agent sound distinct."
    />
  </label>
);
