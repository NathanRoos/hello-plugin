const t = (globalThis as any).__kleff__?.toast;
export const toast = t;
export const Toaster = () => null;
export default { toast: t, Toaster };
