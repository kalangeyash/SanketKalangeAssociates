"use client";

import { useContext, useRef } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import VaastuMandala from "@/components/VaastuMandala";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/**
 * Freezes the router context for the exiting tree so AnimatePresence
 * can play the outgoing page while the new route renders.
 */
function FrozenRouter({ children }: { children: React.ReactNode }) {
  const context = useContext(LayoutRouterContext);
  const frozen = useRef(context).current;
  return <LayoutRouterContext.Provider value={frozen}>{children}</LayoutRouterContext.Provider>;
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={pathname}>
        {/* Curtain revealing the incoming page: scaleY 1 → 0, origin top */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-modal flex items-center justify-center bg-void"
          style={{ transformOrigin: "top" }}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0, transition: { duration: 0.5, ease: EASE, delay: 0.02 } }}
          exit={{ scaleY: 0 }}
        />
        {/* Mandala flash at 20% opacity during the reveal */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-modal flex items-center justify-center"
          initial={{ opacity: 0.2 }}
          animate={{ opacity: 0, transition: { duration: 0.6, ease: "easeOut" } }}
          exit={{ opacity: 0 }}
        >
          <VaastuMandala
            className="h-[min(640px,80vw)] w-[min(640px,80vw)]"
            strokeOpacity={0.2}
            rotate={false}
          />
        </motion.div>
        {/* Curtain covering the outgoing page: scaleY 0 → 1, origin bottom */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-modal bg-void"
          style={{ transformOrigin: "bottom" }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1, transition: { duration: 0.5, ease: EASE } }}
        />
        <FrozenRouter>{children}</FrozenRouter>
      </motion.div>
    </AnimatePresence>
  );
}
