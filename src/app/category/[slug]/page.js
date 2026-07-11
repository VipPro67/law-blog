import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import PostsListClient from '@/components/PostsListClient';
import Pagination from '@/components/Pagination';

const POSTS_PER_PAGE = 9;

export const revalidate = 86400; // Revalidate every 24 hours (ISR)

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

export default async function CategoryPage({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const { slug } = resolvedParams;
  const currentPage = parseInt(resolvedSearchParams.page || '1');

  const category = await db.category.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      description: true,
      slug: true,
    }
  });

  if (!category) {
    notFound();
  }

  // Get total count and paginated posts in parallel
  const [totalPosts, posts] = await Promise.all([
    db.post.count({
      where: { 
        published: true,
        categoryId: category.id,
      },
    }),
    db.post.findMany({
      where: {
        published: true,
        categoryId: category.id,
      },
      orderBy: { createdAt: 'desc' },
      skip: (currentPage - 1) * POSTS_PER_PAGE,
      take: POSTS_PER_PAGE,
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
    })
  ]);

  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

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
            Tổng số bài viết: {totalPosts}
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
          <>
            <PostsListClient posts={posts} showViewToggle={true} />
            {totalPages > 1 && (
              <Pagination 
                currentPage={currentPage} 
                totalPages={totalPages} 
                baseUrl={`/category/${slug}`}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
