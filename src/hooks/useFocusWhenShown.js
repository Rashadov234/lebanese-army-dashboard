import { useEffect, useRef } from 'react';

/** Moves focus to the element (a page heading) each time its page appears. */
export default function useFocusWhenShown(hidden) {
  const ref = useRef(null);

  useEffect(() => {
    if (!hidden) ref.current.focus({ preventScroll: true });
  }, [hidden]);

  return ref;
}
