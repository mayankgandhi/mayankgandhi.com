import { motion } from "motion/react";

import { APPS, isRole, type AppEntry } from "../../content/apps";
import { Squircle } from "../../lib/squircle";
import { IconArt } from "../AppIcon";

/** "40% less development time" → the figure, and what it counts. Null when there's no figure to lead with. */
function figure(value: string) {
  const m = value.match(/^([$₹£€]?\d[\d.,]*[%KMB]?\+?)\s+(.+)$/);
  return m ? { number: m[1], label: m[2] } : null;
}

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** "February 2023 to July 2025" → the two ends, counted in months. Null if it isn't written that way. */
function span(entry: AppEntry) {
  const when = entry.facts?.find((f) => f.label === "When")?.value ?? "";
  const ends = [...when.matchAll(/([A-Za-z]+) (\d{4})/g)].map((m) => Number(m[2]) * 12 + MONTHS.indexOf(m[1].toLowerCase()));
  return ends.length === 2 && ends.every((n) => !Number.isNaN(n)) ? { start: ends[0], end: ends[1] + 1 } : null;
}

/** Whether an entry has the facts to fill a card: a role, and at least one figure. */
export function hasRoleCard(entry: AppEntry) {
  if (entry.live || entry.screens || entry.browser) return false;
  const facts = entry.facts ?? [];
  // A role has a Role and a When; a product I made has screens or its own splash instead.
  return ["Role", "When"].every((l) => facts.some((f) => f.label === l)) && facts.some((f) => figure(f.value));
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


            <Timeline entry={entry} light={light} dim={dim} rule={rule} />
          </div>
        </Squircle>
      </motion.div>
    </div>
  );
}

/**
 * Every role on one line of years, with this one filled in: where it sits in the whole
 * stretch, and how long it lasted, without a sentence about either.
 */
function Timeline({ entry, light, dim, rule }: { entry: AppEntry; light: boolean; dim: string; rule: string }) {
  const roles = APPS.filter(isRole).flatMap((e) => {
    const s = span(e);
    return s ? [{ id: e.id, name: e.name, ...s }] : [];
  });
  if (roles.length < 2 || !roles.some((r) => r.id === entry.id)) return null;
  const from = Math.min(...roles.map((r) => r.start));
  const to = Math.max(...roles.map((r) => r.end));
  const pct = (n: number) => `${((n - from) / (to - from)) * 100}%`;
  return (
    <div aria-hidden>
      <span className={`mt-[22px] block h-px w-full ${rule}`} />
      <div className="relative mt-[18px] h-[6px]">
        {roles.map((r) => {
          const on = r.id === entry.id;
          return (
            <motion.span
              key={r.id}
              className={`absolute inset-y-0 rounded-full ${on ? (light ? "bg-neutral-900" : "bg-white") : light ? "bg-neutral-900/15" : "bg-white/25"}`}
              style={{ left: pct(r.start), width: `calc(${pct(r.end)} - ${pct(r.start)} - 3px)`, transformOrigin: "0 50%" }}
              initial={on ? { scaleX: 0 } : false}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          );
        })}
      </div>
      <div className={`mt-[8px] flex justify-between text-[11px] font-medium tabular-nums ${dim}`}>
        <span>{Math.floor(from / 12)}</span>
        <span>{Math.floor((to - 1) / 12)}</span>
      </div>
    </div>
  );
}
