import type { HTMLAttributes, DetailedHTMLProps } from 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'em-emoji-picker': DetailedHTMLProps<HTMLAttributes<HTMLElement> & {
        theme?: string;
        'preview-position'?: string;
        'skin-tone-position'?: string;
        'nav-position'?: string;
        'per-line'?: string | number;
        'max-frequent-rows'?: string | number;
        'emoji-button-size'?: string | number;
        'emoji-size'?: string | number;
        'search-position'?: string;
        'dynamic-width'?: boolean;
      }, HTMLElement>;
    }
  }
}
