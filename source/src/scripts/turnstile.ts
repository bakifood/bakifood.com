// Cloudflare Turnstile for the contact form (02-ky-thuat.md 10.2, review C1).
// - Loaded late: the script is fetched only when the form comes near the viewport or gets focus,
//   so pages without a visible form never load it (performance, privacy).
// - action "contact" (the Worker checks it), Managed mode, Vietnamese.
// - token() waits for the token (30 s, not counting the time the interactive check is on screen);
//   reset() after every send (tokens are single use).

export interface TurnstileApi {
  render(el: HTMLElement, options: Record<string, unknown>): string;
  reset(widgetId: string): void;
}

export interface TurnstileField {
  /** Start loading now (idempotent). */
  load(): Promise<void>;
  /**
   * Current token, waiting up to `timeoutMs` for one; '' when none came. The clock stops while
   * Turnstile shows its interactive check (the visitor is busy ticking it) and restarts after.
   */
  token(timeoutMs?: number): Promise<string>;
  reset(): void;
}

export const TOKEN_TIMEOUT_MS = 30_000;
const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let apiPromise: Promise<TurnstileApi> | undefined;

/** Inject the Turnstile script once and resolve with window.turnstile. */
function loadScript(): Promise<TurnstileApi> {
  apiPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SCRIPT_URL;
    s.async = true;
    s.addEventListener('load', () => {
      const api = (window as unknown as { turnstile?: TurnstileApi }).turnstile;
      if (api) resolve(api);
      else reject(new Error('turnstile missing'));
    });
    s.addEventListener('error', () => {
      apiPromise = undefined; // allow a retry on the next submit
      reject(new Error('turnstile load failed'));
    });
    document.head.append(s);
  });
  return apiPromise;
}

/** Call `cb` once when `el` gets within 400px of the viewport or its form gets focus. */
function whenNear(el: HTMLElement, cb: () => void): void {
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    io?.disconnect();
    cb();
  };
  const io =
    'IntersectionObserver' in window
      ? new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && go(), {
          rootMargin: '400px',
        })
      : undefined;
  io?.observe(el);
  el.closest('form')?.addEventListener('focusin', go, { once: true });
  if (!io) go();
}

export function createTurnstile(
  slot: HTMLElement,
  deps: { load?: () => Promise<TurnstileApi>; near?: typeof whenNear } = {},
): TurnstileField {
  const sitekey = slot.dataset.turnstile ?? '';
  const load = deps.load ?? loadScript;
  let api: TurnstileApi | undefined;
  let widgetId: string | undefined;
  let current = '';
  let waiters: ((t: string) => void)[] = [];
  let interactive = false;
  const onInteractive = new Set<() => void>();
  const setInteractive = (on: boolean) => {
    interactive = on;
    onInteractive.forEach((fn) => fn());
  };
  let started: Promise<void> | undefined;

  /** The check timed out (interactive check left unanswered): answer every waiter with ''. */
  const giveUp = () => {
    setInteractive(false);
    current = '';
    const w = waiters;
    waiters = [];
    w.forEach((fn) => fn(''));
  };

  const settle = (t: string) => {
    current = t;
    if (!t) return;
    const w = waiters;
    waiters = [];
    w.forEach((fn) => fn(t));
  };

  const field: TurnstileField = {
    load() {
      started ??= load().then(
        (a) => {
          api = a;
          widgetId = a.render(slot, {
            sitekey,
            action: 'contact',
            language: 'vi',
            'refresh-expired': 'auto',
            callback: (t: string) => settle(t),
            'expired-callback': () => {
              setInteractive(false);
              settle('');
            },
            // Interactive check not answered in time: stop waiting so the form shows the F5 error.
            'timeout-callback': giveUp,
            'error-callback': () => settle(''),
            'before-interactive-callback': () => setInteractive(true),
            'after-interactive-callback': () => setInteractive(false),
          });
        },
        () => {
          started = undefined;
        },
      );
      return started;
    },
    async token(timeoutMs = TOKEN_TIMEOUT_MS) {
      if (current) return current;
      void field.load();
      return new Promise<string>((resolve) => {
        let timer: ReturnType<typeof setTimeout> | undefined;
        const arm = () => {
          clearTimeout(timer);
          timer = interactive ? undefined : setTimeout(() => finish(''), timeoutMs);
        };
        const finish = (t: string) => {
          clearTimeout(timer);
          waiters = waiters.filter((w) => w !== finish);
          onInteractive.delete(arm);
          resolve(t);
        };
        waiters.push(finish);
        onInteractive.add(arm);
        arm();
      });
    },
    reset() {
      current = '';
      if (api && widgetId !== undefined) api.reset(widgetId);
    },
  };

  (deps.near ?? whenNear)(slot, () => void field.load());
  return field;
}
