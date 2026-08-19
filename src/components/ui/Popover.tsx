import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { createPortal } from 'react-dom';
import './popover.css';

const GAP = 12;
const EDGE = 16;
export const POPOVER_WIDTH = 344;

interface PopoverProps {
  /** Passed as a ref, not as `.current`: refs are only populated at commit. */
  anchorRef: RefObject<HTMLElement>;
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

/**
 * Anchored detail panel rendered in a portal so the narrow stage column cannot
 * clip it. Replaces the hover tooltip: content here can be long, scrolled,
 * selected and dismissed.
 */
export function Popover({
  anchorRef,
  open,
  onClose,
  title,
  children,
  onMouseEnter,
  onMouseLeave,
}: PopoverProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ top: number; left: number } | null>(null);

  const place = useCallback(() => {
    const panel = panelRef.current;
    const anchor = anchorRef.current;
    if (!anchor || !panel) return;
    const a = anchor.getBoundingClientRect();
    const h = panel.offsetHeight;

    const fitsRight = window.innerWidth - a.right >= POPOVER_WIDTH + GAP + EDGE;
    const left = fitsRight
      ? a.right + GAP
      : Math.max(EDGE, a.left - POPOVER_WIDTH - GAP);

    const top = Math.min(
      Math.max(EDGE, a.top + a.height / 2 - h / 2),
      Math.max(EDGE, window.innerHeight - h - EDGE),
    );
    setBox({ top, left });
  }, [anchorRef]);

  useLayoutEffect(() => {
    if (!open) { setBox(null); return; }
    place();
  }, [open, place]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !anchorRef.current?.contains(t)) onClose();
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, onClose, anchorRef, place]);

  if (!open) return null;

  return createPortal(
    <div
      ref={panelRef}
      className="popover"
      role="dialog"
      aria-label={title}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        width: POPOVER_WIDTH,
        top: box?.top ?? 0,
        left: box?.left ?? 0,
        visibility: box ? 'visible' : 'hidden',
      }}
    >
      {children}
    </div>,
    document.body,
  );
}
