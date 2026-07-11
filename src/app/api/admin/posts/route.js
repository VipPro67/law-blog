import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { compressImage, validateImageFile } from '@/lib/imageOptimizer';
import { revalidatePath, revalidateTag } from 'next/cache';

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
    const formData = await req.formData();
    const title = formData.get('title');
    const slug = formData.get('slug');
    const summary = formData.get('summary');
    const content = formData.get('content');
    const categoryId = formData.get('categoryId');
    const published = formData.get('published');
    const thumbnailFile = formData.get('thumbnail');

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

    // Process thumbnail if provided
    let thumbnail = null;
    if (thumbnailFile && thumbnailFile.size > 0) {
      try {
        validateImageFile(thumbnailFile);
        thumbnail = await compressImage(thumbnailFile);
      } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
    }

    const post = await db.post.create({
      data: {
        title,
        slug: postSlug,
        summary,
        content,
        categoryId,
        published: published === 'true' ? true : false,
        thumbnail,
      },
    });

    // Revalidate paths for ISR
    try {
      const category = await db.category.findUnique({
        where: { id: categoryId },
        select: { slug: true }
      });
      revalidatePath(`/post/${postSlug}`);
      if (category) {
        revalidatePath(`/category/${category.slug}`);
      }
      revalidatePath('/');
      revalidatePath('/posts');
      revalidateTag('posts-list');
      revalidateTag('categories-list');
    } catch (revalError) {
      console.error('Failed to revalidate paths after creation:', revalError);
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json({ error: 'Lỗi tạo bài viết' }, { status: 500 });
  }
}
