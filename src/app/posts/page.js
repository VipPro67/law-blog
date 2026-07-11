import Link from 'next/link';
import { db } from '@/lib/db';
import PostsListClient from '@/components/PostsListClient';
import Pagination from '@/components/Pagination';

const POSTS_PER_PAGE = 9;

export const revalidate = 86400; // Revalidate every 24 hours (ISR)

export default async function AllPostsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const search = resolvedSearchParams.search || '';
  const currentPage = parseInt(resolvedSearchParams.page || '1');

  let posts = [];
  let totalPosts = 0;
  
  try {
    if (search) {
      const [count, list] = await Promise.all([
        db.post.count({
          where: {
            published: true,
            OR: [
              { title: { contains: search, mode: 'insensitive' } },
              { content: { contains: search, mode: 'insensitive' } },
              { summary: { contains: search, mode: 'insensitive' } },
            ],
          },
        }),
        db.post.findMany({
          where: {
            published: true,
            OR: [
              { title: { contains: search, mode: 'insensitive' } },
              { content: { contains: search, mode: 'insensitive' } },
              { summary: { contains: search, mode: 'insensitive' } },
            ],
          },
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
          orderBy: { createdAt: 'desc' },
          skip: (currentPage - 1) * POSTS_PER_PAGE,
          take: POSTS_PER_PAGE,
        })
      ]);
      totalPosts = count;
      posts = list;
    } else {
      const [count, list] = await Promise.all([
        db.post.count({
          where: { published: true },
        }),
        db.post.findMany({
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
                slug: true
              }
            }
          },
          orderBy: { createdAt: 'desc' },
          skip: (currentPage - 1) * POSTS_PER_PAGE,
          take: POSTS_PER_PAGE,
        })
      ]);
      totalPosts = count;
      posts = list;
    }
  } catch (error) {
    console.error("Failed to load posts:", error);
  }

  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

  return (
    <div className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container">
        <div style={{ marginBottom: '40px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
          <h2 style={{ fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '10px' }}>
            {search ? `Kết quả tìm kiếm cho: "${search}"` : 'Kiến Thức & Tin Tức Pháp Luật'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '800px' }}>
            {search 
              ? `Tìm thấy ${totalPosts} bài viết khớp với từ khóa của bạn.`
              : 'Tổng hợp bài viết tư vấn, cập nhật văn bản pháp luật và chia sẻ kinh nghiệm từ các Luật sư thực chiến của Luật Ngọc An.'
            }
          </p>
          {search && (
            <Link href="/posts" style={{ display: 'inline-block', marginTop: '15px', color: 'var(--accent)', fontWeight: 600 }}>
              &larr; Xem tất cả bài viết
            </Link>
          )}
        </div>

        {posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              {search 
                ? 'Không tìm thấy bài viết nào khớp với từ khóa tìm kiếm của bạn. Hãy thử từ khóa khác!'
                : 'Hiện chưa có bài viết nào trên hệ thống. Vui lòng quay lại sau!'
              }
            </p>
            <Link href={search ? "/posts" : "/"} className="btn btn-outline" style={{ marginTop: '20px' }}>
              {search ? 'Xem tất cả bài viết' : 'Quay lại Trang chủ'}
            </Link>
          </div>
        ) : (
          <>
            <PostsListClient posts={posts} showViewToggle={true} />
            {totalPages > 1 && (
              <Pagination 
                currentPage={currentPage} 
                totalPages={totalPages} 
                baseUrl="/posts" 
                queryParams={search ? `search=${encodeURIComponent(search)}` : ''}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
