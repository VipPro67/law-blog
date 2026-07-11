import { getAdminSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import AdminDashboard from './AdminDashboard';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/login');
  }

  const posts = await db.post.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' }
  });

  return <AdminDashboard initialPosts={posts} adminUser={session.username} />;
}
