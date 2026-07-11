import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { compressImage, validateImageFile } from '@/lib/imageOptimizer';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function PUT(req, { params }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  const { id } = await params;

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

    // Process thumbnail if provided
    let updateData = {
      title,
      slug,
      summary,
      content,
      categoryId,
      published: published === 'true' ? true : false,
    };

    if (thumbnailFile && thumbnailFile.size > 0) {
      try {
        validateImageFile(thumbnailFile);
        const thumbnail = await compressImage(thumbnailFile);
        updateData.thumbnail = thumbnail;
      } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
    }

    const updated = await db.post.update({
      where: { id },
      data: updateData,
    });

    // Revalidate paths for ISR
    try {
      const category = await db.category.findUnique({
        where: { id: categoryId },
        select: { slug: true }
      });
      revalidatePath(`/post/${updated.slug}`);
      if (category) {
        revalidatePath(`/category/${category.slug}`);
      }
      revalidatePath('/');
      revalidatePath('/posts');
      revalidateTag('posts-list');
      revalidateTag('categories-list');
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
    // Fetch post details first for revalidation
    const postToDelete = await db.post.findUnique({
      where: { id },
      select: {
        slug: true,
        category: {
          select: { slug: true }
        }
      }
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
        revalidateTag('posts-list');
        revalidateTag('categories-list');
      } catch (revalError) {
        console.error('Failed to revalidate paths after delete:', revalError);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Lỗi xóa bài viết' }, { status: 500 });
  }
}
