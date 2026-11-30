import { useEffect, useRef } from 'react';
import type { DependencyList } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

export function useGsapContext<T extends HTMLElement = HTMLDivElement>(
  callback: (ctx: gsap.Context, element: T) => void,
  deps: DependencyList = []
) {
  const scopeRef = useRef<T | null>(null);

  useEffect(() => {
    const el = scopeRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context((self) => {
      callback(self, el);
    }, scopeRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}
