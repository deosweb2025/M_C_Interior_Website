import { createContext, useContext } from 'react';

export interface LightboxItem {
  type: 'image' | 'video';
  src: string;
  title?: string;
  category?: string;
}

export interface LightboxContextValue {
  openLightbox: (items: LightboxItem[], startIndex?: number) => void;
  closeLightbox: () => void;
}

export const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) {
    throw new Error('useLightbox must be used within a LightboxProvider');
  }
  return ctx;
}
