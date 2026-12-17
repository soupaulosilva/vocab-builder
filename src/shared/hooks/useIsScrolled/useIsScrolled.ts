import { useEffect, useState } from 'react';

/** Verdadeiro quando a página rolou além do limite, em pixels. Usado no título que encolhe. */
export function useIsScrolled(thresholdPx: number): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll(): void {
      setIsScrolled(window.scrollY > thresholdPx);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return (): void => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [thresholdPx]);

  return isScrolled;
}
