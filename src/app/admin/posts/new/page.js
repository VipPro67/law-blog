import { getAdminSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import NewPostForm from './NewPostForm';

export default async function NewPostPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/login');
  }

  const categories = await db.category.findMany({
    orderBy: { name: 'asc' },
  });

  return <NewPostForm categories={categories} />;
}
