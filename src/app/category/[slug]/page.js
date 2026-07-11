import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const category = await db.category.findUnique({
    where: { slug },
    include: {
      posts: {
        where: { published: true },
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!category) {
    notFound();
  }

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
        </div>

        {category.posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              Chưa có bài viết nào trong chuyên mục này. Chúng tôi sẽ cập nhật sớm nhất!
            </p>
            <Link href="/" className="btn btn-outline" style={{ marginTop: '20px' }}>Quay lại Trang chủ</Link>
          </div>
        ) : (
          <div className="news-grid">
            {category.posts.map((post) => (
              <div key={post.id} className="news-card">
                <div 
                  className="news-image" 
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=600')` }}
                >
                  <span className="news-category">{category.name}</span>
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
