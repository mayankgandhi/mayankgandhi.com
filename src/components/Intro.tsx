import { motion } from "motion/react";

import { ABOUT, ALL_ENTRIES, type AppEntry } from "../content/apps";
import { SITE } from "../content/site";
import { IconArt } from "./AppIcon";
import { BIG_BUTTON, SECONDARY, buttonVariants } from "./DetailPanel";

const item = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.35 } },
};

/**
 * What the page says before any app is open. The phone is the fun part, but someone with
 * thirty seconds should not have to tap anything to learn who this is and where to start.
 */
export function Intro({ onOpen }: { onOpen: (entry: AppEntry, source: string) => void }) {
  const start = ALL_ENTRIES.find((e) => e.id === SITE.intro.start);
  return (
    <motion.div
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.05, delayChildren: 0.08 }}
      className="flex flex-col gap-5 text-[15px] leading-[1.6]"
    >
      <motion.h1 variants={item} className="text-balance text-[clamp(40px,4vw,56px)] font-medium leading-[1.02] tracking-[-0.035em]">
        {SITE.intro.heading}
      </motion.h1>
      <motion.p variants={item} className="text-[19px] leading-[1.45] text-foreground/80">
        {SITE.intro.body}
      </motion.p>
      <motion.div variants={item} className="mt-3 flex flex-wrap items-center gap-2">
        {start && (
          <button
            type="button"
            onClick={() => onOpen(start, "intro")}
            className={buttonVariants({
              size: "lg",
              className: `${BIG_BUTTON} bg-foreground pl-3 text-background hover:bg-foreground/85 hover:shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)]`,
            })}
          >
            <span className="size-7 shrink-0">
              <IconArt entry={start} size={28} />
            </span>
            Start with {start.name}
          </button>
        )}
        <button
          type="button"
          onClick={() => onOpen(ABOUT, "intro")}
          className={buttonVariants({ size: "lg", className: `${BIG_BUTTON} ${SECONDARY}` })}
        >
          About me
        </button>
      </motion.div>
      <motion.p variants={item} className="mt-2 text-[14px] text-foreground/65">
        {SITE.about.tagline}
      </motion.p>
    </motion.div>
  );
}
