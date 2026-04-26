import type { CapabilityOption, StepProps } from '../../types';

interface CapabilitiesStepProps extends StepProps {
  capabilityOptions: CapabilityOption[];
}

export const CapabilitiesStep = ({
  formData,
  updateFormData,
  capabilityOptions,
}: CapabilitiesStepProps) => {
  const toggleCapability = (id: CapabilityOption['id']) => {
    const capabilities = formData.capabilities.includes(id)
      ? formData.capabilities.filter((capability) => capability !== id)
      : [...formData.capabilities, id];

    updateFormData({ capabilities });
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {capabilityOptions.map((capability) => (
        <label
          key={capability.id}
          className="flex cursor-pointer gap-3 rounded-xl border border-github-border bg-github-bg/50 p-4 transition hover:border-github-accent/70"
        >
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-github-border bg-github-bg text-github-accent focus:ring-github-accent"
            checked={formData.capabilities.includes(capability.id)}
            onChange={() => toggleCapability(capability.id)}
          />
          <span>
            <span className="block font-medium text-github-text">{capability.label}</span>
            <span className="text-sm text-github-muted">{capability.description}</span>
          </span>
        </label>
      ))}
    </div>
  );
};
