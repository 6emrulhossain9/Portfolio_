'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

type TearPhase = 'idle' | 'covering' | 'revealing';

interface PaperTransitionContextValue {
  navigateWithTear: (href: string) => void;
  phase: TearPhase;
}

const PaperTransitionContext = createContext<PaperTransitionContextValue>({
  navigateWithTear: () => {},
  phase: 'idle',
});

export function usePaperTransition() {
  return useContext(PaperTransitionContext);
}

interface PaperLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
}

export function PaperLink({ href, onClick, children, ...rest }: PaperLinkProps) {
  const { navigateWithTear } = usePaperTransition();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    if (href.startsWith('/')) {
      event.preventDefault();
      navigateWithTear(href);
    }
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}

export function PaperTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<TearPhase>('idle');
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const navigateWithTear = useCallback(
    (href: string) => {
      if (href === pathname) {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }

      if (prefersReduced) {
        router.push(href);
        return;
      }

      clearTimers();
      setPhase('covering');

      const t1 = window.setTimeout(() => {
        router.push(href);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 360);

      const t2 = window.setTimeout(() => {
        setPhase('revealing');
      }, 430);

      const t3 = window.setTimeout(() => {
        setPhase('idle');
      }, 940);

      timersRef.current = [t1, t2, t3];
    },
    [clearTimers, pathname, prefersReduced, router]
  );

  return (
    <PaperTransitionContext.Provider value={{ navigateWithTear, phase }}>
      {/* Smooth page sheet unfold keyed by pathname */}
      <motion.div
        key={pathname}
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex min-h-screen flex-col"
      >
        {children}
      </motion.div>

      {/* 1:1 Niccolò Miranda Torn-Paper Page Transition Curtain */}
      <AnimatePresence>
        {phase !== 'idle' && (
          <motion.div
            aria-hidden="true"
            initial={{ y: '108%' }}
            animate={phase === 'covering' ? { y: '0%' } : { y: '-115%' }}
            exit={{ y: '-115%' }}
            transition={{
              duration: phase === 'covering' ? 0.36 : 0.5,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="no-print pointer-events-none fixed inset-0 z-[70] flex flex-col"
          >
            {/* Jagged Torn Cream-Paper Top Edge */}
            <svg
              viewBox="0 0 1440 72"
              preserveAspectRatio="none"
              className="-mb-[1px] h-10 w-full shrink-0 sm:h-14"
            >
              <path
                d="M0,72 L0,44 L38,32 L76,48 L124,22 L176,38 L228,16 L284,42 L338,24 L394,46 L458,18 L516,36 L578,12 L642,39 L706,20 L768,44 L832,14 L896,35 L954,18 L1018,41 L1082,16 L1144,38 L1206,21 L1272,46 L1336,24 L1392,40 L1440,26 L1440,72 Z"
                fill="#DDD6CC"
              />
              <path
                d="M0,72 L0,54 L42,42 L84,56 L132,34 L184,49 L236,28 L292,53 L346,36 L402,55 L464,31 L524,48 L586,25 L648,50 L714,33 L774,54 L838,26 L902,47 L962,31 L1026,52 L1088,29 L1152,50 L1214,34 L1278,56 L1344,36 L1398,52 L1440,39 L1440,72 Z"
                fill="#1B1B19"
              />
            </svg>

            {/* Dark Carbon Ink Sheet */}
            <div className="flex flex-1 items-center justify-center bg-ink">
              <span className="font-blackletter text-3xl text-paper/75 sm:text-4xl">
                The Paper Portfolio
              </span>
            </div>

            {/* Jagged Torn Cream-Paper Bottom Edge */}
            <svg
              viewBox="0 0 1440 72"
              preserveAspectRatio="none"
              className="-mt-[1px] h-10 w-full shrink-0 rotate-180 sm:h-14"
            >
              <path
                d="M0,72 L0,44 L38,32 L76,48 L124,22 L176,38 L228,16 L284,42 L338,24 L394,46 L458,18 L516,36 L578,12 L642,39 L706,20 L768,44 L832,14 L896,35 L954,18 L1018,41 L1082,16 L1144,38 L1206,21 L1272,46 L1336,24 L1392,40 L1440,26 L1440,72 Z"
                fill="#DDD6CC"
              />
              <path
                d="M0,72 L0,54 L42,42 L84,56 L132,34 L184,49 L236,28 L292,53 L346,36 L402,55 L464,31 L524,48 L586,25 L648,50 L714,33 L774,54 L838,26 L902,47 L962,31 L1026,52 L1088,29 L1152,50 L1214,34 L1278,56 L1344,36 L1398,52 L1440,39 L1440,72 Z"
                fill="#1B1B19"
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </PaperTransitionContext.Provider>
  );
}
