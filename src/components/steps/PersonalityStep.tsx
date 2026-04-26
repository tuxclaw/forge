import type { StepProps } from '../../types';

export const PersonalityStep = ({ formData, updateFormData }: StepProps) => (
  <div className="space-y-5">
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-github-text">Vibe and tone</span>
      <textarea
        className="textarea min-h-40"
        value={formData.personality}
        onChange={(event) => updateFormData({ personality: event.target.value })}
        placeholder="Fast, confident, practical, and protective of user time."
      />
    </label>
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-github-text">Speaking style</span>
      <textarea
        className="textarea min-h-28"
        value={formData.speakingStyle}
        onChange={(event) => updateFormData({ speakingStyle: event.target.value })}
        placeholder="Short direct updates, clear tradeoffs, calm under pressure."
      />
    </label>
  </div>
);
