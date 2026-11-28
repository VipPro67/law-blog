import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { compressImage, validateImageFile } from '@/lib/imageOptimizer';
import { revalidatePath, revalidateTag } from 'next/cache';

function slugifyVietnamese(text) {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/[^0-9a-z-\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export async function PUT(req, { params }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  const { id } = await params;

  try {
    const existingPost = await db.post.findUnique({
      where: { id },
      select: {
        slug: true,
        category: { select: { slug: true } },
      },
    });

    if (!existingPost) {
      return NextResponse.json({ error: 'Không tìm thấy bài viết' }, { status: 404 });
    }

    const formData = await req.formData();
    const title = (formData.get('title') || '').toString().trim();
    const rawSlug = (formData.get('slug') || '').toString().trim();
    const summary = (formData.get('summary') || '').toString().trim();
    const content = (formData.get('content') || '').toString();
    const categoryId = (formData.get('categoryId') || '').toString().trim();
    const published = formData.get('published');
    const thumbnailFile = formData.get('thumbnail');
    const removeThumbnail = formData.get('removeThumbnail') === 'true';

    if (!title || !summary || !content || !categoryId) {
      return NextResponse.json({ error: 'Vui lòng nhập đầy đủ thông tin bắt buộc' }, { status: 400 });
    }

    const postSlug = slugifyVietnamese(rawSlug || title);
    if (!postSlug) {
      return NextResponse.json({ error: 'Đường dẫn tĩnh (slug) không hợp lệ' }, { status: 400 });
    }

    const duplicateSlug = await db.post.findFirst({
      where: {
        slug: postSlug,
        NOT: { id },
      },
      select: { id: true },
    });

    if (duplicateSlug) {
      return NextResponse.json(
        { error: 'Đường dẫn (slug) đã tồn tại ở một bài viết khác, vui lòng chọn slug khác.' },
        { status: 400 }
      );
    }

    const updateData = {
      title,
      slug: postSlug,
      summary,
      content,
      categoryId,
      published: published === 'true',
    };

    if (thumbnailFile && thumbnailFile.size > 0) {
      try {
        validateImageFile(thumbnailFile);
        const thumbnail = await compressImage(thumbnailFile);
        updateData.thumbnail = thumbnail;
      } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
    } else if (removeThumbnail) {
      updateData.thumbnail = null;
    }

    const updated = await db.post.update({
      where: { id },
      data: updateData,
    });

    // Revalidate old & new paths + cache tags
    try {
      const category = await db.category.findUnique({
        where: { id: categoryId },
        select: { slug: true },
      });
      revalidatePath(`/post/${existingPost.slug}`);
      revalidatePath(`/post/${updated.slug}`);
      if (existingPost.category?.slug) {
        revalidatePath(`/category/${existingPost.category.slug}`);
      }
      if (category) {
        revalidatePath(`/category/${category.slug}`);
      }
      revalidatePath('/');
      revalidatePath('/posts');
      revalidateTag('posts-list', { expire: 0 });
      revalidateTag('categories-list', { expire: 0 });
    } catch (revalError) {
      console.error('Failed to revalidate paths after update:', revalError);
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Update post error:', error);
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
    const postToDelete = await db.post.findUnique({
      where: { id },
      select: {
        slug: true,
        category: {
          select: { slug: true },
        },
      },
    });

    await db.post.delete({
      where: { id },
    });

    if (postToDelete) {
      try {
        revalidatePath(`/post/${postToDelete.slug}`);
        if (postToDelete.category) {
          revalidatePath(`/category/${postToDelete.category.slug}`);
        }
        revalidatePath('/');
        revalidatePath('/posts');
        revalidateTag('posts-list', { expire: 0 });
        revalidateTag('categories-list', { expire: 0 });
      } catch (revalError) {
        console.error('Failed to revalidate paths after delete:', revalError);
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Lỗi xóa bài viết' }, { status: 500 });
  }
}
