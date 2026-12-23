// Popup's home screen, drawn live, on a page that can be any width between an iPhone and a
// browser window. Every piece is one element with a place on the phone and a place on the
// web; `render(q)` puts each where it belongs for a progress q from 0 (phone) to 1 (web).
//
// It is drawn by hand rather than in React because all of it moves every frame: one
// requestAnimationFrame writes a few inline styles per element, and nothing re-renders.
//
// The layout, colours, type and navigation follow Popup's own code (the home feed that both
// its iPhone app and its web dashboard draw from). The shop, its orders and its numbers are
// made up.
import { IC } from "./icons";

/** Where a device sits, in the host's pixels. `s` is pixels per point; `bez` the bezel's width. */
export type Frame = { x: number; y: number; w: number; h: number; s: number; bez: number; r: number };

export type SceneOptions = {
  /**
   * "device": draw the whole phone (body, buttons, Dynamic Island) so it can widen into a
   * browser window. "none": draw only what's on the screen; something else supplies the phone.
   */
  chrome: "device" | "none";
  /** A phone-sized page: no status bar or island of its own, tighter tab bar. */
  compact?: boolean;
  /** A status bar to carry on the screen and fade away as the phone widens. */
  statusBar?: HTMLElement | null;
};

type Box = { x: number; y: number; w: number; h: number; fs: number; c?: string; bg?: string; r: number; o: number };
type Span = [number, number];
type Part = {
  name: string;
  el: HTMLDivElement;
  /** The stretch of q over which it moves and resizes. */
  win: Span;
  /** The stretch over which it fades, when that differs. */
  fade: Span;
  /** Its own stretch for sliding sideways, and for changing colour. */
  wx?: Span;
  col?: Span;
  /** Fades out and back in between two stretches, so labels don't cross each other. */
  dip?: [number, number, number, number];
  A?: Box;
  B?: Box;
};
type Spec = [x: number, y: number, w: number, h: number, fs?: number, c?: string, bg?: string, r?: number, o?: number];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const seg = (w: Span, q: number) => ease(clamp((q - w[0]) / (w[1] - w[0])));
const hex = (h: string) => [
  ...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
  h.length > 7 ? parseInt(h.slice(7), 16) / 255 : 1,
];
function mix(from: string, to: string, t: number) {
  const a = hex(from);
  const b = hex(to);
  return `rgba(${[0, 1, 2].map((i) => Math.round(lerp(a[i], b[i], t)))},${lerp(a[3], b[3], t).toFixed(3)})`;
}

// Popup's palette (docs/brand/tokens.json in its repo).
const CREAM = "#FFF6E9";
const INK = "#111111";
const MUTED = "#67635F";
const COBALT = "#2340E8";
const WHITE = "#FFFFFF";
const CLEAR = "#FFFFFF00";

// The wordmark: a ring and a bar make every letter, and the "o" is a solid dot.
const P = "M0 100a100 100 0 1 1 60 91.65V269H0Zm60 0a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z";
const U = "M0 3H60V108a32 32 0 0 0 64 0V3H184V108a92 92 0 0 1-184 0Z";
const WORDMARK = `<svg viewBox="0 0 984 269" class="ic" aria-hidden="true"><g fill="${COBALT}" fill-rule="evenodd"><path d="${P}"/><circle cx="300" cy="100" r="100" fill="#FF5A4E"/><path d="${P}" transform="translate(400)"/><path d="${U}" transform="translate(600)"/><path d="${P}" transform="translate(784)"/></g></svg>`;

/** The sample shop's orders: initials, name, order number, age, items, total, needs action, new. */
const ORDERS: [string, string, string, string, string, string, boolean, boolean][] = [
  ["PI", "Priya Iyer", "MIT-1042", "8m ago", "3 items", "₹1,950.00", true, true],
  ["RK", "Rohan Khanna", "MIT-1041", "32m ago", "1 item", "₹650.00", true, false],
  ["MS", "Maya Singh", "MIT-1039", "2h ago", "2 items", "₹1,280.00", true, false],
  ["SQ", "Sana Qureshi", "MIT-1038", "3h ago", "1 item", "₹480.00", true, false],
  ["AN", "Aarav Nair", "MIT-1036", "Yesterday", "2 items", "₹1,100.00", false, false],
];

