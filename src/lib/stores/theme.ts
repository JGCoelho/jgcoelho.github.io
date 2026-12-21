import { writable } from 'svelte/store';
import { browser } from '$app/environment';

function createTheme() {
  let currentTheme;
  if (browser) {
    try {
      currentTheme = localStorage.getItem('theme-preference') || 'auto';
    } catch {
      currentTheme = 'auto';
    }
  }

  const { subscribe, set } = writable<string>(currentTheme);

  return {
    subscribe,
    set: (value: string) => {
      if (browser) {
        try {
          localStorage.setItem('theme-preference', value);
        } catch {
          // Ignore storage errors (private mode / blocked storage).
        }
        document.firstElementChild?.setAttribute('data-theme', value);
      }
      set(value);
    }
  };
}

export const theme = createTheme();