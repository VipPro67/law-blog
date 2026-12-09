import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { db } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { defaultSiteConfig, mergeSiteConfig } from '@/lib/siteConfig';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  try {
    const record = await db.siteSetting.findUnique({
      where: { id: 'default' },
      select: { data: true, updatedAt: true },
    });

    return NextResponse.json({
      settings: mergeSiteConfig(record?.data || {}),
      updatedAt: record?.updatedAt || null,
    });
  } catch (error) {
    console.error('Failed to fetch site settings:', error);
    return NextResponse.json({ error: 'Lỗi tải cấu hình website' }, { status: 500 });
  }
}

export async function PUT(req) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const rawSettings = body?.settings && typeof body.settings === 'object' ? body.settings : body;
    const merged = mergeSiteConfig(rawSettings);

    // Avoid persisting derived tel: hrefs redundantly if phones changed, though mergeSiteConfig recomputes them
    await db.siteSetting.upsert({
      where: { id: 'default' },
      create: {
        id: 'default',
        data: merged,
      },
      update: {
        data: merged,
      },
    });

    try {
      revalidateTag('site-settings', { expire: 0 });
      revalidatePath('/', 'layout');
      revalidatePath('/');
      revalidatePath('/about');
      revalidatePath('/contact');
      revalidatePath('/posts');
    } catch (revalError) {
      console.error('Failed to revalidate after saving settings:', revalError);
    }

    return NextResponse.json({ settings: merged });
  } catch (error) {
    console.error('Failed to save site settings:', error);
    return NextResponse.json({ error: 'Lỗi lưu cấu hình website' }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  try {
    await db.siteSetting.deleteMany({
      where: { id: 'default' },
    });

    try {
      revalidateTag('site-settings', { expire: 0 });
      revalidatePath('/', 'layout');
      revalidatePath('/');
      revalidatePath('/about');
      revalidatePath('/contact');
      revalidatePath('/posts');
    } catch (revalError) {
      console.error('Failed to revalidate after resetting settings:', revalError);
    }

    return NextResponse.json({ settings: defaultSiteConfig });
  } catch (error) {
    console.error('Failed to reset site settings:', error);
    return NextResponse.json({ error: 'Lỗi khôi phục cấu hình mặc định' }, { status: 500 });
  }
}
