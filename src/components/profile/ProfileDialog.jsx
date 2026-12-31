import { useLayoutEffect, useRef } from 'react';
import { OFFICERS, getNeighbour } from '../../utils/officers.js';
import { prefersReducedMotion } from '../../utils/motion.js';
import ProfileContent from './ProfileContent.jsx';
import './ProfileDialog.css';

const STEP_BY_KEY = { ArrowLeft: -1, ArrowRight: 1 };

/** Uncovers the dialog in a circle that grows from a point on screen. */
function revealFrom(dialog, origin) {
  const box = dialog.getBoundingClientRect();
  const x = origin.x - box.left;
  const y = origin.y - box.top;
  const fullRadius = Math.hypot(box.width, box.height) + Math.hypot(x, y);

  dialog.animate(
    [
      { clipPath: `circle(12px at ${x}px ${y}px)` },
      { clipPath: `circle(${fullRadius}px at ${x}px ${y}px)` },
    ],
    { duration: 620, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
  );
}

function slideIn(content, step) {
  content.animate(
    [
      { transform: `translateX(${step * 60}px)`, opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 320, easing: 'ease-out' },
  );
}

export default function ProfileDialog({ officer, origin, onOfficerChange, onClose }) {
  const dialogRef = useRef(null);
  const contentRef = useRef(null);
  // Direction of the last move between officers: -1, 1, or null before any move.
  const lastStep = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    if (!prefersReducedMotion()) revealFrom(dialog, origin);
  }, [origin]);

  useLayoutEffect(() => {
    const step = lastStep.current;
    if (step === null) return;

    dialogRef.current.scrollTop = 0;
    if (!prefersReducedMotion()) slideIn(contentRef.current, step);
    contentRef.current.querySelector(`[data-step="${step}"]:not(:disabled)`)?.focus();
  }, [officer]);

  function showOfficer(nextOfficer) {
    const isLater = OFFICERS.indexOf(nextOfficer) > OFFICERS.indexOf(officer);
    lastStep.current = isLater ? 1 : -1;
    onOfficerChange(nextOfficer);
  }

  function handleKeyDown(event) {
    const step = STEP_BY_KEY[event.key];
    const neighbour = step && getNeighbour(officer, step);
    if (neighbour) showOfficer(neighbour);
  }

  function handleClick(event) {
    // A click on the dialog element itself is a click on the backdrop.
    if (event.target === dialogRef.current) dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="profile-dialog"
      aria-labelledby="profile-name"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onClose={onClose}
    >
      <div ref={contentRef}>
        <button
          type="button"
          className="profile-dialog__close"
          aria-label="Close"
          onClick={() => dialogRef.current.close()}
        >
          ×
        </button>
        <ProfileContent key={officer.id} officer={officer} onShowOfficer={showOfficer} />
      </div>
    </dialog>
  );
}
