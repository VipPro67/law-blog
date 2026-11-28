import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

const PHONE_REGEX = /^[0-9+\-\s().]{8,20}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req) {
  try {
    const body = await req.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    const notes = typeof body.notes === 'string' ? body.notes.trim() : '';

    if (!name || !phone || !category) {
      return NextResponse.json(
        { error: 'Vui lòng điền đầy đủ các thông tin bắt buộc (Họ tên, Số điện thoại, Lĩnh vực cần tư vấn).' },
        { status: 400 }
      );
    }

    if (name.length > 120 || category.length > 120 || notes.length > 3000) {
      return NextResponse.json(
        { error: 'Thông tin nhập vào vượt quá độ dài cho phép.' },
        { status: 400 }
      );
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (!PHONE_REGEX.test(phone) || digitsOnly.length < 9 || digitsOnly.length > 15) {
      return NextResponse.json(
        { error: 'Số điện thoại không hợp lệ. Vui lòng kiểm tra lại.' },
        { status: 400 }
      );
    }

    if (email && !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Địa chỉ email không đúng định dạng.' },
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
