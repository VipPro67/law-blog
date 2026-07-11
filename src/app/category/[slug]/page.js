import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import PostsListClient from '@/components/PostsListClient';
import { Suspense } from 'react';
import { unstable_cache } from 'next/cache';

export const revalidate = 300; // Revalidate every 5 minutes (ISR)

export async function generateStaticParams() {
  try {
    const categories = await db.category.findMany({
      select: { slug: true }
    });
    return categories.map((cat) => ({
      slug: cat.slug,
    }));
  } catch (error) {
    console.error("Failed to generate static params for categories:", error);
    return [];
  }
}

const getCategory = unstable_cache(
  async (slug) => {
    return db.category.findUnique({
      where: { slug },
      select: {
        id: true,
        name: true,
        description: true,
        slug: true,
      }
    });
  },
  ['category-by-slug'],
  { revalidate: 3600, tags: ['categories-list'] }
);

const getCategoryPosts = unstable_cache(
  async (categoryId) => {
    return db.post.findMany({
      where: {
        published: true,
        categoryId: categoryId,
      },
      orderBy: { createdAt: 'desc' },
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
            slug: true
          }
        }
      },
    });
  },
  ['category-posts'],
  { revalidate: 300, tags: ['posts-list'] }
);

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const category = await getCategory(slug);

  if (!category) {
    notFound();
  }

  // Get all posts for this category in desc order
  const posts = await getCategoryPosts(category.id);

  return (
    <div className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container">
        <div style={{ marginBottom: '40px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
          <h2 style={{ fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '10px' }}>{category.name}</h2>
          {category.description && (
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '800px' }}>
              {category.description}
            </p>
          )}
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '10px' }}>
            Tổng số bài viết: {posts.length}
          </p>
        </div>

        {posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              Chưa có bài viết nào trong chuyên mục này. Chúng tôi sẽ cập nhật sớm nhất!
            </p>
            <Link href="/" className="btn btn-outline" style={{ marginTop: '20px' }}>Quay lại Trang chủ</Link>
          </div>
        ) : (
          <Suspense fallback={<div>Đang tải danh sách bài viết...</div>}>
            <PostsListClient posts={posts} showViewToggle={true} clientSidePagination={true} />
          </Suspense>
        )}
      </div>
    </div>
  );
}
