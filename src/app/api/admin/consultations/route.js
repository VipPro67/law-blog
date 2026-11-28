import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';

const ALLOWED_STATUSES = ['PENDING', 'RESOLVED'];

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  try {
    const consultations = await db.consultation.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    return NextResponse.json(consultations);
  } catch (error) {
    console.error('Failed to fetch consultations:', error);
    return NextResponse.json({ error: 'Lỗi tải danh sách yêu cầu tư vấn' }, { status: 500 });
  }
}

export async function PATCH(req) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { id, status } = body;

    if (!id || !status || !ALLOWED_STATUSES.includes(status)) {
      return NextResponse.json({ error: 'Thiếu ID hoặc trạng thái không hợp lệ' }, { status: 400 });
    }

    const updated = await db.consultation.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Failed to update consultation:', error);
    return NextResponse.json({ error: 'Lỗi cập nhật trạng thái yêu cầu' }, { status: 500 });
  }
}

export async function DELETE(req) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Thiếu ID yêu cầu tư vấn' }, { status: 400 });
    }

    await db.consultation.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete consultation:', error);
    return NextResponse.json({ error: 'Lỗi xóa yêu cầu tư vấn' }, { status: 500 });
  }
}
