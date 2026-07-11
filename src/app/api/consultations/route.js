import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, phone, email, category, notes } = body;

    if (!name || !phone || !category) {
      return NextResponse.json(
        { error: 'Vui lòng điền đầy đủ các thông tin bắt buộc (Họ tên, Số điện thoại, Lĩnh vực cần tư vấn).' },
        { status: 400 }
      );
    }

    const consultation = await db.consultation.create({
      data: {
        name,
        phone,
        email: email || null,
        category,
        notes: notes || null,
      },
    });

    return NextResponse.json({ success: true, data: consultation });
  } catch (error) {
    console.error('Failed to create consultation:', error);
    return NextResponse.json(
      { error: 'Gặp lỗi trong quá trình tiếp nhận yêu cầu. Vui lòng thử lại sau.' },
      { status: 500 }
    );
  }
}
