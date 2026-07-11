import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  try {
    const posts = await db.post.findMany({
      include: {
        category: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json({ error: 'Lỗi tải danh sách bài viết' }, { status: 500 });
  }
}

export async function POST(req) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  try {
    const { title, slug, summary, content, categoryId, published } = await req.json();

    if (!title || !summary || !content || !categoryId) {
      return NextResponse.json({ error: 'Vui lòng nhập đầy đủ thông tin bắt buộc' }, { status: 400 });
    }

    // Auto-generate slug if not provided
    const postSlug = slug || title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "d")
      .replace(/([^0-9a-z-\s])/g, "")
      .replace(/(\s+)/g, "-")
      .trim();

    // Check slug uniqueness
    const existing = await db.post.findUnique({
      where: { slug: postSlug },
    });
    if (existing) {
      return NextResponse.json({ error: 'Đường dẫn (slug) đã tồn tại, vui lòng thay đổi tiêu đề hoặc nhập slug riêng biệt.' }, { status: 400 });
    }

    const post = await db.post.create({
      data: {
        title,
        slug: postSlug,
        summary,
        content,
        categoryId,
        published: published ?? true,
      },
    });

    return NextResponse.json(post);
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json({ error: 'Lỗi tạo bài viết' }, { status: 500 });
  }
}
