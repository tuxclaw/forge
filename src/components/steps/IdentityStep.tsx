import 'emoji-mart';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { StepProps } from '../../types';

export const IdentityStep = ({ formData, updateFormData }: StepProps) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const pickerRef = useRef<HTMLElement | null>(null);

  const handleEmojiSelect = useCallback((emoji: { native: string }) => {
    updateFormData({ emoji: emoji.native });
    setIsPickerOpen(false);
  }, [updateFormData]);

  useEffect(() => {
    if (!isPickerOpen) return undefined;

    const picker = pickerRef.current;
    if (picker) {
      // emoji-mart web component uses onEmojiSelect as a prop, not an event
      (picker as any).onEmojiSelect = handleEmojiSelect;
    }

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('em-emoji-picker') && !target.closest('[data-emoji-trigger]')) {
        setIsPickerOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isPickerOpen, handleEmojiSelect]);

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
          <div
            className="absolute z-20 mt-3 w-[min(22rem,calc(100vw-2rem))] rounded-xl border border-github-border bg-github-card p-2 shadow-glow"
            role="dialog"
          >
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            <em-emoji-picker
              ref={pickerRef as any}
              theme="dark"
              preview-position="none"
              skin-tone-position="search"
              nav-position="bottom"
              per-line="8"
              max-frequent-rows="2"
              style={{ width: '100%', height: '350px', '--rgb-accent': '88,166,255', '--rgb-background': '22,27,34', '--rgb-color': '230,237,243', '--rgb-input': '13,17,23' } as React.CSSProperties}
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
