// Upload guard for /admin/ (F17): Sveltia CMS checks max_file_size only on the converted WebP,
// so a 30 MB photo would be accepted. Staff must get a clear Vietnamese refusal instead, before
// the CMS sees the file: originals over 10 MB, or anything but JPG/PNG/WebP. Covers the file
// picker, drag and drop, pasting into the text editor and the image field's "paste" button
// (review G5).

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
export const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const ALLOWED_EXT = /\.(jpe?g|png|webp)$/i;

const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1).replace('.', ',');

/**
 * Vietnamese message for the first file that may not be uploaded, or null when all are fine.
 * @param {ArrayLike<{ name: string, size: number, type: string }>} files
 * @returns {string | null}
 */
export function checkUpload(files) {
  for (const f of Array.from(files)) {
    if (!ALLOWED_TYPES.includes(f.type) || !ALLOWED_EXT.test(f.name)) {
      return `Không tải được “${f.name}”: chỉ nhận ảnh JPG, PNG hoặc WebP (tối đa 10 MB).`;
    }
    if (f.size > MAX_UPLOAD_BYTES) {
      return `Không tải được “${f.name}”: ảnh nặng ${mb(f.size)} MB, vượt giới hạn 10 MB. Hãy chọn ảnh nhỏ hơn hoặc thu nhỏ ảnh trước khi tải.`;
    }
  }
  return null;
}

/** Pasted images often have no usable file name: name them after their type. */
const named = (f) =>
  /\.\w+$/.test(f.name ?? '')
    ? f
    : {
        name: `anh-dan.${f.type.split('/')[1]?.replace('+xml', '') ?? ''}`,
        type: f.type,
        size: f.size,
      };

/**
 * Stop bad files in the capture phase, before the CMS handlers run.
 * @param {Window} win
 * @param {(message: string) => void} [notify]
 */
export function installUploadGuard(win, notify = (m) => win.alert(m)) {
  win.addEventListener(
    'change',
    (e) => {
      const input = e.target;
      if (!(input instanceof win.HTMLInputElement) || input.type !== 'file' || !input.files) return;
      const problem = checkUpload(input.files);
      if (!problem) return;
      e.stopImmediatePropagation();
      input.value = '';
      notify(problem);
    },
    true,
  );
  win.addEventListener(
    'drop',
    (e) => {
      const files = e.dataTransfer?.files;
      if (!files?.length) return;
      const problem = checkUpload(files);
      if (!problem) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      notify(problem);
    },
    true,
  );
  // Ctrl+V of an image into the rich text editor (Sveltia uploads it). Text pastes are untouched.
  win.addEventListener(
    'paste',
    (e) => {
      const images = Array.from(e.clipboardData?.files ?? []).filter((f) =>
        f.type.startsWith('image/'),
      );
      const problem = images.length ? checkUpload(images.map(named)) : null;
      if (!problem) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      notify(problem);
    },
    true,
  );
  // The image field's "paste" button reads navigator.clipboard directly, with no event to catch.
  const clip = win.navigator?.clipboard;
  if (clip?.read) {
    const read = clip.read.bind(clip);
    clip.read = async () => {
      const out = [];
      for (const item of await read()) {
        const type = item.types.find((t) => t.startsWith('image/'));
        if (!type) {
          out.push(item);
          continue;
        }
        const blob = await item.getType(type);
        const problem = checkUpload([named({ name: '', type, size: blob.size })]);
        if (problem) {
          notify(problem);
          return [];
        }
        out.push({ types: [type], getType: async () => blob });
      }
      return out;
    };
  }
}
