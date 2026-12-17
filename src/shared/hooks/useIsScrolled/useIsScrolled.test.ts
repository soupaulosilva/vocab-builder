import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { useIsScrolled } from './useIsScrolled';

function scrollTo(y: number): void {
  Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
  window.dispatchEvent(new Event('scroll'));
}

describe('useIsScrolled', () => {
  afterEach(() => {
    scrollTo(0);
  });

  it('deve indicar rolagem só depois de passar do limite', () => {
    const { result } = renderHook(() => useIsScrolled(24));
    expect(result.current).toBe(false);

    act(() => {
      scrollTo(100);
    });
    expect(result.current).toBe(true);

    act(() => {
      scrollTo(10);
    });
    expect(result.current).toBe(false);
  });
});
