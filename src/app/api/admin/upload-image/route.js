import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { compressContentImage, validateImageFile } from '@/lib/imageOptimizer';
import { sanitizeFilename } from '@/lib/attachmentUtils';

const MAX_INLINE_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB input -> compressed to small WebP

export async function POST(req) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file');

    if (!file || typeof file.arrayBuffer !== 'function') {
      return NextResponse.json({ error: 'Vui lòng chọn tệp ảnh.' }, { status: 400 });
    }

    validateImageFile(file, MAX_INLINE_IMAGE_BYTES);
    const { buffer, mimeType, size } = await compressContentImage(file);

    const asset = await db.mediaAsset.create({
      data: {
        filename: sanitizeFilename(file.name || 'image.webp'),
        mimeType,
        size,
        data: buffer,
      },
      select: { id: true },
    });

    return NextResponse.json({
      url: `/api/media/${asset.id}`,
      size,
    });
  } catch (error) {
    console.error('Upload inline image error:', error);
    return NextResponse.json(
      { error: error.message || 'Lỗi tải ảnh lên máy chủ' },
      { status: 400 }
    );
  }
}
