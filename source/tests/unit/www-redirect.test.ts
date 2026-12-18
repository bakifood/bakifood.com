// www.bakifood.com -> https://bakifood.com in one 301, path and query kept (F14).
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import worker from '../../www-redirect/index';

const go = async (url: string, method = 'GET') => worker.fetch(new Request(url, { method }));

describe('www redirect Worker', () => {
  it.each([
    ['https://www.bakifood.com/', 'https://bakifood.com/'],
    ['http://www.bakifood.com/', 'https://bakifood.com/'],
    ['https://www.bakifood.com/san-pham/', 'https://bakifood.com/san-pham/'],
    [
      'http://www.bakifood.com/san-pham/?q=b%C3%A1nh&x=1',
      'https://bakifood.com/san-pham/?q=b%C3%A1nh&x=1',
    ],
    [
      'https://www.bakifood.com/danh-muc/bst-set-qua-tet',
      'https://bakifood.com/danh-muc/bst-set-qua-tet',
    ],
  ])('%s -> %s', async (from, to) => {
    const res = await go(from);
    expect(res.status).toBe(301);
    expect(res.headers.get('Location')).toBe(to);
    expect(res.headers.get('Strict-Transport-Security')).toBe('max-age=86400');
  });

  it('HEAD and POST also go to the apex', async () => {
    expect((await go('https://www.bakifood.com/lien-he/', 'HEAD')).headers.get('Location')).toBe(
      'https://bakifood.com/lien-he/',
    );
    expect((await go('https://www.bakifood.com/api/contact', 'POST')).status).toBe(301);
  });

  it('cannot be turned into an open redirect', async () => {
    for (const u of [
      'https://www.bakifood.com//evil.com/x',
      'https://www.bakifood.com/%2F%2Fevil.com',
      'https://www.bakifood.com/@evil.com',
    ]) {
      const loc = new URL((await go(u)).headers.get('Location')!);
      expect(loc.origin).toBe('https://bakifood.com');
    }
  });

  it('wrangler config binds only www.bakifood.com, no workers.dev, no assets', () => {
    const cfg = JSON.parse(
      readFileSync(path.resolve(__dirname, '../../www-redirect/wrangler.jsonc'), 'utf8')
        .replace(/^\s*\/\/.*$/gm, '')
        .replace(/,(\s*[}\]])/g, '$1'),
    );
    expect(cfg.routes).toEqual([{ pattern: 'www.bakifood.com', custom_domain: true }]);
    expect(cfg.workers_dev).toBe(false);
    expect(cfg.assets).toBeUndefined();
  });

  it('the site Worker does not claim www (apex stays assets-first)', () => {
    const site = readFileSync(path.resolve(__dirname, '../../wrangler.jsonc'), 'utf8');
    expect(site).not.toMatch(/"pattern":\s*"www\./);
  });
});
