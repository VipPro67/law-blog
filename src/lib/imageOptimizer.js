// Image compression utility for server-side optimization using Sharp
import sharp from 'sharp';

export async function compressImage(file) {
  if (!file) return null;

  try {
    const buffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(buffer);

    const processedImage = await sharp(uint8Array)
      .resize(365, 200, {
        fit: 'cover',
        position: 'center',
        withoutEnlargement: true,
      })
      .webp({ quality: 80 })
      .toBuffer();

    const base64 = processedImage.toString('base64');
    return `data:image/webp;base64,${base64}`;
  } catch (error) {
    console.error('Error compressing image:', error);
    return null;
  }
}

export async function compressContentImage(file) {
  const buffer = await file.arrayBuffer();
  const uint8Array = new Uint8Array(buffer);

  const processed = await sharp(uint8Array)
    .rotate()
    .resize(1200, 1200, {
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({ quality: 82 })
    .toBuffer();

  return {
    buffer: processed,
    mimeType: 'image/webp',
    size: processed.length,
  };
}

export function validateImageFile(file, maxBytes = 2 * 1024 * 1024) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Chỉ hỗ trợ định dạng ảnh: JPEG, PNG, WebP, GIF');
  }

  if (file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024));
    throw new Error(`Kích thước ảnh không được vượt quá ${maxMb}MB`);
  }

  return true;
}
