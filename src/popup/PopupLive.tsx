// Popup, live on the page instead of in screenshots: its iPhone home screen, which can be
// pulled wider until it is its web dashboard. Three ways in:
//
//   <PopupScreen />  inside the phone mockup, still, as the app's first screen
//   <PopupMorph />   desktop: the handle on the phone's edge, and the phone that widens
//   <PopupInline />  phones: a card with an iPhone / Web switch
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

import { DEVICE, SCREEN } from "../components/phone/constants";
import { track } from "../lib/analytics";
import { IC } from "./icons";
import { PopupScene, type Frame } from "./scene";
import "./scene.css";

// The phone image's body inside its 450×920pt box, measured from the PNG.
const BODY = { left: 9.33, top: 8.67, width: 431, height: 902.33, bezel: 14.35, radius: 77 };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A spring from 0 to 1 and back, a touch under-damped on the way out so the window lands
 * with a little life, and firmer on the way home.
 */
class Spring {
  p = 0;
  v = 0;
  target = 0;
  private raf = 0;
  private last = 0;
  private landed: (() => void) | null = null;
  constructor(private onFrame: () => void) {}

  go(to: 0 | 1, kick?: number, then?: () => void) {
    this.target = to;
    this.landed = then ?? null;
    if (calm()) {
      this.p = to;
      this.v = 0;
      this.onFrame();
      this.finish();
      return;
    }
    if (kick != null) this.v = kick;
    if (!this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }
  }

  /** Follow a finger: no physics, just where it is. */
  hold(p: number) {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.v = 0;
    this.p = p;
    this.target = p > 0.5 ? 1 : 0;
    this.onFrame();
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.landed = null;
  }

  get moving() {
    return this.raf !== 0;
  }

  private finish() {
    const then = this.landed;
    this.landed = null;
    then?.();
  }

  private tick = (now: number) => {
    const dt = Math.min(0.032, (now - this.last) / 1000 || 0.016);
    this.last = now;
    const k = this.target ? 46 : 62;
    const d = this.target ? 12.6 : 15;
    for (let i = 0; i < 4; i++) {
      this.v += ((this.target - this.p) * k - this.v * d) * (dt / 4);
      this.p += this.v * (dt / 4);
    }
    if (Math.abs(this.target - this.p) < 0.0006 && Math.abs(this.v) < 0.004) {
      this.p = this.target;
      this.v = 0;
      this.raf = 0;
      this.onFrame();
      this.finish();
      return;
    }
    this.onFrame();
    this.raf = requestAnimationFrame(this.tick);
  };
}

/** Redraw when the web font arrives: the tab labels are measured to centre them. */
function onFonts(draw: () => void) {
  let live = true;
  document.fonts?.ready.then(() => live && draw());
  return () => {
    live = false;
  };
}

/** Popup's home screen as the phone mockup shows it. Fills its parent (the phone's screen). */
export function PopupScreen() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    const scene = new PopupScene(el, { chrome: "none" });
    const draw = () => {
      const w = el.clientWidth || SCREEN.width;
      const h = el.clientHeight || SCREEN.height;
      scene.setFrames(
        { x: 0, y: 0, w, h, s: w / SCREEN.width, bez: 0, r: 0 },
        { x: 0, y: 0, w: 1100, h, s: 1, bez: 0, r: 0 },
      );
      scene.render(0);
    };
    draw();
    const off = onFonts(draw);
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => {
      off();
      ro.disconnect();
      scene.destroy();
    };
  }, []);
  return <div ref={host} role="img" aria-label="Popup's home screen, showing a sample shop" className="absolute inset-0" />;
}

export type PopupMorphHandle = {
  /** Widen the phone into the web dashboard. */
  open: () => void;
  /** Bring it back to a phone, then call `then`. Calls it straight away if it already is one. */
  close: (then?: () => void) => void;
  /** Whether it is a browser window, or on its way to one. */
  readonly isWeb: boolean;
};

const CAPTION = {
  phone: "A sample shop. Drag the blue handle to see the web dashboard.",
  web: "Popup's web dashboard, with a sample shop. The iPhone's four tabs became the sidebar. I built this, the iPhone app and the backend under both.",
};

