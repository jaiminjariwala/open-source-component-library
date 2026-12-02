'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const RESET_MASK_DELAY_MS = 900;
const RESET_ICON_DELAY_MS = 1325;

const CARD_NUMBER = {
  prefix: '4485',
  middleA: '1996',
  middleB: '2057',
  suffix: '7516',
};

const transitionFor = (delay = 0) => ({
  duration: 0.34,
  ease: [0.22, 1, 0.36, 1] as const,
  delay,
});

function EyeGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7">
      <path
        d="M2.8 12C4.9 8.3 8 6.5 12 6.5C16 6.5 19.1 8.3 21.2 12C19.1 15.7 16 17.5 12 17.5C8 17.5 4.9 15.7 2.8 12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.6" fill="currentColor" />
    </svg>
  );
}

function CopyGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7">
      <path
        d="M8.6 5.5H14.1L17.9 9.3V17.8C17.9 19 17.1 19.8 15.9 19.8H8.6C7.4 19.8 6.6 19 6.6 17.8V7.5C6.6 6.3 7.4 5.5 8.6 5.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M13.9 5.7V9.4H17.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M5 8.1V15.9C5 18.2 6.1 19.4 8.4 19.4H12.3"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.1"
      />
    </svg>
  );
}

function CheckGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7">
      <path
        d="M6 12.5L10.2 16.8L18 7.8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.7"
      />
    </svg>
  );
}

function AnimatedNumberGroup({
  hiddenValue,
  visibleValue,
  revealed,
  delay = 0,
}: {
  hiddenValue: string;
  visibleValue: string;
  revealed: boolean;
  delay?: number;
}) {
  return (
    <span className="relative inline-flex h-[1.05em] w-[4.8ch] items-center justify-center">
      <motion.span
        className="absolute inset-0 flex items-center justify-center"
        animate={
          revealed
            ? { opacity: 0, y: -8, filter: 'blur(5px)', scale: 0.96 }
            : { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }
        }
        transition={transitionFor(delay)}
      >
        {hiddenValue}
      </motion.span>
      <motion.span
        className="flex items-center justify-center"
        animate={
          revealed
            ? { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }
            : { opacity: 0, y: 8, filter: 'blur(5px)', scale: 1.04 }
        }
        transition={transitionFor(delay)}
      >
        {visibleValue}
      </motion.span>
    </span>
  );
}

type ButtonState = 'peek' | 'copy' | 'copied';

export default function MaskedCardField() {
  const [revealed, setRevealed] = useState(false);
  const [buttonState, setButtonState] = useState<ButtonState>('peek');
  const maskTimeoutRef = useRef<number | null>(null);
  const iconTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (maskTimeoutRef.current !== null) {
        window.clearTimeout(maskTimeoutRef.current);
      }

      if (iconTimeoutRef.current !== null) {
        window.clearTimeout(iconTimeoutRef.current);
      }
    };
  }, []);

  const handleAction = async () => {
    if (buttonState === 'copied') return;

    if (buttonState === 'peek') {
      setRevealed(true);
      setButtonState('copy');
      return;
    }

    try {
      await navigator.clipboard.writeText(
        `${CARD_NUMBER.prefix} ${CARD_NUMBER.middleA} ${CARD_NUMBER.middleB} ${CARD_NUMBER.suffix}`
      );
    } catch {
      // Ignore clipboard failures in preview environments.
    }

    setButtonState('copied');

    if (maskTimeoutRef.current !== null) {
      window.clearTimeout(maskTimeoutRef.current);
    }

    if (iconTimeoutRef.current !== null) {
      window.clearTimeout(iconTimeoutRef.current);
    }

    maskTimeoutRef.current = window.setTimeout(() => {
      setRevealed(false);
    }, RESET_MASK_DELAY_MS);

    iconTimeoutRef.current = window.setTimeout(() => {
      setButtonState('peek');
    }, RESET_ICON_DELAY_MS);
  };

  const buttonClasses =
    buttonState === 'peek'
      ? 'bg-[#ECECFF] text-[#5A5BDF] shadow-[inset_0_1px_0_rgba(255,255,255,0.72)]'
      : buttonState === 'copy'
        ? 'bg-[#CFF9D1] text-[#29BE52] shadow-[inset_0_1px_0_rgba(255,255,255,0.72)]'
        : 'bg-[#34C759] text-white shadow-[0_8px_18px_rgba(52,199,89,0.28)]';

  return (
    <div className="relative flex min-h-[820px] items-center justify-center overflow-hidden bg-white px-8 py-20 font-sans">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(246,247,252,0.96)_0%,rgba(255,255,255,1)_64%)]" />

      <motion.div
        className="relative z-10 w-full max-w-[610px]"
        animate={{ y: revealed ? -6 : 0 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="rounded-[30px] border-[2px] border-[#E7E7F2] bg-[linear-gradient(180deg,#ffffff_0%,#fbfbfe_100%)] p-[8px] shadow-[0_16px_34px_rgba(231,233,243,0.4)]">
          <div className="relative flex h-[84px] items-center rounded-[24px] bg-white pl-[28px] pr-[92px]">
            <div
              className="flex items-center gap-[0.38em] text-[28px] font-[540] leading-none tracking-[-0.055em] text-[#222327] sm:text-[34px]"
              style={{ fontFeatureSettings: '"tnum" 1' }}
            >
              <span className="inline-flex w-[4.7ch] justify-center">{CARD_NUMBER.prefix}</span>
              <AnimatedNumberGroup
                hiddenValue="xxxx"
                visibleValue={CARD_NUMBER.middleA}
                revealed={revealed}
                delay={0}
              />
              <AnimatedNumberGroup
                hiddenValue="xxxx"
                visibleValue={CARD_NUMBER.middleB}
                revealed={revealed}
                delay={0.06}
              />
              <span className="inline-flex w-[4.7ch] justify-center">{CARD_NUMBER.suffix}</span>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleAction}
              className={`absolute right-[8px] top-1/2 flex h-[68px] w-[68px] -translate-y-1/2 items-center justify-center rounded-[20px] transition-colors duration-300 ${buttonClasses}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={buttonState}
                  initial={{ opacity: 0, scale: 0.78, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.78, rotate: 10 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex"
                >
                  {buttonState === 'peek' ? (
                    <EyeGlyph />
                  ) : buttonState === 'copy' ? (
                    <CopyGlyph />
                  ) : (
                    <CheckGlyph />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