/** Popup's navigation, in its own order. The first four are the iPhone's tabs; the rest sit under More. */
const NAV: [string, string][] = [
  ["Home", "house"],
  ["Orders", "clipboard-list"],
  ["Products", "package"],
  ["Settlements", "wallet"],
  ["Purchases", "shopping-cart"],
  ["Customers", "users"],
  ["Coupons", "ticket-percent"],
  ["Finance", "landmark"],
  ["Insights", "chart-column"],
  ["POS metrics", "receipt"],
  ["Plan", "credit-card"],
  ["Settings", "settings"],
];

const STOREFRONT = `<svg viewBox="0 0 283 168" style="width:100%;display:block;border-radius:1.2em" aria-hidden="true"><rect width="283" height="168" fill="#1F6F5C"/><circle cx="60" cy="150" r="78" fill="#2B8570"/><g transform="translate(34 62)"><path d="M0 0h50v44a14 14 0 0 1-14 14H14A14 14 0 0 1 0 44Z" fill="#F3EBDE"/><path d="M50 10h7a13 13 0 0 1 0 28h-7" fill="none" stroke="#F3EBDE" stroke-width="7"/><g fill="#1F6F5C"><circle cx="13" cy="14" r="2.2"/><circle cx="30" cy="22" r="2.6"/><circle cx="18" cy="37" r="2"/><circle cx="38" cy="42" r="2.3"/><circle cx="40" cy="10" r="1.7"/></g></g><g transform="translate(122 76)"><path d="M0 0h62a31 31 0 0 1-22 40v4H22v-4A31 31 0 0 1 0 0Z" fill="#E2A15C"/><path d="M0 0h62l-1 7H1Z" fill="#C98543"/></g><g transform="translate(216 46)"><path d="M10 0h16v14c14 8 16 22 12 38-3 14-9 22-20 22S1 66-2 52c-4-16-2-30 12-38Z" fill="#9FB8D9"/><path d="M-3 36h42v8H-2Z" fill="#54759F"/></g></svg>`;

/** The iPhone's side buttons, in points from the body's top-left: x side, y, height. */
const BUTTONS: ["l" | "r", number, number][] = [
  ["l", 185, 41.3],
  ["l", 257.3, 67.3],
  ["l", 343, 67.3],
  ["r", 280.7, 106.3],
];

/** The content's stretch of the move: it settles into its web places before the sidebar fills in. */
const BODY: Span = [0.06, 0.52];

let measurer: CanvasRenderingContext2D | null = null;
function textWidth(text: string, size: number) {
  measurer ??= document.createElement("canvas").getContext("2d");
  if (!measurer) return text.length * size * 0.56;
  measurer.font = `600 ${size}px "Plus Jakarta Sans", system-ui, sans-serif`;
  return measurer.measureText(text).width;
}

export class PopupScene {
  private dev: HTMLDivElement;
  private scr: HTMLDivElement;
  private parts: Part[] = [];
  private by: Record<string, Part> = {};
  private buttons: { el: HTMLDivElement; side: "l" | "r"; y: number; h: number }[] = [];
  private pads: Record<string, [number, number, number, number]> = {
    v1: [0, 8, 16, 14],
    v2: [0, 8, 16, 14],
    alert: [14, 0, 18, 0],
    pay: [0, 0, 16, 0],
  };
  private a: Frame | null = null;
  private b: Frame | null = null;
  private url!: HTMLElement;
  private status: HTMLElement | null = null;

  constructor(
    private host: HTMLElement,
    private opts: SceneOptions,
  ) {
    host.classList.add("popup-scene");
    this.dev = document.createElement("div");
    this.dev.className = "ps-dev";
    this.scr = document.createElement("div");
    this.scr.className = "ps-scr";
    this.dev.append(this.scr);
    host.append(this.dev);
    this.build();
  }

  /** Where the phone sits and where the browser window ends up. Call before `render`, and whenever either moves. */
  setFrames(a: Frame, b: Frame) {
    this.a = a;
    this.b = b;
  }

  destroy() {
    this.dev.remove();
    this.host.classList.remove("popup-scene");
  }