/**
 * Desktop: a handle on the phone's right edge. Drag it (or call `open`) and the phone widens
 * into a browser window showing the same screen as Popup's web dashboard.
 *
 * The phone on the page is a picture of an iPhone, which can't change shape. So the moment
 * the move starts, a phone drawn in CSS takes its place in a layer above the page, exactly
 * over it, and that is what widens. When it comes back, the picture returns.
 */
export const PopupMorph = forwardRef<
  PopupMorphHandle,
  {
    /** The phone mockup's box on the page (450×920pt, scaled). Hidden while the stand-in is out. */
    anchor: RefObject<HTMLElement | null>;
    detail: RefObject<HTMLElement | null>;
    /** Light or dark page, for the caption and switch under the window. */
    theme: "light" | "dark";
    /** Hide the handle, e.g. while a drawer covers the page. */
    hidden?: boolean;
    /** Told when it starts becoming a window, and when it starts coming back. */
    onWeb?: (web: boolean) => void;
  }
>(function PopupMorph({ anchor, detail, theme, hidden = false, onWeb }, ref) {
  const layer = useRef<HTMLDivElement>(null);
  const grip = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const scene = useRef<PopupScene | null>(null);
  const spring = useRef<Spring | null>(null);
  const drag = useRef<{ x: number; p: number; moved: number; lx: number; lt: number; vel: number } | null>(null);
  const idle = useRef(0);
  const [web, setWebState] = useState(false);
  const [ready, setReady] = useState(false);
  const [hint, setHint] = useState(true);
  const webRef = useRef(false);
  const onWebRef = useRef(onWeb);
  onWebRef.current = onWeb;

  const setWeb = useCallback((next: boolean) => {
    if (webRef.current === next) return;
    webRef.current = next;
    setWebState(next);
    onWebRef.current?.(next);
    track("popup_morph", { to: next ? "web" : "phone" });
  }, []);

  /** Where the phone is now, and the window it would become. */
  const frames = useCallback((): [Frame, Frame] | null => {
    const el = anchor.current;
    if (!el) return null;
    const box = el.getBoundingClientRect();
    if (!box.width) return null;
    const k = box.width / DEVICE.width;
    const a: Frame = {
      x: box.left + BODY.left * k,
      y: box.top + BODY.top * k,
      w: BODY.width * k,
      h: BODY.height * k,
      s: k,
      bez: BODY.bezel * k,
      r: BODY.radius * k,
    };
    const vw = document.documentElement.clientWidth;
    const w = Math.min(vw - 96, 1320);
    const b: Frame = { x: (vw - w) / 2, y: a.y, w, h: a.h, s: Math.min(1, a.h / 690, w / 1080), bez: 0, r: 14 };
    return [a, b];
  }, [anchor]);

  /** One frame: the stand-in phone (if it's out), the handle, and the controls under the window. */
  const draw = useCallback(() => {
    const f = frames();
    const s = spring.current;
    if (!f || !s) return;
    const [a, b] = f;
    const q = s.p;
    const out = q > 0.0005 || !!drag.current || s.target === 1;

    // The stand-in exists only while it's needed, so an idle page isn't carrying a second phone.
    if (out && !scene.current && layer.current) {
      const bar = anchor.current?.querySelector<HTMLElement>("[data-status-bar]")?.cloneNode(true) as HTMLElement | undefined;
      if (bar) bar.style.width = `${SCREEN.width}px`;
      scene.current = new PopupScene(layer.current, { chrome: "device", statusBar: bar ?? null });
    }
    if (scene.current) {
      scene.current.setFrames(a, b);
      scene.current.render(q);
    }
    if (!out && scene.current) {
      scene.current.destroy();
      scene.current = null;
    }
    if (anchor.current) anchor.current.style.visibility = scene.current ? "hidden" : "";
    // Clear the copy before the widening frame reaches it, then restore it on return.
    if (detail.current) detail.current.style.opacity = String(1 - clamp(q / 0.24));

    const t = clamp(q);
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const x = a.x + (b.x - a.x) * q;
    const w = a.w + (b.w - a.w) * q;
    const y = a.y + (b.y - a.y) * e;
    const h = a.h + (b.h - a.h) * e;
    if (grip.current) {
      grip.current.style.transform = `translate(${x + w - 28}px,${y + h / 2 - 66}px)`;
      grip.current.setAttribute("aria-valuenow", String(Math.round(t * 100)));
      grip.current.setAttribute("aria-valuetext", t < 0.5 ? "iPhone" : "Web dashboard");
    }
    if (controls.current) {
      const o = clamp((q - 0.55) / 0.35);
      const st = controls.current.style;
      st.opacity = String(o);
      st.visibility = o < 0.01 ? "hidden" : "visible";
      st.top = `${b.y + b.h + 14}px`;
      st.left = `${b.x}px`;
      st.width = `${b.w}px`;
    }
  }, [anchor, detail, frames]);

  // Keep the handle on the phone while the phone is still arriving (it slides aside as the
  // app opens), then stop: nothing moves again until a resize or a drag.
  const follow = useCallback(
    (ms: number) => {
      const until = performance.now() + ms;
      cancelAnimationFrame(idle.current);
      const loop = () => {
        if (!spring.current?.moving && !drag.current) draw();
        if (performance.now() < until) idle.current = requestAnimationFrame(loop);
      };
      idle.current = requestAnimationFrame(loop);
    },
    [draw],
  );

  useEffect(() => {
    spring.current = new Spring(draw);
    follow(1600);
    const shown = window.setTimeout(() => setReady(true), 700);
    const onResize = () => follow(400);
    window.addEventListener("resize", onResize);
    const off = onFonts(draw);
    const box = anchor.current;
    return () => {
      window.clearTimeout(shown);
      window.removeEventListener("resize", onResize);
      off();
      cancelAnimationFrame(idle.current);
      spring.current?.stop();
      scene.current?.destroy();
      scene.current = null;
      if (box) box.style.visibility = "";
    };
  }, [anchor, draw, follow]);

  const go = useCallback(
    (to: 0 | 1, kick?: number, then?: () => void) => {
      setHint(false);
      setWeb(to === 1);
      spring.current?.go(to, kick, then);
    },
    [setWeb],
  );

  useImperativeHandle(
    ref,
    () => ({
      open: () => go(1),
      close: (then) => {
        const s = spring.current;
        if (!s || (s.p < 0.02 && s.target === 0)) then?.();
        else go(0, undefined, then);
      },
      get isWeb() {
        return webRef.current;
      },
    }),
    [go],
  );

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = spring.current;
    if (!s) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    s.stop();
    drag.current = { x: e.clientX, p: s.p, moved: 0, lx: e.clientX, lt: e.timeStamp, vel: 0 };
    e.currentTarget.dataset.on = "true";
    setHint(false);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const f = frames();
    const s = spring.current;
    if (!d || !f || !s) return;
    const [a, b] = f;
    const span = b.x + b.w - (a.x + a.w);
    d.moved = Math.max(d.moved, Math.abs(e.clientX - d.x));
    const dt = e.timeStamp - d.lt;
    if (dt > 0) {
      d.vel += (((e.clientX - d.lx) / span / dt) * 1000 - d.vel) * 0.5;
      d.lx = e.clientX;
      d.lt = e.timeStamp;
    }
    s.hold(clamp(d.p + (e.clientX - d.x) / span));
    setWeb(s.p > 0.5);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const s = spring.current;
    if (!d || !s) return;
    drag.current = null;
    e.currentTarget.dataset.on = "false";
    // A click, not a drag: go to the other end.
    if (d.moved < 5) return go(d.p < 0.5 ? 1 : 0);
    // Let go mid-way: carry on in the direction it was thrown, or to the nearer end.
    go(s.p + d.vel * 0.18 > 0.5 ? 1 : 0, clamp(d.vel, -4, 4));
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowUp" || k === "End") go(1);
    else if (k === "ArrowLeft" || k === "ArrowDown" || k === "Home") go(0);
    else if (k === "Enter" || k === " ") go(webRef.current ? 0 : 1);
    else return;
    e.preventDefault();
  };

  return createPortal(
    <div data-theme={theme} className="pointer-events-none fixed inset-0 z-[35] text-foreground">
      {/* The stand-in phone is built into this layer by hand (see scene.ts). */}
      <div ref={layer} className="absolute inset-0 [&_.ps-dev]:pointer-events-auto" aria-hidden />
      <div
        ref={grip}
        role="slider"
        tabIndex={hidden ? -1 : 0}
        aria-label="Widen the iPhone into Popup's web dashboard"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        data-hint={hint && ready}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className={`popup-grip left-0 top-0 transition-opacity duration-300 ${ready && !hidden ? "pointer-events-auto opacity-100" : "opacity-0"}`}
      >
        <span dangerouslySetInnerHTML={{ __html: IC["move-horizontal"] }} />
      </div>
      <div
        ref={controls}
        className="absolute flex items-center justify-between gap-6"
        style={{ opacity: 0, visibility: "hidden" }}
      >
        <p aria-live="polite" className="max-w-[78ch] text-[13px] leading-5 text-foreground/70">
          {web ? CAPTION.web : ""}
        </p>
        <Switch web={web} onChange={(next) => go(next ? 1 : 0)} />
      </div>
    </div>,
    document.body,
  );
});

