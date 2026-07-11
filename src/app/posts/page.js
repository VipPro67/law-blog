import { db } from '@/lib/db';
import PostsListClient from '@/components/PostsListClient';
import { Suspense } from 'react';
import { unstable_cache } from 'next/cache';

export const revalidate = 300; // Revalidate every 5 minutes (ISR)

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
            slug: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
    });
  },
  ['all-published-posts-list'],
  { revalidate: 300, tags: ['posts-list'] }
);

export default async function AllPostsPage() {
  let posts = [];
  
  try {
    posts = await getAllPublishedPosts();
  } catch (error) {
    console.error("Failed to load posts:", error);
  }

  return (
    <div className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container">
        <div style={{ marginBottom: '40px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
          <h2 style={{ fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '10px' }}>
            Kiến Thức & Tin Tức Pháp Luật
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '800px', margin: 0 }}>
            Tổng hợp bài viết tư vấn, cập nhật văn bản pháp luật và chia sẻ kinh nghiệm từ các Luật sư thực chiến của Luật Ngọc An.
          </p>
        </div>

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
