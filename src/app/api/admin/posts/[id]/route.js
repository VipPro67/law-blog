import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { compressImage, validateImageFile } from '@/lib/imageOptimizer';
import { sanitizeLegalHtml } from '@/lib/legalDocParser';
import {
  MAX_ATTACHMENTS_PER_POST,
  MIME_BY_EXTENSION,
  sanitizeFilename,
  validateAttachmentFile,
} from '@/lib/attachmentUtils';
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
        attachments: { select: { id: true } },
      },
    });

    if (!existingPost) {
      return NextResponse.json({ error: 'Không tìm thấy bài viết' }, { status: 404 });
    }

    const formData = await req.formData();
    const title = (formData.get('title') || '').toString().trim();
    const rawSlug = (formData.get('slug') || '').toString().trim();
    const summary = (formData.get('summary') || '').toString().trim();
    const rawContent = (formData.get('content') || '').toString();
    const categoryId = (formData.get('categoryId') || '').toString().trim();
    const published = formData.get('published');
    const thumbnailFile = formData.get('thumbnail');
    const removeThumbnail = formData.get('removeThumbnail') === 'true';

    let keepAttachmentIds = existingPost.attachments.map((a) => a.id);
    const rawKeepIds = formData.get('keepAttachmentIds');
    if (typeof rawKeepIds === 'string') {
      try {
        const parsed = JSON.parse(rawKeepIds);
        if (Array.isArray(parsed)) {
          keepAttachmentIds = parsed.filter((item) => typeof item === 'string');
        }
      } catch {
        return NextResponse.json({ error: 'Danh sách tệp đính kèm giữ lại không hợp lệ' }, { status: 400 });
      }
    }

    const newAttachmentFiles = formData
      .getAll('attachments')
      .filter((f) => f && typeof f.arrayBuffer === 'function' && f.size > 0);

    if (!title || !summary || !rawContent || !categoryId) {
      return NextResponse.json({ error: 'Vui lòng nhập đầy đủ thông tin bắt buộc' }, { status: 400 });
    }

    const totalAttachmentsAfterUpdate =
      existingPost.attachments.filter((a) => keepAttachmentIds.includes(a.id)).length +
      newAttachmentFiles.length;

    if (totalAttachmentsAfterUpdate > MAX_ATTACHMENTS_PER_POST) {
      return NextResponse.json(
        { error: `Mỗi bài viết chỉ đính kèm tối đa ${MAX_ATTACHMENTS_PER_POST} tệp văn bản.` },
        { status: 400 }
      );
    }

    const content = sanitizeLegalHtml(rawContent);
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

    const newAttachmentRecords = [];
    for (const file of newAttachmentFiles) {
      try {
        const ext = validateAttachmentFile(file);
        const buffer = Buffer.from(await file.arrayBuffer());
        newAttachmentRecords.push({
          filename: sanitizeFilename(file.name),
          mimeType: MIME_BY_EXTENSION[ext] || file.type || 'application/octet-stream',
          size: file.size,
          data: buffer,
        });
      } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
    }

    const removedAttachmentIds = existingPost.attachments
      .map((a) => a.id)
      .filter((attId) => !keepAttachmentIds.includes(attId));

    const updated = await db.$transaction(async (tx) => {
      if (removedAttachmentIds.length > 0) {
        await tx.postAttachment.deleteMany({
          where: {
            postId: id,
            id: { in: removedAttachmentIds },
          },
        });
      }

      return tx.post.update({
        where: { id },
        data: {
          ...updateData,
          ...(newAttachmentRecords.length > 0
            ? { attachments: { create: newAttachmentRecords } }
            : {}),
        },
        include: {
          attachments: {
            select: { id: true, filename: true, mimeType: true, size: true },
          },
        },
      });
    });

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
