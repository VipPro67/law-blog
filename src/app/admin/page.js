import { getAdminSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { getSiteConfig } from '@/lib/getSiteConfig';
import AdminDashboard from './AdminDashboard';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/login');
  }

  const [posts, consultations, categories, siteSettings] = await Promise.all([
    db.post.findMany({
      include: {
        category: true,
        _count: {
          select: { attachments: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    }),
    db.consultation.findMany({
      orderBy: { createdAt: 'desc' },
    }),
    db.category.findMany({
      select: {
        id: true,
        name: true,
      },
      orderBy: { name: 'asc' },
    }),
    getSiteConfig(),
  ]);

  return (
    <AdminDashboard
      initialPosts={posts}
      initialConsultations={consultations}
      categories={categories}
      initialSettings={siteSettings}
      adminUser={session.username}
    />
  );
}
