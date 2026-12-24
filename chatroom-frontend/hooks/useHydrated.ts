import { useEffect, useState } from 'react';

// The persisted auth state is only reliable after hydration. Until then the
// store reports its initial (logged out) value.
export const useHydrated = () => {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
};
