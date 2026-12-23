import type { ReactNode } from "react";
import { motion } from "motion/react";

import { SHAPE, Squircle } from "../../lib/squircle";
import { GRID, LABEL, WIDGET } from "./constants";
import { SITE } from "../../content/site";
import { asset } from "../../lib/asset";

type OpenFrom = (rect: DOMRect) => void;

/** A widget slot two icon rows tall: the widget, then its label like an app icon's. */
function Slot({ label, width, children }: { label: string; width: number | string; children: ReactNode }) {
  return (
    <div className="flex shrink-0 flex-col items-center" style={{ height: 2 * GRID.rowPitch, width }}>
      {children}
      <span className={`mt-[6.5px] ${LABEL}`}>{label}</span>
    </div>
  );
}

function WidgetButton({
  label,
  onOpen,
  height,
  children,
}: {
  label: string;
  onOpen: OpenFrom;
  height: number;
  children: ReactNode;
}) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      whileTap={{ scale: 0.96 }}
      onClick={(e) => onOpen(e.currentTarget.getBoundingClientRect())}
      className="relative w-full cursor-pointer text-left [filter:drop-shadow(0_6px_14px_rgba(0,0,0,0.18))]"
      style={{ height }}
    >
      <Squircle radius={SHAPE.widget.radius} smoothing={SHAPE.widget.smoothing} rim className="absolute inset-0">
        {children}
      </Squircle>
    </motion.button>
  );
}

/**
 * The "me" entry: a medium Maps-style widget with my photo pinned over
 * your city. The maps are static renders set in content/site.ts.
 */
export function MeWidget({ onOpen, dark }: { onOpen: OpenFrom; dark: boolean }) {
  return (
    <Slot label="Find My" width="100%">
      <WidgetButton
        label={`${SITE.name}, currently in ${SITE.city.name}`}
        onOpen={onOpen}
        height={WIDGET.medium.height}
      >
        <img src={asset(SITE.city.map.light)} alt="" draggable={false} className="absolute inset-0 size-full object-cover" />
        <img
          src={asset(SITE.city.map.dark)}
          alt=""
          draggable={false}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${dark ? "opacity-100" : "opacity-0"}`}
        />

        {/* Photo pin, Find My style */}
        <span
          className="absolute -translate-x-1/2 -translate-y-full"
          style={{ left: SITE.city.pin.left, top: SITE.city.pin.top }}
        >
          <span className="location-pulse absolute bottom-[-12px] left-1/2 size-[44px] -translate-x-1/2 rounded-full bg-[#0a84ff]/25" />
          <span className="relative block size-[50px] overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_3px_10px_rgba(0,0,0,0.35)]">
            <img src={asset(SITE.photo)} alt="" draggable={false} className="size-full object-cover" />
          </span>
          <span className="relative mx-auto -mt-[3px] block size-0 border-x-[7px] border-t-[9px] border-x-transparent border-t-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.2)]" />
        </span>

        <span className="absolute inset-x-0 bottom-0 h-[78px] bg-gradient-to-t from-black/50 to-transparent" />
        <span className="absolute bottom-[12px] left-[14px] text-white">
          <span className="block text-[20px] font-bold leading-tight tracking-[-0.4px]">{SITE.name}</span>
          <span className="flex items-center gap-[5px] text-[13px] font-medium text-white/85">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M21.7 2.3a1 1 0 0 0-1.1-.2L2.9 9.8a1 1 0 0 0 .1 1.9l7.6 1.7 1.7 7.6a1 1 0 0 0 1.9.1l7.7-17.7a1 1 0 0 0-.2-1.1Z" />
            </svg>
            Currently in {SITE.city.name}
          </span>
        </span>
        <span className="absolute bottom-[6px] right-[10px] text-[7px] text-white/70">© OpenStreetMap</span>
      </WidgetButton>
    </Slot>
  );
}
