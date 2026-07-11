import { getAdminSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import AdminDashboard from './AdminDashboard';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/login');
  }

  // Fetch posts and consultations in parallel
  const [posts, consultations] = await Promise.all([
    db.post.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' }
    }),
    db.consultation.findMany({
      orderBy: { createdAt: 'desc' }
    })
  ]);

  return (
    <AdminDashboard 
      initialPosts={posts} 
      initialConsultations={consultations} 
      adminUser={session.username} 
    />
  );
}
