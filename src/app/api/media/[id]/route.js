import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req, { params }) {
  const { id } = await params;

  try {
    const asset = await db.mediaAsset.findUnique({
      where: { id },
      select: {
        mimeType: true,
        size: true,
        data: true,
      },
    });

    if (!asset) {
      return NextResponse.json({ error: 'Không tìm thấy ảnh' }, { status: 404 });
    }

    return new NextResponse(Buffer.from(asset.data), {
      status: 200,
      headers: {
        'Content-Type': asset.mimeType,
        'Content-Length': String(asset.size),
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    console.error('Serve media error:', error);
    return NextResponse.json({ error: 'Lỗi tải ảnh' }, { status: 500 });
  }
}
