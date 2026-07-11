// Image compression utility for server-side optimization using Sharp
import sharp from 'sharp';

export async function compressImage(file) {
  if (!file) return null;

  try {
    // Read file as buffer
    const buffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(buffer);

    // Process image with sharp
    const processedImage = await sharp(uint8Array)
      .resize(365, 200, {
        fit: 'cover',
        position: 'center',
        withoutEnlargement: true,
      })
      .webp({ quality: 80 })
      .toBuffer();

    // Convert to base64 data URL
    const base64 = processedImage.toString('base64');
    const dataUrl = `data:image/webp;base64,${base64}`;

    return dataUrl;
  } catch (error) {
    console.error('Error compressing image:', error);
    return null;
  }
}

// Validate image file
export function validateImageFile(file) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  const maxSize = 2 * 1024 * 1024; // 2MB

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Chỉ hỗ trợ định dạng: JPEG, PNG, WebP, GIF');
  }

  if (file.size > maxSize) {
    throw new Error('Kích thước ảnh thumbnail không được vượt quá 2MB');
  }

  return true;
}