  private add(name: string, html: string, cls = "", win: Span = BODY, fade?: Span) {
    const el = document.createElement("div");
    el.className = cls;
    el.innerHTML = html;
    this.scr.append(el);
    const part: Part = { name, el, win, fade: fade ?? win };
    this.parts.push(part);
    this.by[name] = part;
    return part;
  }

  private build() {
    const add = this.add.bind(this);
    const row = `class="ps-row" style="height:100%"`;

    add("list", ""); // the white sheet behind the orders
    add("top", ""); // the cobalt top of the phone, which becomes the white sales card
    add(
      "mark",
      `<div style="width:100%;height:100%;border-radius:50%;background:#1F6F5C;color:#fff;display:grid;place-items:center;font-weight:700;font-size:1.7em">M</div>`,
      "ps-g",
    );
    add("shop", "Mitti Studio", "ps-nl");
    add("dom", "Live · mitti-studio.mypopup.shop", "ps-nl");
    add("i1", IC["external-link"]);
    add("i2", IC["share-2"]);
    add("sl", "Today’s sales", "ps-nl");
    add("amt", "₹8,450.00", "ps-nl ps-num");
    add("cnt", "<b>11 orders</b> · ↗ 6.2% vs ₹7,960.00 yesterday", "ps-nl ps-num");
    add(
      "spark",
      `<svg viewBox="0 0 96 36" preserveAspectRatio="none" class="ic" aria-hidden="true"><path d="M2 27 17 21 32 15 48 25 63 9 78 14 94 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`,
    );
    add("v1", `<div class="ps-tile"><h4>Visits (30d)</h4><strong class="ps-num">1,842</strong><em>↗ 12.0%</em></div>`, "ps-g");
    add("v2", `<div class="ps-tile"><h4>Avg order</h4><strong class="ps-num">₹792.00</strong><em>↗ 8.0%</em></div>`, "ps-g");
    add(
      "alert",
      `<div ${row}><div class="ps-f"><h3>4 orders need packing</h3><p>Oldest is 18 min waiting</p></div><div class="ps-pill"><b>Pack now</b></div></div>`,
      "ps-g",
    );
    add(
      "oh",
      `<div class="ps-row"><div class="ps-f"><h3 style="font-size:1.7em">Needs your action</h3></div><b style="font-size:1.4em;color:${COBALT}">View all</b></div>`,
      "ps-g",
    );
    ORDERS.forEach((o, i) =>
      add(
        `o${i}`,
        `<div ${row}><div class="ps-av"><b>${o[0]}</b></div><div class="ps-f"><h3>${o[1]}${o[7] ? '<span class="ps-new">New</span>' : ""}</h3><p><span class="ps-id">${o[2]}</span> · ${o[3]} · ${o[4]}</p></div><div class="ps-am ps-num"><b>${o[5]}</b><i class="${o[6] ? "act" : ""}">${o[6] ? "Pack and ship" : "Paid · Shipped"}</i></div></div>`,
        "ps-g",
      ),
    );
    // The right-hand column only exists on the web: it arrives last.
    add(
      "pay",
      `<div ${row}><div class="ps-av">${IC.landmark}</div><div class="ps-f"><p style="margin:0">Payouts</p><h3 style="font-size:1.4em">Settles to your bank via Razorpay</h3></div></div>`,
      "ps-g",
      [0, 1],
      [0.66, 0.9],
    );
    add(
      "store",
      `<div style="padding:1.6em">${STOREFRONT}<div class="ps-row" style="padding-top:1.4em"><div class="ps-f"><h3>Your shop</h3><p>58 products live</p></div><b style="font-size:1.4em;color:${COBALT}">Open</b></div></div>`,
      "ps-g",
      [0, 1],
      [0.7, 0.94],
    );

    // The browser's furniture.
    add("chrome", "", "", [0, 0.6], [0.12, 0.5]);
    add(
      "lights",
      `<svg viewBox="0 0 52 12" class="ic" aria-hidden="true"><circle cx="6" cy="6" r="6" fill="#EC6A5E"/><circle cx="26" cy="6" r="6" fill="#F4BF4F"/><circle cx="46" cy="6" r="6" fill="#61C554"/></svg>`,
      "",
      [0, 0.6],
      [0.3, 0.55],
    );

    // Navigation: a tab bar on the phone, a sidebar on the web.
    add("bar", "", "", [0, 1], [0.3, 0.46]);
    add("side", "", "", [0, 1], [0.2, 0.36]);
    add("active", "", "", [0, 1], [0.72, 0.9]);
    add("word", WORDMARK, "", [0, 1], [0.6, 0.8]);
    add(
      "find",
      `<div class="ps-row" style="height:100%;padding:0 1.2em;gap:.8em"><span style="width:1.6em;height:1.6em;color:${MUTED}">${IC.search}</span><span class="ps-sm">Search</span></div>`,
      "ps-g",
      [0, 1],
      [0.68, 0.86],
    );
    add("mi", IC.ellipsis, "", [0, 1], [0.3, 0.42]).wx = [0.08, 0.42];
    add("ml", "More", "ps-nl", [0, 1], [0.08, 0.2]).wx = [0.08, 0.42];
    // Each tab slides along the bar, then climbs to its row; everything under More fans out after.
    for (let i = NAV.length - 1; i >= 0; i--) {
      const more = i > 3;
      const up: Span = [0.23 + i * 0.023, 0.68 + i * 0.024];
      const icon = add(`ni${i}`, IC[NAV[i][1]], "", up, more ? [up[0] + 0.1, up[0] + 0.2] : up);
      const label = add(`nl${i}`, NAV[i][0], "ps-nl", up, more ? [up[1] - 0.16, up[1]] : up);
      for (const part of [icon, label]) {
        part.wx = [0.08, 0.42];
        part.col = [0.4, 0.6];
      }
      if (!more) label.dip = [0.06, 0.16, up[1] - 0.2, up[1] - 0.04];
    }
    for (const n of ["top", "shop", "dom", "i1", "i2", "sl", "amt", "cnt", "spark"]) this.by[n].col = [0.2, 0.31];

    // Over everything: the home indicator, and the Dynamic Island, which becomes the address bar.
    // On the web the page runs past the bottom of the window: fade it out rather than cut a row in half.
    add("fade", "", "", [0, 1], [0.8, 1]).el.style.cssText += ";pointer-events:none;background:linear-gradient(to top,#fff6e9 12%,rgba(255,246,233,0))";
    add("home", "", "", [0, 0.4], [0, 0.2]);
    const island = add(
      "island",
      `<div class="ps-nl ps-url" style="height:100%;display:grid;place-items:center;font-size:1.25em;color:#4C4843;font-weight:600">mypopup.shop/dashboard</div>`,
      "ps-g",
      [0, 0.62],
    );
    island.col = [0.16, 0.34];
    this.url = island.el.querySelector(".ps-url") as HTMLElement;
    for (const n of ["home", "island"]) this.by[n].el.style.pointerEvents = "none";

    const weight = (n: string, w: string) => (this.by[n].el.style.fontWeight = w);
    weight("amt", "800");
    this.by.amt.el.style.letterSpacing = "-.03em";
    for (const n of ["cnt", "sl", "dom"]) weight(n, "400");
    ORDERS.forEach((_, i) => {
      this.by[`o${i}`].el.style.boxShadow = i < ORDERS.length - 1 ? "inset 0 -1px 0 #E7DFD3" : "none";
    });
    this.by.bar.el.style.boxShadow = "inset 0 1px 0 #E7DFD3";
    this.by.side.el.style.boxShadow = "inset -1px 0 0 #E7DFD3";

    if (this.opts.chrome === "device") {
      for (const [side, y, h] of BUTTONS) {
        const el = document.createElement("div");
        el.className = "ps-btn";
        this.dev.prepend(el);
        this.buttons.push({ el, side, y, h });
      }
    }
    if (this.opts.statusBar) {
      this.status = this.opts.statusBar;
      this.status.style.transformOrigin = "0 0";
      this.scr.append(this.status);
    }
  }

