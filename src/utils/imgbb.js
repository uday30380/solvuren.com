const IMGBB_API_KEY = import.meta.env.VITE_IMGBB_API_KEY || '';
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

export const isImgbbConfigured = Boolean(
  IMGBB_API_KEY && IMGBB_API_KEY.trim().length > 0 && !IMGBB_API_KEY.includes('your_')
);

/**
 * Reads the first 12 binary bytes (magic signature) so renamed executables,
 * SVG scripts, or HTML files disguised as .jpg/.png are rejected before upload.
 */
async function hasValidImageSignature(file) {
  const slice = file.slice(0, 12);
  const buffer = await slice.arrayBuffer();
  const b = new Uint8Array(buffer);
  if (b.length < 4) return false;

  // JPEG: FF D8 FF
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return true;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    b.length >= 8 &&
    b[0] === 0x89 &&
    b[1] === 0x50 &&
    b[2] === 0x4e &&
    b[3] === 0x47 &&
    b[4] === 0x0d &&
    b[5] === 0x0a &&
    b[6] === 0x1a &&
    b[7] === 0x0a
  ) {
    return true;
  }
  // GIF: GIF87a / GIF89a
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38) return true;
  // WebP: RIFF....WEBP
  if (
    b.length >= 12 &&
    b[0] === 0x52 &&
    b[1] === 0x49 &&
    b[2] === 0x46 &&
    b[3] === 0x46 &&
    b[8] === 0x57 &&
    b[9] === 0x45 &&
    b[10] === 0x42 &&
    b[11] === 0x50
  ) {
    return true;
  }

  return false;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads a verified image file to ImgBB (no Firebase Storage required).
 * Returns { url, directUrl, thumbUrl, deleteUrl, width, height }.
 */
export async function uploadImageToImgbb(file) {
  if (!isImgbbConfigured) {
    throw new Error('ImgBB API key is not configured. Add VITE_IMGBB_API_KEY to .env.');
  }
  if (!file) {
    throw new Error('Please choose an image file to upload.');
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error('Only JPG, PNG, WebP, or GIF images are supported.');
  }
  if (file.size === 0 || file.size > MAX_SIZE_BYTES) {
    throw new Error('Image size must be between 1 byte and 10 MB.');
  }
  const validSignature = await hasValidImageSignature(file);
  if (!validSignature) {
    throw new Error(
      'File content does not match a valid JPG, PNG, WebP, or GIF image.'
    );
  }

  const base64Image = await fileToBase64(file);
  const safeName = file.name
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 60);
  const body = new FormData();
  body.append('image', base64Image);
  body.append('name', safeName || 'solvuren_image');

  const response = await fetch(
    `https://api.imgbb.com/1/upload?key=${encodeURIComponent(IMGBB_API_KEY)}`,
    {
      method: 'POST',
      body,
    }
  );

  let json = null;
  try {
    json = await response.json();
  } catch {
    throw new Error('Unexpected response received from ImgBB.');
  }

  if (!response.ok || !json?.success || !json?.data?.url) {
    const message = json?.error?.message || 'Image upload failed. Please try again.';
    throw new Error(message);
  }

  return {
    url: json.data.display_url || json.data.url,
    directUrl: json.data.url,
    thumbUrl: json.data.thumb?.url || json.data.url,
    deleteUrl: json.data.delete_url || '',
    width: json.data.width,
    height: json.data.height,
  };
}
