import Link from 'next/link';
import { db } from '@/lib/db';
import PostsListClient from '@/components/PostsListClient';
import { Suspense } from 'react';
import { unstable_cache } from 'next/cache';
import { getSiteConfig } from '@/lib/getSiteConfig';

export const revalidate = 300; // Revalidate every 5 minutes (ISR)

export async function generateMetadata() {
  const siteConfig = await getSiteConfig();
  return {
    title: 'Kiến thức & Tin tức pháp luật',
    description: `Tổng hợp bài viết tư vấn, hướng dẫn thủ tục hành chính và chia sẻ kinh nghiệm thực chiến từ đội ngũ luật sư ${siteConfig.name}.`,
    alternates: {
      canonical: '/posts',
    },
  };
}

const getAllPublishedPosts = unstable_cache(
  async () => {
    return db.post.findMany({
      where: { published: true },
      select: {
        id: true,
        title: true,
        slug: true,
        summary: true,
        thumbnail: true,
        createdAt: true,
        category: {
          select: {
            name: true,
            slug: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  },
  ['all-published-posts-list'],
  { revalidate: 300, tags: ['posts-list'] }
);

const getAllCategories = unstable_cache(
  async () => {
    return db.category.findMany({
      select: { id: true, name: true, slug: true },
      orderBy: { name: 'asc' },
    });
  },
  ['all-categories-for-posts'],
  { revalidate: 3600, tags: ['categories-list'] }
);

export default async function AllPostsPage() {
  let posts = [];
  let categories = [];
  let siteConfig;

  try {
    [posts, categories, siteConfig] = await Promise.all([
      getAllPublishedPosts(),
      getAllCategories(),
      getSiteConfig(),
    ]);
  } catch (error) {
    console.error('Failed to load posts:', error);
    siteConfig = await getSiteConfig();
  }

  return (
    <div className="section-padding" style={{ backgroundColor: 'var(--bg-light)' }}>
      <div className="container">
        <div style={{ marginBottom: '30px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
          <h1 style={{ fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '10px' }}>
            Kiến Thức &amp; Tin Tức Pháp Luật
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.08rem', maxWidth: '800px', margin: 0 }}>
            Tổng hợp bài viết tư vấn, cập nhật văn bản pháp luật và chia sẻ kinh nghiệm từ các Luật sư thực chiến của {siteConfig.name}.
          </p>
        </div>

        {categories.length > 0 && (
          <div className="category-pills" aria-label="Lọc theo lĩnh vực pháp lý">
            <Link href="/posts" className="category-pill active">
              Tất cả ({posts.length})
            </Link>
            {categories.map((cat) => (
              <Link key={cat.id} href={`/category/${cat.slug}`} className="category-pill">
                {cat.name}
              </Link>
            ))}
          </div>
        )}

        {posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              Hiện chưa có bài viết nào trên hệ thống. Vui lòng quay lại sau!
            </p>
          </div>
        ) : (
          <Suspense fallback={<div>Đang tải danh sách bài viết...</div>}>
            <PostsListClient
              posts={posts}
              showViewToggle={true}
              clientSideSearch={true}
              clientSidePagination={true}
            />
          </Suspense>
        )}
      </div>
    </div>
  );
}
