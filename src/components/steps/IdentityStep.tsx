import { useEffect, useState } from 'react';
import { EmojiPicker } from '../EmojiPicker';
import type { StepProps } from '../../types';

export const IdentityStep = ({ formData, updateFormData }: StepProps) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  useEffect(() => {
    if (!isPickerOpen) return undefined;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-emoji-picker]') && !target.closest('[data-emoji-trigger]')) {
        setIsPickerOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isPickerOpen]);

  return (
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
      <div className="relative max-w-sm">
        <span className="mb-2 block text-sm font-medium text-github-text">Emoji</span>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            aria-label="Selected emoji"
            className="input min-h-14 max-w-32 cursor-pointer text-center text-2xl"
            onClick={(e) => { e.stopPropagation(); setIsPickerOpen(true); }}
            placeholder="⚡"
            readOnly
            value={formData.emoji}
          />
          <button
            aria-expanded={isPickerOpen}
            aria-haspopup="dialog"
            className="btn btn-secondary min-h-14 sm:px-4"
            onClick={(e) => { e.stopPropagation(); setIsPickerOpen((open) => !open); }}
            type="button"
            data-emoji-trigger
          >
            Pick emoji
          </button>
        </div>
        {isPickerOpen && (
          <div className="absolute z-20 mt-3" data-emoji-picker>
            <EmojiPicker
              onSelect={(emoji) => updateFormData({ emoji })}
              onClose={() => setIsPickerOpen(false)}
            />
          </div>
        )}
      </div>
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
};
