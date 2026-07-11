import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';

export async function PUT(req, { params }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  const { id } = await params;

  try {
    const { title, slug, summary, content, categoryId, published } = await req.json();

    if (!title || !summary || !content || !categoryId) {
      return NextResponse.json({ error: 'Vui lòng nhập đầy đủ thông tin bắt buộc' }, { status: 400 });
    }

    const updated = await db.post.update({
      where: { id },
      data: {
        title,
        slug,
        summary,
        content,
        categoryId,
        published,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Lỗi cập nhật bài viết' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  const { id } = await params;

  try {
    await db.post.delete({
      where: { id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Lỗi xóa bài viết' }, { status: 500 });
  }
}
