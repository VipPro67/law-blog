import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';

export async function GET(req, { params }) {
  const { id } = await params;
  const { searchParams } = new URL(req.url);
  const forceDownload = searchParams.get('download') === '1';

  try {
    const attachment = await db.postAttachment.findUnique({
      where: { id },
      select: {
        filename: true,
        mimeType: true,
        size: true,
        data: true,
        post: {
          select: { published: true },
        },
      },
    });

    if (!attachment) {
      return NextResponse.json({ error: 'Không tìm thấy tệp đính kèm' }, { status: 404 });
    }

    if (!attachment.post?.published) {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: 'Không tìm thấy tệp đính kèm' }, { status: 404 });
      }
    }

    const isPdf = attachment.mimeType === 'application/pdf' || attachment.filename.toLowerCase().endsWith('.pdf');
    const dispositionType = !forceDownload && isPdf ? 'inline' : 'attachment';
    const encodedFilename = encodeURIComponent(attachment.filename).replace(/['()]/g, escape);
    const asciiFallback = attachment.filename.replace(/[^\x20-\x7E]/g, '_');

    return new NextResponse(Buffer.from(attachment.data), {
      status: 200,
      headers: {
        'Content-Type': attachment.mimeType,
        'Content-Length': String(attachment.size),
        'Content-Disposition': `${dispositionType}; filename="${asciiFallback}"; filename*=UTF-8''${encodedFilename}`,
        'Cache-Control': 'public, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    console.error('Serve attachment error:', error);
    return NextResponse.json({ error: 'Lỗi tải tệp đính kèm' }, { status: 500 });
  }
}