/** iPhone / Web, as a two-way switch. */
function Switch({ web, onChange }: { web: boolean; onChange: (web: boolean) => void }) {
  return (
    <div
      role="group"
      aria-label="Show Popup on"
      className="pointer-events-auto relative grid shrink-0 grid-cols-2 rounded-full bg-foreground/10 p-1 text-[14px] font-medium"
    >
      <span
        aria-hidden
        className="absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full bg-background shadow-[0_1px_3px_rgba(0,0,0,0.15)] transition-transform duration-300 ease-out"
        style={{ transform: `translateX(${web ? 100 : 0}%)` }}
      />
      {(["iPhone", "Web"] as const).map((label) => {
        const on = (label === "Web") === web;
        return (
          <button
            key={label}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(label === "Web")}
            className={`relative h-10 min-w-[92px] cursor-pointer rounded-full px-5 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-foreground/40 ${on ? "text-foreground" : "text-foreground/60"}`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

/** The line under the phone while Popup is open on desktop. */
export const POPUP_HINT = CAPTION.phone;

/**
 * Phones: Popup's home as a card the width of the page. The switch widens it into the web
 * dashboard, which is then wider than the card, so it scrolls sideways.
 */
export function PopupInline() {
  const host = useRef<HTMLDivElement>(null);
  const [web, setWeb] = useState(false);
  const spring = useRef<Spring | null>(null);

  useEffect(() => {
    const el = host.current!;
    const scene = new PopupScene(el, { chrome: "none", compact: true });
    const draw = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const s = Math.min(0.6, h / 700);
      scene.setFrames(
        { x: 0, y: 0, w, h, s: w / 393, bez: 0, r: 0 },
        { x: 0, y: 0, w: 1120 * s, h: Math.min(h, 760 * s), s, bez: 0, r: 0 },
      );
      const q = spring.current?.p ?? 0;
      scene.render(q);
      // Only scroll once it is the web page; half-way it would fight the animation.
      el.style.overflowX = q > 0.98 ? "auto" : "hidden";
      if (q < 0.5 && el.scrollLeft) el.scrollLeft = 0;
    };
    spring.current = new Spring(draw);
    draw();
    const off = onFonts(draw);
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => {
      off();
      ro.disconnect();
      spring.current?.stop();
      scene.destroy();
    };
  }, []);

  const change = (next: boolean) => {
    setWeb(next);
    track("popup_morph", { to: next ? "web" : "phone" });
    spring.current?.go(next ? 1 : 0);
  };

  return (
    <section aria-label="Popup, live" className="max-w-[430px]">
      <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-foreground/65">
        Live demo · sample data
      </p>
      <div className="mb-3 flex flex-col gap-2">
        <Switch web={web} onChange={change} />
        <p aria-live="polite" className="text-[13px] leading-snug text-foreground/75">
          {web ? "Swipe sideways to see the full dashboard." : "Same shop, two views. Choose Web to see it widen."}
        </p>
      </div>
      <div
        ref={host}
        data-popup-preview=""
        role={web ? "region" : "img"}
        tabIndex={web ? 0 : undefined}
        aria-label={web ? "Popup web dashboard, sample shop. Scroll horizontally for the full view." : "Popup’s iPhone home screen, showing a sample shop"}
        className="relative h-[clamp(380px,66dvh,620px)] w-full overflow-hidden rounded-[22px] bg-[#fff6e9] shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_10px_28px_-12px_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2"
      />
    </section>
  );
}
