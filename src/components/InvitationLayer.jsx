import { useRef } from 'react';

export function getInvitationAnchor(section) {
  return section.closest('.invitation-layer')?.firstElementChild ?? section;
}

export default function InvitationLayer({ id, order, snap = 'start', uncover = false, children }) {
  const anchorRef = useRef(null);

  function revealFocusedControl(event) {
    const anchor = anchorRef.current;
    if (anchor.getBoundingClientRect().top > event.target.getBoundingClientRect().top) {
      anchor.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }

  return (
    <div className="invitation-layer" data-uncover={uncover || undefined} style={{ '--invitation-layer-order': order }}>
      <div id={id} className="invitation-layer-anchor" data-snap={snap} ref={anchorRef} aria-hidden="true" />
      <div className="invitation-layer-panel" onFocusCapture={uncover ? revealFocusedControl : undefined}>{children}</div>
    </div>
  );
}
