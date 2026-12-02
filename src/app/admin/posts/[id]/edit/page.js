import { getAdminSession } from '@/lib/auth';
import { redirect, notFound } from 'next/navigation';
import { db } from '@/lib/db';
import EditPostForm from './EditPostForm';

export default async function EditPostPage({ params }) {
  const session = await getAdminSession();
  if (!session) {
    redirect('/login');
  }

  const resolvedParams = await params;
  const { id } = resolvedParams;

  const post = await db.post.findUnique({
    where: { id },
    include: {
      attachments: {
        select: {
          id: true,
          filename: true,
          mimeType: true,
          size: true,
        },
        orderBy: { createdAt: 'asc' },
      },
    },
  });

  if (!post) {
    notFound();
  }

  const categories = await db.category.findMany({
    orderBy: { name: 'asc' },
  });

  return <EditPostForm post={post} categories={categories} />;
}
