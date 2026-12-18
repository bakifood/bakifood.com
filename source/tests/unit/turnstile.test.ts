// Turnstile client for the contact form (review C1): loaded late, action "contact", token
// awaited before sending, reset after each send.
import { describe, expect, it, vi } from 'vitest';
import { createTurnstile, type TurnstileApi } from '../../src/scripts/turnstile';

function setup({ near = true } = {}) {
  let options: Record<string, unknown> = {};
  const api: TurnstileApi = {
    render: vi.fn((_el, o) => {
      options = o;
      return 'w1';
    }),
    reset: vi.fn(),
  };
  const load = vi.fn(async () => api);
  let nearCb: (() => void) | undefined;
  const slot = { dataset: { turnstile: '0x4AAA-site-key' } } as unknown as HTMLElement;
  const field = createTurnstile(slot, {
    load,
    near: (_el, cb) => {
      nearCb = cb;
      if (near) cb();
    },
  });
  const issue = (t: string) => (options.callback as (t: string) => void)(t);
  return { api, load, field, issue, options: () => options, nearCb: () => nearCb?.() };
}

describe('Turnstile client', () => {
  it('does not load until the form is near, then renders with action "contact"', async () => {
    const t = setup({ near: false });
    expect(t.load).not.toHaveBeenCalled();
    t.nearCb();
    await t.field.load();
    expect(t.load).toHaveBeenCalledOnce();
    expect(t.options()).toMatchObject({
      sitekey: '0x4AAA-site-key',
      action: 'contact',
      'refresh-expired': 'auto',
    });
  });

  it('token() waits for the widget callback', async () => {
    const t = setup();
    await t.field.load();
    const p = t.field.token(1000);
    t.issue('tok-1');
    expect(await p).toBe('tok-1');
    expect(await t.field.token(10)).toBe('tok-1');
  });

  it('token() gives up with "" when no token comes (form shows the error, no request)', async () => {
    vi.useFakeTimers();
    const t = setup();
    const p = t.field.token(5000);
    await vi.advanceTimersByTimeAsync(5000);
    expect(await p).toBe('');
    vi.useRealTimers();
  });

  it('waits 30 s by default', async () => {
    vi.useFakeTimers();
    const t = setup();
    let got: string | undefined;
    void t.field.token().then((v) => (got = v));
    await vi.advanceTimersByTimeAsync(29_000);
    expect(got).toBeUndefined();
    await vi.advanceTimersByTimeAsync(1_000);
    expect(got).toBe('');
    vi.useRealTimers();
  });

  it('the clock stops while the interactive check is shown', async () => {
    vi.useFakeTimers();
    const t = setup();
    await t.field.load();
    let got: string | undefined;
    void t.field.token(5000).then((v) => (got = v));
    await vi.advanceTimersByTimeAsync(4000);
    (t.options()['before-interactive-callback'] as () => void)();
    await vi.advanceTimersByTimeAsync(60_000);
    expect(got).toBeUndefined();
    (t.options()['after-interactive-callback'] as () => void)();
    await vi.advanceTimersByTimeAsync(4000);
    expect(got).toBeUndefined();
    t.issue('tok-late');
    await vi.advanceTimersByTimeAsync(0);
    expect(got).toBe('tok-late');
    vi.useRealTimers();
  });

  it('a timed-out interactive check ends the wait at once with ""', async () => {
    vi.useFakeTimers();
    const t = setup();
    await t.field.load();
    let got: string | undefined;
    void t.field.token(5000).then((v) => (got = v));
    (t.options()['before-interactive-callback'] as () => void)();
    await vi.advanceTimersByTimeAsync(60_000);
    expect(got).toBeUndefined();
    (t.options()['timeout-callback'] as () => void)();
    await vi.advanceTimersByTimeAsync(0);
    expect(got).toBe('');
    vi.useRealTimers();
  });

  it('an expired token while the check is shown restarts the clock', async () => {
    vi.useFakeTimers();
    const t = setup();
    await t.field.load();
    let got: string | undefined;
    void t.field.token(5000).then((v) => (got = v));
    (t.options()['before-interactive-callback'] as () => void)();
    (t.options()['expired-callback'] as () => void)();
    await vi.advanceTimersByTimeAsync(5000);
    expect(got).toBe('');
    vi.useRealTimers();
  });

  it('reset() drops the used token and resets the widget', async () => {
    const t = setup();
    await t.field.load();
    t.issue('tok-1');
    t.field.reset();
    expect(t.api.reset).toHaveBeenCalledWith('w1');
    const p = t.field.token(1000);
    t.issue('tok-2');
    expect(await p).toBe('tok-2');
  });

  it('an expired token is not reused', async () => {
    const t = setup();
    await t.field.load();
    t.issue('tok-1');
    (t.options()['expired-callback'] as () => void)();
    vi.useFakeTimers();
    const p = t.field.token(100);
    await vi.advanceTimersByTimeAsync(100);
    expect(await p).toBe('');
    vi.useRealTimers();
  });

  it('loads only once even if asked many times', async () => {
    const t = setup();
    await Promise.all([t.field.load(), t.field.load(), t.field.token(1)]);
    expect(t.load).toHaveBeenCalledOnce();
  });
});
