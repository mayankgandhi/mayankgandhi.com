import type { ReactNode } from "react";
import { motion } from "motion/react";

import { SHAPE, Squircle } from "../../lib/squircle";
import { GRID, LABEL, WIDGET } from "./constants";
import type { AppEntry } from "../../content/apps";
import { SITE } from "../../content/site";
import { IconArt } from "../AppIcon";
import { asset } from "../../lib/asset";

type OpenFrom = (rect: DOMRect) => void;

/** A widget slot two icon rows tall: the widget, then its label like an app icon's. */
function Slot({ label, width, height = 2 * GRID.rowPitch, children }: { label: string; width: number | string; height?: number | string; children: ReactNode }) {
  return (
    <div className="flex shrink-0 flex-col items-center" style={{ height, width }}>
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
  height: number | string;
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
    <Slot label="About me" width="100%" height={`var(--me-slot, ${2 * GRID.rowPitch}px)`}>
      <WidgetButton
        label={`About ${SITE.name}, based in ${SITE.city.name}`}
        onOpen={onOpen}
        height={`var(--me-height, ${WIDGET.medium.height}px)`}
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
            Based in {SITE.city.name}
          </span>
        </span>
        <span className="absolute bottom-[6px] right-[10px] text-[7px] text-white/70">© OpenStreetMap</span>
      </WidgetButton>
    </Slot>
  );
}

/** Popup's bag, from its brand kit: two straps, and the one piece of stock as a dot. */
function Tote({ size }: { size: number }) {
  return (
    <svg width={size} height={(size * 481) / 388} viewBox="0 0 388 481" aria-hidden>
      <path
        fill="none"
        stroke="#FFF6E9"
        strokeWidth="14.8"
        d="M83.5 226a110.5 218.5 0 0 1 221 0M112.5 226a81.5 190 0 0 1 163 0"
      />
      <path fill="#FFF6E9" d="M0 212H388V405a76 76 0 0 1-76 76H76a76 76 0 0 1-76-76Z" />
      <circle cx="194" cy="346.5" r="56.5" fill="#FF5A4E" />
    </svg>
  );
}

/** Small widget for the main thing on this phone: Popup, in its own colours. */
export function PopupWidget({ entry, onOpen }: { entry: AppEntry; onOpen: OpenFrom }) {
  return (
    <Slot label={entry.name} width={WIDGET.small.size}>
      <WidgetButton label={`${entry.name}: ${entry.tagline}`} onOpen={onOpen} height={WIDGET.small.size}>
        <span className="absolute inset-0 flex flex-col justify-between bg-[#2340e8] p-[14px] text-[#fff6e9]">
          <Tote size={34} />
          <span>
            <span className="block text-[19px] font-bold leading-[22px] tracking-[-0.5px]">
              One stock,
              <br />
              two shops.
            </span>
            <span className="mt-[5px] block text-[12px] font-medium leading-[15px] text-[#fff6e9]/75">
              iPhone, web and backend
            </span>
          </span>
        </span>
      </WidgetButton>
    </Slot>
  );
}

/** Small widget for the résumé in one glance: how long, and where. Opens the About page. */
export function ExperienceWidget({
  places,
  dark,
  onOpen,
}: {
  /** The places worked, newest first: their icons sit along the top. */
  places: AppEntry[];
  dark: boolean;
  onOpen: OpenFrom;
}) {
  return (
    <Slot label="Experience" width={WIDGET.small.size}>
      <WidgetButton
        label={`Experience: ${SITE.experience.figure} ${SITE.experience.label}, at ${places.map((p) => p.name).join(", ")}`}
        onOpen={onOpen}
        height={WIDGET.small.size}
      >
        <span
          className={`absolute inset-0 flex flex-col justify-between p-[14px] transition-colors duration-700 ${dark ? "bg-[#1c1c1e] text-white" : "bg-white text-neutral-900"}`}
        >
          <span className="flex gap-[6px]">
            {places.map((p) => (
              <span key={p.id} className="size-[30px] [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.18))]">
                <IconArt entry={p} size={30} />
              </span>
            ))}
          </span>
          <span>
            <span className="block text-[30px] font-bold leading-[32px] tracking-[-1px] tabular-nums">
              {SITE.experience.figure}
            </span>
            <span className={`mt-[2px] block text-[12px] font-medium leading-[15px] ${dark ? "text-white/60" : "text-neutral-900/60"}`}>
              {SITE.experience.label}
            </span>
          </span>
        </span>
      </WidgetButton>
    </Slot>
  );
}
