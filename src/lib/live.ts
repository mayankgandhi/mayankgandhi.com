// Live data for widgets and notifications. This site has none: every number on it is
// written in content/, so there is no server to keep running. The type and hook stay so a
// fork can feed the phone from an API again (see the template this site is built on).
export type Live = {
  /** Counts for sister sites in a `network` block, keyed by site id. */
  network: Record<string, { shops: number; roasters: number }>;
};

export function useLive(): Live | null {
  return null;
}
