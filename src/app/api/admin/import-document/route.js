import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { parseDocumentToHtml } from '@/lib/legalDocParser';

const MAX_IMPORT_SIZE = 15 * 1024 * 1024; // 15MB

export async function POST(req) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file');

    if (!file || typeof file.arrayBuffer !== 'function') {
      return NextResponse.json({ error: 'Vui lòng chọn tệp tài liệu để nhập.' }, { status: 400 });
    }

    if (file.size <= 0) {
      return NextResponse.json({ error: 'Tệp tài liệu bị rỗng.' }, { status: 400 });
    }

    if (file.size > MAX_IMPORT_SIZE) {
      return NextResponse.json({ error: 'Kích thước tệp nhập nội dung không được vượt quá 15MB.' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const html = await parseDocumentToHtml(buffer, file.name);

    return NextResponse.json({
      html,
      filename: file.name,
    });
  } catch (error) {
    console.error('Import document error:', error);
    return NextResponse.json(
      { error: error.message || 'Không thể đọc tệp tài liệu này.' },
      { status: 400 }
    );
  }
}
