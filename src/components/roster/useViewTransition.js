import { useLayoutEffect, useRef } from 'react';
import { INLINE_SIGN } from '../../i18n.js';
import { prefersReducedMotion } from '../../utils/motion.js';

const ENTER_FROM = {
  cards: 'translateY(18px) scale(0.94)',
  table: `translateX(${-18 * INLINE_SIGN}px)`,
};

/**
 * When the view changes, brings in its items one after another.
 * Returns the ref to put on the element whose children are the items.
 */
export default function useViewTransition(view) {
  const itemsRef = useRef(null);
  const previousView = useRef(view);

  useLayoutEffect(() => {
    if (previousView.current === view) return;
    previousView.current = view;
    if (prefersReducedMotion()) return;

    [...itemsRef.current.children].forEach((item, index) => {
      item.animate(
        [
          { opacity: 0, transform: ENTER_FROM[view] },
          { opacity: 1, transform: 'none' },
        ],
        {
          duration: 320,
          delay: index * 18,
          easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
          fill: 'backwards',
        },
      );
    });
  }, [view]);

  return itemsRef;
}
