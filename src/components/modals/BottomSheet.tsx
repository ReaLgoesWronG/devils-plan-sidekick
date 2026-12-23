import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react';

interface BottomSheetProps {
  isOpen: boolean;
  labelledBy: string;
  onClose: () => void;
  maxHeightClass?: string;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const DISMISS_DISTANCE_PX = 95;
const DISMISS_VELOCITY_PX_MS = 0.55;

/**
 * Shared accessible dark-room BottomSheet primitive:
 * - Native-feeling swipe-to-dismiss from the drag handle or top of scroll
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

  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartYRef = useRef<number | null>(null);
  const dragStartTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!isOpen) {
      setDragY(0);
      setIsDragging(false);
      dragStartYRef.current = null;
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    sheetRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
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
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  const isTargetInsideScrolledContent = (target: EventTarget | null): boolean => {
    let el = target as HTMLElement | null;
    while (el && el !== sheetRef.current) {
      if (el.scrollTop > 2) return true;
      el = el.parentElement;
    }
    return false;
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    if (isTargetInsideScrolledContent(e.target)) return;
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
    setIsDragging(false);

    if (dragY > DISMISS_DISTANCE_PX || (dragY > 36 && velocity > DISMISS_VELOCITY_PX_MS)) {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(8);
      }
      setDragY(0);
      onClose();
    } else {
      setDragY(0);
    }
  };

  if (!isOpen) return null;

  const backdropOpacity = Math.max(0.25, 1 - dragY / 360);

  return (
    <div
      className="animate-sheet-backdrop fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs"
      style={isDragging ? { opacity: backdropOpacity } : undefined}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={onClose}
    >
      <div
        ref={sheetRef}
        tabIndex={-1}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`animate-sheet-up flex ${maxHeightClass} w-full max-w-[430px] flex-col rounded-t-2xl border-t border-white/15 bg-[#1e1e22] outline-none`}
        style={{
          transform: dragY > 0 ? `translateY(${dragY}px)` : undefined,
          transition: isDragging
            ? 'none'
            : 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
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
