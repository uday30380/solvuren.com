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
 * Uploads an image file to ImgBB (no Firebase Storage required).
 * Returns { url, displayUrl, thumbUrl, deleteUrl, width, height }.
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
  if (file.size > MAX_SIZE_BYTES) {
    throw new Error('Image size must be 10 MB or smaller.');
  }

  const base64Image = await fileToBase64(file);
  const body = new FormData();
  body.append('image', base64Image);
  body.append('name', file.name.replace(/\.[^.]+$/, '').slice(0, 60));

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