  /** Each piece's two places, for a screen `inner` pixels wide at progress q. */
  private place(q: number, inner: number) {
    const a = this.a!;
    const b = this.b!;
    const device = this.opts.chrome === "device";
    const compact = !!this.opts.compact;
    const S = a.s; // pixels per point on the phone
    const Z = b.s; // and on the web
    const PW = inner / S;
    const PH = (a.h - 2 * a.bez) / S;
    const T = compact ? 8 : 56; // where content starts, under the status bar
    const WW = inner / Z;
    const WH = b.h / Z;

    const box = (q: Spec, k: number): Box => ({
      x: q[0] * k,
      y: q[1] * k,
      w: q[2] * k,
      h: q[3] * k,
      fs: (q[4] ?? 10) * k,
      c: q[5],
      bg: q[6],
      r: (q[7] ?? 0) * k,
      o: q[8] ?? 1,
    });
    const set = (name: string, phone: Spec, web: Spec) => {
      const part = this.by[name];
      part.A = box(phone, S);
      part.B = box(web, Z);
    };

    // The web page's columns: sidebar, main, and a right-hand column that opens last.
    const full = b.w / Z;
    const g = full > 1250 ? 40 : 28;
    const sb = 220;
    const vis = seg(BODY, q);
    // The right-hand column needs room: a narrow window (a tablet) keeps one column.
    const twoUp = full >= 1000;
    const side = twoUp ? seg([0.6, 0.92], q) : 0;
    const mx = sb + g;
    const mw = Math.min(WW - mx - g, 1280);
    const rc = clamp((full - sb - 2 * g) * 0.32, 250, 315);
    const lw = mw - (rc + 24) * side;
    const rx = mx + lw + 24;
    const c = 42; // the browser's toolbar

    set("top", [0, 0, PW, T + 186, 10, INK, COBALT, 0], [mx, c + 88, lw, 138, 10, INK, WHITE, 16]);
    set("mark", [16, T + 4, 40, 40], [mx, c + 24, 40, 40]);
    set("shop", [66, T + 7, 170, 22, 17, CREAM], [mx + 52, c + 26, 170, 22, 18, INK]);
    set("dom", [66, T + 28, 240, 18, 12.5, "#D6DAF8"], [mx + 52, c + 49, 260, 18, 13.5, MUTED]);
    set("i1", [PW - 84, T + 13, 22, 22, 10, CREAM], [mx + mw - 66, c + 34, 19, 19, 10, INK]);
    set("i2", [PW - 40, T + 13, 22, 22, 10, CREAM], [mx + mw - 26, c + 34, 19, 19, 10, INK]);
    set("sl", [16, T + 68, 160, 20, 15, CREAM], [mx + 20, c + 107, 160, 20, 14.5, "#4C4843"]);
    set("amt", [16, T + 92, 300, 50, 43, CREAM], [mx + 20, c + 133, 300, 46, 39, INK]);
    set("cnt", [16, T + 151, 360, 20, 13.5, CREAM], [mx + 20, c + 192, 400, 20, 14, "#4C4843"]);
    set("spark", [PW - 106, T + 96, 90, 36, 10, CREAM], [mx + lw - 150, c + 112, 130, 44, 10, COBALT]);

    const y = T + 186;
    const tile = (PW - 42) / 2;
    const tk = (lw - 10) / 2;
    set("v1", [16, y + 16, tile, 58, 10, INK, CLEAR, 0], [mx, c + 238, tk, 82, 10, INK, WHITE, 16]);
    set("v2", [26 + tile, y + 16, tile, 58, 10, INK, CLEAR, 0], [mx + tk + 10, c + 238, tk, 82, 10, INK, WHITE, 16]);
    set("alert", [16, y + 88, PW - 32, 66, 10, INK, CREAM, 16], [mx, c + 332, lw, 66, 10, INK, WHITE, 16]);
    set("oh", [16, y + 176, PW - 32, 26], [mx, c + 420, lw, 26]);
    set("list", [0, y + 206, PW, 70 * 5, 10, INK, WHITE, 0], [mx, c + 452, lw, 66 * 5, 10, INK, WHITE, 16]);
    ORDERS.forEach((_, i) =>
      set(`o${i}`, [16, y + 206 + i * 70, PW - 32, 70], [mx + 16, c + 452 + i * 66, lw - 32, 66]),
    );
    set("pay", [rx + 30, c + 88, rc, 78, 10, INK, WHITE, 16, 0], [rx, c + 88, rc, 78, 10, INK, WHITE, 16, twoUp ? 1 : 0]);
    const sh = (rc - 32) * 0.594 + 90;
    set("store", [rx + 30, c + 178, rc, sh, 10, INK, WHITE, 16, 0], [rx, c + 178, rc, sh, 10, INK, WHITE, 16, twoUp ? 1 : 0]);

    set("fade", [0, PH - 64, PW, 64, 10, INK, undefined, 0, 0], [sb, WH - 64, WW - sb, 64, 10, INK, undefined, 0, 1]);
    set("chrome", [0, 0, PW, 42, 10, INK, "#F3EBDE", 0, 0], [0, 0, WW, 42, 10, INK, "#F3EBDE", 0, 1]);
    set("lights", [16, 15, 52, 12, 10, INK, CLEAR, 0, 0], [16, 15, 52, 12]);
    // The island sits where the real one does (see components/phone/constants.ts), then stretches into the address bar.
    set(
      "island",
      [(PW - 124.33) / 2, device ? 14.33 : -50, 124.33, 35.67, 10, INK, device ? "#000000" : WHITE, 18, device ? 1 : 0],
      [(WW - 330) / 2, 8, 330, 26, 10, INK, WHITE, 8],
    );

    const tb = compact ? 66 : 84;
    const ty = PH - tb;
    set("bar", [0, ty, PW, tb + 40, 10, INK, WHITE, 0], [0, (ty * S) / Z, WW, ((tb + 40) * S) / Z, 10, INK, WHITE, 0, 0]);
    set(
      "home",
      [(PW - 139) / 2, PH - 13, 139, 5, 10, INK, device ? INK : CLEAR, 3],
      [(WW - 139) / 2, WH, 139, 5, 10, INK, INK, 3, 0],
    );
    const k = Z / S;
    set("side", [sb * (vis - 1) * k, c * k, sb * k, PH, 10, INK, CREAM, 0, 0], [sb * (vis - 1), c, sb, WH - c, 10, INK, CREAM, 0, 1]);
    set("word", [24 * k, (c + 27) * k, 82 * k, 22.5 * k, 10 * k, INK, CLEAR, 0, 0], [24, c + 27, 82, 22.5]);
    set("find", [12 * k, (c + 72) * k, 196 * k, 38 * k, 10 * k, INK, WHITE, 12 * k, 0], [12, c + 72, 196, 38, 10, INK, WHITE, 12, 1]);

    const cw = Math.min(PW, 402) / 5;
    const ny = c + 120;
    const rh = clamp((WH - ny - 10) / NAV.length, 32, 39);
    set(
      "active",
      [12 * k, ny * k, 196 * k, (rh - 2) * k, 10, INK, "#EDF0FD", 12 * k, 0],
      [12, ny, 196, rh - 2, 10, INK, "#EDF0FD", 12, 1],
    );
    NAV.forEach(([text], i) => {
      const slot = Math.min(i, 4);
      const cx = cw * (slot + 0.5);
      const col = i ? MUTED : COBALT;
      const shown = i > 3 ? 0 : 1;
      const rowY = ny + i * rh + (rh - 2) / 2;
      set(`ni${i}`, [cx - 12, ty + 9, 24, 24, 10, col, CLEAR, 0, shown], [24, rowY - 9.5, 19, 19, 10, i ? "#4C4843" : COBALT]);
      const fw = textWidth(text, 10.5);
      set(`nl${i}`, [cx - fw / 2, ty + 38, fw, 12, 10.5, col, CLEAR, 0, shown], [54, rowY - 7.5, 130, 15, 14.5, i ? "#4C4843" : COBALT]);
    });
    const mc = cw * 4.5;
    const mfw = textWidth("More", 10.5);
    set("mi", [mc - 12, ty + 9, 24, 24, 10, MUTED], [24, ny + 4 * rh + 8, 19, 19, 10, MUTED, CLEAR, 0, 0]);
    set("ml", [mc - mfw / 2, ty + 38, mfw, 12, 10.5, MUTED], [54, ny + 4 * rh + 10, 40, 15, 14.5, MUTED, CLEAR, 0, 0]);
  }

