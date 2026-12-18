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
