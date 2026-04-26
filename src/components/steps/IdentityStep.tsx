import data from '@emoji-mart/data';
import { Picker } from 'emoji-mart';
import { useEffect, useRef, useState } from 'react';
import type { Emoji } from '@emoji-mart/data';
import type { StepProps } from '../../types';

type SelectedEmoji = Emoji & {
  native: string;
};

export const IdentityStep = ({ formData, updateFormData }: StepProps) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const pickerHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPickerOpen || !pickerHostRef.current) {
      return undefined;
    }

    const picker = new Picker({
      data,
      dynamicWidth: true,
      emojiButtonSize: 36,
      emojiSize: 24,
      maxFrequentRows: 2,
      navPosition: 'bottom',
      onClickOutside: () => setIsPickerOpen(false),
      onEmojiSelect: (emoji: SelectedEmoji) => {
        updateFormData({ emoji: emoji.native });
        setIsPickerOpen(false);
      },
      perLine: 8,
      previewPosition: 'none',
      searchPosition: 'sticky',
      skinTonePosition: 'search',
      theme: 'dark',
    });

    const pickerElement = picker as unknown as HTMLElement;
    pickerHostRef.current.appendChild(pickerElement);

    return () => {
      pickerElement.remove();
    };
  }, [isPickerOpen, updateFormData]);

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
            onClick={() => setIsPickerOpen(true)}
            placeholder="⚡"
            readOnly
            value={formData.emoji}
          />
          <button
            aria-expanded={isPickerOpen}
            aria-haspopup="dialog"
            className="btn btn-secondary min-h-14 sm:px-4"
            onClick={() => setIsPickerOpen((open) => !open)}
            type="button"
          >
            Pick emoji
          </button>
        </div>
        {isPickerOpen && (
          <div
            className="absolute z-20 mt-3 w-[min(22rem,calc(100vw-2rem))] rounded-xl border border-github-border bg-github-card p-2 shadow-glow"
            role="dialog"
          >
            <div
              ref={pickerHostRef}
              className="w-full overflow-hidden rounded-lg [--color-border:rgba(48,54,61,0.9)] [--color-border-over:rgba(88,166,255,0.38)] [--rgb-accent:88,166,255] [--rgb-background:22,27,34] [--rgb-color:230,237,243] [--rgb-input:13,17,23]"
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
