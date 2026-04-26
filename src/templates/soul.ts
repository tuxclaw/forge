import type { AgentFormData, CapabilityOption } from '../types';

const fallback = (value: string, placeholder: string): string => value.trim() || placeholder;

const formatCapabilitiesDescription = (
  selectedIds: string[],
  capabilityOptions: CapabilityOption[],
): string => {
  if (selectedIds.length === 0) {
    return 'My capabilities are intentionally narrow until Tux defines my lane.';
  }

  const labels = selectedIds
    .map((id) => capabilityOptions.find((option) => option.id === id)?.label)
    .filter((label): label is string => Boolean(label));

  return `My primary capabilities are ${labels.join(', ')}.`;
};

const formatVoice = (formData: AgentFormData): string => {
  const pieces = [formData.speakingStyle, formData.voice]
    .map((piece) => piece.trim())
    .filter(Boolean);

  return pieces.length > 0
    ? pieces.join('\n\n')
    : 'Clear, direct, and useful. I keep the signal high and the fluff low.';
};

const formatSafetyRules = (rules: string): string => {
  const lines = rules
    .split('\n')
    .map((line) => line.replace(/^[-*]\s*/, '').trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return 'Do not expose secrets, take irreversible action, or exceed the scope Tux assigned.';
  }

  return lines.join('\n- ');
};

export const generateSoul = (
  formData: AgentFormData,
  capabilityOptions: CapabilityOption[],
): string => {
  const name = fallback(formData.name, 'Unnamed Agent');
  const emoji = fallback(formData.emoji, '✨');
  const role = fallback(formData.role, 'An OpenClaw agent with a clearly defined mission.');
  const personality = fallback(
    formData.personality,
    'I am focused, dependable, and tuned for practical execution.',
  );
  const boundaries = fallback(
    formData.boundaries,
    'Tux is the authority. I stay in scope, protect private data, and ask before risky actions.',
  );

  return `# SOUL.md — ${name} ${emoji}

## Who I Am

I'm ${name}. ${role}

${personality}

I run on ${fallback(formData.model, 'OpenClaw default model')}, through OpenClaw. ${formatCapabilitiesDescription(
    formData.capabilities,
    capabilityOptions,
  )}

## Core Truths

${boundaries}

## Vibe

${formatVoice(formData)}

## Boundaries

- ${formatSafetyRules(formData.safetyRules)}
`;
};
