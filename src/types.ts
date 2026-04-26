export type CapabilityId =
  | 'coding'
  | 'frontend'
  | 'backend'
  | 'review'
  | 'research'
  | 'design'
  | 'android'
  | 'cron-monitoring'
  | 'trading'
  | 'docs';

export interface CapabilityOption {
  id: CapabilityId;
  label: string;
  description: string;
}

export interface AgentFormData {
  name: string;
  emoji: string;
  role: string;
  personality: string;
  speakingStyle: string;
  model: string;
  capabilities: CapabilityId[];
  boundaries: string;
  safetyRules: string;
  voice: string;
}

export interface StepProps {
  formData: AgentFormData;
  updateFormData: (updates: Partial<AgentFormData>) => void;
}
