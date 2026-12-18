import { describe, expect, it, vi } from 'vitest';
import { checkUpload, installUploadGuard, MAX_UPLOAD_BYTES } from '../../src/cms/upload-guard.js';

const file = (name: string, type: string, size = 1000) => ({ name, type, size });

describe('CMS upload guard (F17)', () => {
  it('accepts JPG, PNG, WebP up to 10 MB', () => {
    expect(
      checkUpload([
        file('a.jpg', 'image/jpeg', MAX_UPLOAD_BYTES),
        file('b.PNG', 'image/png'),
        file('c.webp', 'image/webp'),
      ]),
    ).toBeNull();
  });

  it('refuses a photo over 10 MB, with the size in Vietnamese', () => {
    expect(checkUpload([file('big.jpg', 'image/jpeg', 11.4 * 1024 * 1024)])).toMatch(
      /11,4 MB, vượt giới hạn 10 MB/,
    );
  });

  it.each([
    ['tai-lieu.pdf', 'application/pdf'],
    ['logo.svg', 'image/svg+xml'],
    ['x.html', 'text/html'],
    ['setup.exe', 'application/x-msdownload'],
    ['anh.gif', 'image/gif'],
    ['fake.jpg.html', 'image/jpeg'],
  ])('refuses %s', (name, type) => {
    expect(checkUpload([file(name, type)])).toMatch(/chỉ nhận ảnh JPG, PNG hoặc WebP/);
  });

  it('stops a bad file before the CMS sees it', () => {
    const listeners: Record<string, (e: unknown) => void> = {};
    class Input {
      type = 'file';
      value = 'x.pdf';
      files = [file('x.pdf', 'application/pdf')];
    }
    const win = {
      HTMLInputElement: Input,
      addEventListener: (t: string, fn: (e: unknown) => void) => (listeners[t] = fn),
    };
    const notify = vi.fn();
    installUploadGuard(win as unknown as Window, notify);
    const input = new Input();
    const e = { target: input, stopImmediatePropagation: vi.fn() };
    listeners.change(e);
    expect(e.stopImmediatePropagation).toHaveBeenCalled();
    expect(input.value).toBe('');
    expect(notify).toHaveBeenCalledOnce();
  });
});
