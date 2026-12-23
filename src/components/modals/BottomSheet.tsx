import { useCallback, useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react';

interface BottomSheetProps {
  isOpen: boolean;
  labelledBy: string;
  onClose: () => void;
  maxHeightClass?: string;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const DISMISS_DISTANCE_PX = 90;
const DISMISS_VELOCITY_PX_MS = 0.5;
const EXIT_DURATION_MS = 230;

/**
 * Shared accessible dark-room BottomSheet primitive:
 * - Native-feeling swipe-to-dismiss with smooth slide-down exit animation
 * - Escape key dismissal + Tab/Shift+Tab focus trapping
 * - Background scroll lock while open + focus restoration on close
 */
export function BottomSheet({
  isOpen,
  labelledBy,
  onClose,
  maxHeightClass = 'max-h-[84vh]',
  children,
}: BottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  const [hasEntered, setHasEntered] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isDismissing, setIsDismissing] = useState(false);
  const dragStartYRef = useRef<number | null>(null);
  const dragStartTimeRef = useRef<number>(0);

  const triggerAnimatedClose = useCallback(() => {
    if (isDismissing) return;
    setIsDragging(false);
    setIsDismissing(true);
    if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    exitTimerRef.current = window.setTimeout(() => {
      setIsDismissing(false);
      setDragY(0);
      onClose();
    }, EXIT_DURATION_MS);
  }, [isDismissing, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setHasEntered(false);
      setDragY(0);
      setIsDragging(false);
      setIsDismissing(false);
      dragStartYRef.current = null;
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      return;
    }

    // Clear the entrance animation class once it finishes so inline transform works freely for drag & exit
    const enterTimer = window.setTimeout(() => setHasEntered(true), 400);

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    sheetRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        triggerAnimatedClose();
        return;
      }

      if (e.key === 'Tab' && sheetRef.current) {
        const focusables = Array.from(
          sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || document.activeElement === sheetRef.current) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(enterTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, triggerAnimatedClose]);

  const isTargetInsideScrolledContent = (target: EventTarget | null): boolean => {
    let el = target as HTMLElement | null;
    while (el && el !== sheetRef.current) {
      if (el.scrollTop > 2) return true;
      el = el.parentElement;
    }
    return false;
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (isDismissing || e.touches.length !== 1) return;
    if (isTargetInsideScrolledContent(e.target)) return;
    setHasEntered(true);
    dragStartYRef.current = e.touches[0].clientY;
    dragStartTimeRef.current = performance.now();
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null || e.touches.length !== 1) return;
    const delta = e.touches[0].clientY - dragStartYRef.current;
    if (delta > 6) {
      setIsDragging(true);
      setDragY(delta);
    } else if (isDragging) {
      setDragY(0);
    }
  };

  const handleTouchEnd = () => {
    if (dragStartYRef.current === null) return;
    const elapsed = Math.max(1, performance.now() - dragStartTimeRef.current);
    const velocity = dragY / elapsed;

    dragStartYRef.current = null;

    if (dragY > DISMISS_DISTANCE_PX || (dragY > 36 && velocity > DISMISS_VELOCITY_PX_MS)) {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(8);
      }
      triggerAnimatedClose();
    } else {
      setIsDragging(false);
      setDragY(0);
    }
  };

  if (!isOpen) return null;

  const backdropOpacity = isDismissing
    ? 0
    : isDragging
    ? Math.max(0.2, 1 - dragY / 380)
    : 1;

  const sheetTransform = isDismissing
    ? 'translateY(100%)'
    : dragY > 0
    ? `translateY(${dragY}px)`
    : 'translateY(0)';

  const sheetTransition = isDragging
    ? 'none'
    : isDismissing
    ? `transform ${EXIT_DURATION_MS}ms cubic-bezier(0.32, 0.72, 0, 1)`
    : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)';

  return (
    <div
      className={`${!hasEntered && !isDismissing ? 'animate-sheet-backdrop ' : ''}fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs`}
      style={{
        opacity: backdropOpacity,
        transition: isDragging ? 'none' : `opacity ${EXIT_DURATION_MS}ms ease-out`,
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={triggerAnimatedClose}
    >
      <div
        ref={sheetRef}
        tabIndex={-1}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`${!hasEntered && !isDismissing ? 'animate-sheet-up ' : ''}flex ${maxHeightClass} w-full max-w-[430px] flex-col rounded-t-2xl border-t border-white/15 bg-[#1e1e22] outline-none`}
        style={{
          transform: hasEntered || isDragging || isDismissing ? sheetTransform : undefined,
          transition: hasEntered || isDragging || isDismissing ? sheetTransition : undefined,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Handle Pill */}
        <div className="flex cursor-grab justify-center pt-3 pb-1.5 active:cursor-grabbing">
          <div className="h-1.5 w-11 rounded-full bg-white/25" aria-hidden="true" />
        </div>
        {children}
      </div>
    </div>
  );
}
