import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { ChevronRight, Calendar, Tag, Phone, ArrowLeft } from 'lucide-react';
import ViewTracker from '@/components/ViewTracker';

export const revalidate = 300; // Revalidate every 5 minutes (ISR)

export async function generateStaticParams() {
  try {
    const posts = await db.post.findMany({
      where: { published: true },
      select: { slug: true }
    });
    return posts.map((p) => ({
      slug: p.slug,
    }));
  } catch (error) {
    console.error("Failed to generate static params:", error);
    return [];
  }
}

export default async function PostDetailPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const post = await db.post.findUnique({
    where: { slug },
    select: {
      id: true,
      title: true,
      slug: true,
      summary: true,
      content: true,
      thumbnail: true,
      views: true,
      createdAt: true,
      published: true,
      category: {
        select: {
          name: true,
          slug: true
        }
      }
    }
  });

  if (!post || !post.published) {
    notFound();
  }

  // Fetch sidebar data in parallel
  const [categories, otherPosts] = await Promise.all([
    db.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
      },
      orderBy: { name: 'asc' }
    }),
    db.post.findMany({
      where: {
        published: true,
        NOT: { id: post.id }
      },
      take: 5,
      select: {
        id: true,
        title: true,
        slug: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' }
    })
  ]);

  return (
    <div style={{ backgroundColor: '#f8fafc', padding: '60px 0' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '30px' }}>
          <Link href="/">Trang chủ</Link>
          <ChevronRight size={14} />
          <Link href={`/category/${post.category.slug}`}>{post.category.name}</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--primary)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '300px' }}>
            {post.title}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '40px' }}>
          {/* Main Content Column */}
          <article style={{ backgroundColor: '#ffffff', padding: '40px', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)' }}>
            <h1 style={{ fontSize: '2.4rem', color: 'var(--primary)', marginBottom: '20px', lineHeight: 1.25, fontFamily: 'var(--font-title)' }}>
              {post.title}
            </h1>
            
            <div style={{ display: 'flex', gap: '20px', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '30px', borderBottom: '1px solid var(--border-color)', paddingBottom: '15px', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={14} /> {new Date(post.createdAt).toLocaleDateString('vi-VN')}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Tag size={14} /> {post.category.name}
              </span>
              <ViewTracker slug={slug} initialViews={post.views} />
            </div>

            <div style={{ fontStyle: 'italic', fontSize: '1.1rem', color: '#475569', backgroundColor: '#f1f5f9', padding: '15px 20px', borderRadius: '4px', borderLeft: '4px solid var(--accent)', marginBottom: '30px', lineHeight: 1.5 }}>
              {post.summary}
            </div>

            <div 
              className="article-body" 
              style={{ lineHeight: 1.7, fontSize: '1.05rem', color: '#334155' }}
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            
            <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
              <Link href={`/category/${post.category.slug}`} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--secondary)', fontWeight: 600 }}>
                <ArrowLeft size={16} /> Xem các bài viết cùng chuyên mục
              </Link>
            </div>
          </article>

          {/* Sidebar Column */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {/* Consultation Widget */}
            <div style={{ backgroundColor: 'var(--primary)', color: 'var(--text-light)', padding: '30px', borderRadius: '8px', boxShadow: 'var(--shadow-md)', borderTop: '4px solid var(--accent)' }}>
              <h3 style={{ color: 'var(--accent)', fontFamily: 'var(--font-title)', fontSize: '1.3rem', marginBottom: '15px' }}>Tư Vấn Pháp Luật 24/7</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.85, marginBottom: '20px' }}>
                Đội ngũ Luật sư Ngọc An sẵn sàng lắng nghe và giải đáp trực tuyến mọi vấn đề pháp lý của quý khách.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <a href="tel:0909123456" style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '12px 15px', borderRadius: '4px', fontWeight: 700, color: 'var(--accent)' }}>
                  <Phone size={18} /> 0909 123 456
                </a>
                <a href="tel:0908765432" style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '12px 15px', borderRadius: '4px', fontWeight: 700, color: 'var(--accent)' }}>
                  <Phone size={18} /> 0908 765 432
                </a>
              </div>
            </div>

            {/* Categories List Widget */}
            <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)' }}>
              <h3 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '1.25rem', marginBottom: '20px', borderBottom: '2px solid var(--accent)', paddingBottom: '10px' }}>Dịch Vụ Luật Sư</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {categories.map((cat) => (
                  <li key={cat.id} style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                    <Link href={`/category/${cat.slug}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.95rem', color: 'var(--text-dark)' }}>
                      <span>{cat.name}</span>
                      <ChevronRight size={14} color="var(--text-muted)" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other Latest Posts Widget */}
            <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)' }}>
              <h3 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '1.25rem', marginBottom: '20px', borderBottom: '2px solid var(--accent)', paddingBottom: '10px' }}>Bài Viết Mới Nhất</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {otherPosts.map((op) => (
                  <li key={op.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <Link href={`/post/${op.slug}`} style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--primary)', lineHeight: 1.3 }}>
                      {op.title}
                    </Link>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {new Date(op.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
