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

  function guard(clipboard?: unknown) {
    const listeners: Record<string, (e: unknown) => void> = {};
    const win = {
      HTMLInputElement: class {},
      navigator: { clipboard },
      addEventListener: (t: string, fn: (e: unknown) => void) => (listeners[t] = fn),
    };
    const notify = vi.fn();
    installUploadGuard(win as unknown as Window, notify);
    return { listeners, notify };
  }
  const pasteEvent = (files: unknown[]) => ({
    clipboardData: { files },
    preventDefault: vi.fn(),
    stopImmediatePropagation: vi.fn(),
  });

  it('stops a pasted image over 10 MB or of another type (review G5)', () => {
    const { listeners, notify } = guard();
    for (const f of [
      file('image.png', 'image/png', 11 * 1024 * 1024),
      file('image.gif', 'image/gif'),
    ]) {
      const e = pasteEvent([f]);
      listeners.paste(e);
      expect(e.preventDefault).toHaveBeenCalled();
      expect(e.stopImmediatePropagation).toHaveBeenCalled();
    }
    expect(notify).toHaveBeenCalledTimes(2);
  });

  it('pasted files keep their name; nameless ones are called after their type', () => {
    const { listeners, notify } = guard();
    listeners.paste(pasteEvent([file('anh-tet.gif', 'image/gif')]));
    listeners.paste(pasteEvent([file('', 'image/gif')]));
    expect(notify.mock.calls[0][0]).toContain('“anh-tet.gif”');
    expect(notify.mock.calls[1][0]).toContain('“anh-dan.gif”');
  });

  it('lets text and good pasted images through', () => {
    const { listeners, notify } = guard();
    for (const files of [[], [file('image.png', 'image/png')], [file('', 'image/jpeg')]]) {
      const e = pasteEvent(files);
      listeners.paste(e);
      expect(e.preventDefault).not.toHaveBeenCalled();
    }
    expect(notify).not.toHaveBeenCalled();
  });

  it('filters the image field paste button (navigator.clipboard.read)', async () => {
    const item = (type: string, size: number) => ({
      types: [type],
      getType: async () => ({ size, type }),
    });
    let items = [item('image/png', 11 * 1024 * 1024)];
    const clipboard = { read: async () => items };
    const { notify } = guard(clipboard);
    expect(await clipboard.read()).toEqual([]);
    expect(notify).toHaveBeenCalledOnce();
    items = [item('image/webp', 2000)];
    const ok = await clipboard.read();
    expect(ok).toHaveLength(1);
    expect(await ok[0].getType()).toEqual({ size: 2000, type: 'image/webp' });
  });
});
