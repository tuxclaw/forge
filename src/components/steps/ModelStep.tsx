import type { StepProps } from '../../types';

const models = [
  'MiMo V2.5 Pro',
  'GLM-5.1',
  'GPT-5.5',
  'Claude Opus 4',
  'Claude Sonnet 4',
  'MiniMax M2.7 Highspeed',
  'Gemini 3.1 Pro',
];

export const ModelStep = ({ formData, updateFormData }: StepProps) => (
  <label className="block">
    <span className="mb-2 block text-sm font-medium text-github-text">Model</span>
    <select
      className="input"
      value={formData.model}
      onChange={(event) => updateFormData({ model: event.target.value })}
    >
      {models.map((model) => (
        <option key={model} value={model}>
          {model}
        </option>
      ))}
    </select>
  </label>
);
