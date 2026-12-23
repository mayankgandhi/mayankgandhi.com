import { motion } from "motion/react";

import type { AppEntry } from "../../content/apps";
import { Squircle } from "../../lib/squircle";
import { IconArt } from "../AppIcon";

/** "40% less development time" → the figure, and what it counts. Null when there's no figure to lead with. */
function figure(value: string) {
  const m = value.match(/^([$₹£€]?\d[\d.,]*[%KMB]?\+?)\s+(.+)$/);
  return m ? { number: m[1], label: m[2] } : null;
}

/** Whether an entry has the facts to fill a card: a role, and at least one figure. */
export function hasRoleCard(entry: AppEntry) {
  const facts = entry.facts ?? [];
  return facts.some((f) => f.label === "Role") && facts.some((f) => figure(f.value));
}

/**
 * A place I worked, as a pass in the phone: the company, the role, the dates and the one or
 * two numbers that matter, all drawn from the entry's `facts`. Used when there are no screens
 * to show (an employer's app isn't mine to screenshot), so the phone still says something.
 */
export function RoleCard({ entry }: { entry: AppEntry }) {
  const light = entry.scheme === "light";
  const facts = entry.facts ?? [];
  const role = facts.find((f) => f.label === "Role")?.value;
  const when = facts.find((f) => f.label === "When")?.value;
  const figures = facts.flatMap((f) => {
    const fig = figure(f.value);
    return fig ? [{ ...fig, name: f.label }] : [];
  });
  const dim = light ? "text-neutral-900/60" : "text-white/65";
  const rule = light ? "bg-neutral-900/10" : "bg-white/15";
  const eyebrow = `text-[11px] font-semibold uppercase tracking-[0.08em] ${dim}`;

  return (
    <div className={`flex size-full flex-col justify-center px-[16px] pb-[34px] pt-[54px] ${light ? "text-neutral-900" : "text-white"}`}>
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.16, type: "spring", stiffness: 240, damping: 26 }}
        className="[filter:drop-shadow(0_18px_32px_rgba(0,0,0,0.18))]"
      >
        <Squircle
          radius={34}
          smoothing={0.6}
          rim
          glass={light ? "bg-white/75 backdrop-blur-xl" : "bg-white/[0.11] backdrop-blur-xl"}
          className="relative"
        >
          <div className="relative flex flex-col px-[22px] pb-[22px] pt-[20px]">
            <div className="flex items-center gap-[12px]">
              <span className="size-[44px] shrink-0 [filter:drop-shadow(0_2px_6px_rgba(0,0,0,0.14))]">
                <IconArt entry={entry} size={44} />
              </span>
              <span className="text-[20px] font-semibold tracking-[-0.4px]">{entry.name}</span>
            </div>

            <p className={`mt-[26px] ${eyebrow}`}>Role</p>
            <p className="mt-[2px] text-[30px] font-bold leading-[1.1] tracking-[-0.8px]">{role}</p>
            {when && <p className={`mt-[8px] text-[15px] tracking-[-0.2px] ${dim}`}>{when}</p>}

            <span className={`mt-[22px] h-px w-full ${rule}`} />

            <div className="mt-[18px] grid grid-cols-2 gap-x-[16px] gap-y-[18px]">
              {figures.map((f, i) => (
                <motion.div
                  key={f.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34 + i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className={eyebrow}>{f.name}</p>
                  <p className="mt-[2px] text-[40px] font-bold leading-[1] tracking-[-1.4px] tabular-nums">{f.number}</p>
                  <p className={`mt-[5px] text-[14px] leading-[18px] tracking-[-0.1px] ${dim}`}>{f.label}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </Squircle>
      </motion.div>
    </div>
  );
}
