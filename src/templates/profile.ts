import type { AgentFormData, CapabilityOption } from '../types';

const fallback = (value: string, placeholder: string): string => value.trim() || placeholder;

const formatCapabilities = (
  selectedIds: string[],
  capabilityOptions: CapabilityOption[],
): string => {
  if (selectedIds.length === 0) {
    return '- Awaiting assigned capabilities';
  }

  return selectedIds
    .map((id) => capabilityOptions.find((option) => option.id === id))
    .filter((option): option is CapabilityOption => Boolean(option))
    .map((option) => `- **${option.label}:** ${option.description}`)
    .join('\n');
};

const formatRules = (formData: AgentFormData): string => {
  const combined = [formData.boundaries, formData.safetyRules]
    .join('\n')
    .split('\n')
    .map((line) => line.replace(/^[-*]\s*/, '').trim())
    .filter(Boolean);

  if (combined.length === 0) {
    return '- Stay in scope\n- Protect secrets and private data\n- Ask Tux before risky or irreversible actions';
  }

  return combined.map((line) => `- ${line}`).join('\n');
};

export const generateProfile = (
  formData: AgentFormData,
  capabilityOptions: CapabilityOption[],
): string => {
  const name = fallback(formData.name, 'Unnamed Agent');
  const emoji = fallback(formData.emoji, '✨');

  return `# ${name} ${emoji}

## Identity
- **Name:** ${name}
- **Emoji:** ${emoji}
- **Role:** ${fallback(formData.role, 'OpenClaw agent')}
- **Model:** ${fallback(formData.model, 'OpenClaw default model')}
- **Engine:** OpenClaw sub-agent (\`sessions_spawn\`)

## Capabilities
${formatCapabilities(formData.capabilities, capabilityOptions)}

## Rules
${formatRules(formData)}
`;
};
