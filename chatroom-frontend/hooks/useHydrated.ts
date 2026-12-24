import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

// The persisted auth state is only reliable after hydration. Until then the
// store reports its initial (logged out) value.
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
