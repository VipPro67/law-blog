import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req, { params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  try {
    const post = await db.post.findUnique({
      where: { slug },
    });

    if (!post) {
      return NextResponse.json({ error: 'Bài viết không tồn tại' }, { status: 404 });
    }

    // Increment views by 1
    const updated = await db.post.update({
      where: { slug },
      data: {
        views: {
          increment: 1,
        },
      },
    });

    return NextResponse.json({ views: updated.views });
  } catch (error) {
    console.error('Error incrementing views:', error);
    return NextResponse.json({ error: 'Lỗi cập nhật lượt xem' }, { status: 500 });
  }
}
