import { getAdminSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import AdminDashboard from './AdminDashboard';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/login');
  }

  // Fetch posts, consultations, and categories in parallel
  const [posts, consultations, categories] = await Promise.all([
    db.post.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' }
    }),
    db.consultation.findMany({
      orderBy: { createdAt: 'desc' }
    }),
    db.category.findMany({
      select: {
        id: true,
        name: true
      },
      orderBy: { name: 'asc' }
    })
  ]);

  return (
    <AdminDashboard 
      initialPosts={posts} 
      initialConsultations={consultations} 
      categories={categories}
      adminUser={session.username} 
    />
  );
}
