import Link from 'next/link';
import { db } from '@/lib/db';

export default async function AllPostsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const search = resolvedSearchParams.search || '';

  let posts = [];
  try {
    if (search) {
      posts = await db.post.findMany({
        where: {
          published: true,
          OR: [
            { title: { contains: search } },
            { content: { contains: search } },
            { summary: { contains: search } },
          ],
        },
        include: { category: true },
        orderBy: { createdAt: 'desc' },
      });
    } else {
      posts = await db.post.findMany({
        where: { published: true },
        include: { category: true },
        orderBy: { createdAt: 'desc' },
      });
    }
  } catch (error) {
    console.error("Failed to load posts:", error);
  }

  return (
    <div className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container">
        <div style={{ marginBottom: '40px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
          <h2 style={{ fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '10px' }}>
            {search ? `Kết quả tìm kiếm cho: "${search}"` : 'Kiến Thức & Tin Tức Pháp Luật'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '800px' }}>
            {search 
              ? `Tìm thấy ${posts.length} bài viết khớp với từ khóa của bạn.`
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
          <div className="news-grid">
            {posts.map((post) => (
              <div key={post.id} className="news-card">
                <div 
                  className="news-image" 
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=600')` }}
                >
                  <span className="news-category">{post.category.name}</span>
                </div>
                <div className="news-body">
                  <div className="news-date">
                    {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                  </div>
                  <h3 className="news-card-title">{post.title}</h3>
                  <p className="news-excerpt">{post.summary}</p>
                  <Link href={`/post/${post.slug}`} className="news-readmore">
                    Đọc chi tiết &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