  /** Draw everything for progress q: 0 is the iPhone, 1 the browser window. */
  render(q: number) {
    const a = this.a;
    const b = this.b;
    if (!a || !b) return;
    const device = this.opts.chrome === "device";
    const t = ease(clamp(q));
    const x = lerp(a.x, b.x, q);
    const w = lerp(a.w, b.w, q);
    const h = lerp(a.h, b.h, t);
    const y = lerp(a.y, b.y, t);
    const bz = a.bez * (1 - seg([0, 0.45], q));
    const r = lerp(a.r, b.r, t);
    const dev = this.dev.style;
    dev.transform = `translate(${x}px,${y}px)`;
    dev.width = `${w}px`;
    dev.height = `${h}px`;
    dev.borderRadius = `${r}px`;
    if (device) {
      // The phone's edge, ring by ring, matched to the picture of the iPhone it stands in for:
      // a titanium rim that catches the light on its inner side, then black glass. A browser
      // window has none of that, so it all fades as the phone widens.
      const rim = 1 - seg([0, 0.3], q);
      const ring = (pt: number, rgb: string) => `inset 0 0 0 ${pt * a.s}px rgba(${rgb},${rim})`;
      dev.background = "#000";
      dev.boxShadow = [
        ring(0.7, "46,47,48"),
        ring(2, "84,85,86"),
        ring(3.3, "142,143,144"),
        ring(4.3, "176,177,177"),
        ring(4.9, "123,124,125"),
        ring(6.2, "60,60,61"),
        ring(8.4, "24,24,24"),
        `0 24px 40px rgba(0,0,0,${0.1 * (1 - t)})`,
        `0 2px 6px rgba(0,0,0,${0.06 * (1 - t)})`,
        `0 30px 70px -18px rgba(20,39,153,${0.34 * t})`,
        `0 0 0 1px rgba(17,17,17,${0.1 * t})`,
      ].join(",");
    }
    const scr = this.scr.style;
    scr.transform = `translate(${bz}px,${bz}px)`;
    scr.width = `${w - 2 * bz}px`;
    scr.height = `${h - 2 * bz}px`;
    scr.borderRadius = device ? `${Math.max(0, r - bz)}px` : "0";
    scr.background = mix(WHITE, CREAM, seg([0.04, 0.3], q));

    this.place(clamp(q), w - 2 * bz);

    const pt = a.s;
    const shown = 1 - seg([0, 0.3], q);
    for (const { el, side, y: by, h: bh } of this.buttons) {
      el.style.transform = `translate(${side === "r" ? w - 0.4 * pt : -2.9 * pt}px,${by * pt}px)`;
      el.style.width = `${3.3 * pt}px`;
      el.style.height = `${bh * pt}px`;
      el.style.opacity = String(shown);
    }
    if (this.status) {
      const o = 1 - seg([0, 0.2], q);
      this.status.style.transform = `scale(${pt})`;
      this.status.style.opacity = String(o);
      this.status.style.visibility = o < 0.01 ? "hidden" : "visible";
    }

    for (const part of this.parts) {
      const { A, B, el } = part;
      if (!A || !B) continue;
      const u = seg(part.win, q);
      const f = part.fade === part.win ? u : seg(part.fade, q);
      const ux = part.wx ? seg(part.wx, q) : u;
      const uc = part.col ? seg(part.col, q) : u;
      let o = lerp(A.o, B.o, f);
      if (part.dip) o *= 1 - seg([part.dip[0], part.dip[1]], q) * (1 - seg([part.dip[2], part.dip[3]], q));
      const s = el.style;
      s.visibility = o < 0.01 ? "hidden" : "visible";
      if (o < 0.01) continue;
      s.opacity = String(o);
      s.transform = `translate(${lerp(A.x, B.x, ux)}px,${lerp(A.y, B.y, u)}px)`;
      s.width = `${lerp(A.w, B.w, u)}px`;
      s.height = `${lerp(A.h, B.h, u)}px`;
      s.fontSize = `${lerp(A.fs, B.fs, u)}px`;
      if (A.c) s.color = mix(A.c, B.c ?? A.c, uc);
      if (A.bg || B.bg) s.background = mix(A.bg ?? CLEAR, B.bg ?? CLEAR, uc);
      s.borderRadius = `${lerp(A.r, B.r, u)}px`;
      const pad = this.pads[part.name];
      if (pad) {
        const unit = lerp(pt, b.s, u);
        s.padding = `${lerp(pad[1], pad[3], u) * unit}px ${lerp(pad[0], pad[2], u) * unit}px`;
      }
    }
    this.url.style.opacity = String(seg([0.38, 0.62], q));
  }
}
