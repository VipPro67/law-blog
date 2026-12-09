import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { prepareArticleContent } from '@/lib/legalDocParser';
import { ChevronRight, Calendar, Tag, Phone, ArrowLeft, Clock, Scale, ShieldAlert, ListOrdered, EyeOff } from 'lucide-react';
import ViewTracker from '@/components/ViewTracker';
import PostReaderTools from '@/components/PostReaderTools';
import PostAttachmentsViewer from '@/components/PostAttachmentsViewer';
import { getSiteConfig } from '@/lib/getSiteConfig';

export const revalidate = 300; // Revalidate every 5 minutes (ISR)

function estimateReadingMinutes(html) {
  const plainText = (html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const wordCount = plainText ? plainText.split(' ').length : 0;
  return Math.max(1, Math.ceil(wordCount / 220));
}

export async function generateStaticParams() {
  try {
    const posts = await db.post.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return posts.map((p) => ({
      slug: p.slug,
    }));
  } catch (error) {
    console.error('Failed to generate static params:', error);
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  try {
    const post = await db.post.findUnique({
      where: { slug },
      select: {
        title: true,
        summary: true,
        published: true,
        createdAt: true,
        updatedAt: true,
        category: {
          select: { name: true },
        },
      },
    });

    if (!post || !post.published) {
      return {
        title: 'Không tìm thấy bài viết',
      };
    }

    return {
      title: post.title,
      description: post.summary,
      alternates: {
        canonical: `/post/${slug}`,
      },
      openGraph: {
        type: 'article',
        locale: 'vi_VN',
        title: post.title,
        description: post.summary,
        publishedTime: post.createdAt.toISOString(),
        modifiedTime: post.updatedAt.toISOString(),
        section: post.category?.name,
      },
    };
  } catch {
    return {
      title: 'Bài viết pháp luật',
    };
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
      updatedAt: true,
      published: true,
      category: {
        select: {
          name: true,
          slug: true,
        },
      },
      attachments: {
        select: {
          id: true,
          filename: true,
          mimeType: true,
          size: true,
        },
        orderBy: { createdAt: 'asc' },
      },
    },
  });

  if (!post) {
    notFound();
  }

  let isAdminPreview = false;
  if (!post.published) {
    const session = await getAdminSession();
    if (!session) {
      notFound();
    }
    isAdminPreview = true;
  }

  const readingMinutes = estimateReadingMinutes(post.content);
  const { htmlWithAnchors, headings } = prepareArticleContent(post.content);

  const [categories, otherPosts, siteConfig] = await Promise.all([
    db.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
      },
      orderBy: { name: 'asc' },
    }),
    db.post.findMany({
      where: {
        published: true,
        NOT: { id: post.id },
      },
      take: 5,
      select: {
        id: true,
        title: true,
        slug: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    }),
    getSiteConfig(),
  ]);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.summary,
    datePublished: post.createdAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: {
      '@type': 'Organization',
      name: siteConfig.fullName,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.fullName,
    },
    mainEntityOfPage: `${siteConfig.url}/post/${post.slug}`,
  };

  return (
    <div style={{ backgroundColor: '#f8fafc', padding: '50px 0' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="container">
        {isAdminPreview && (
          <div className="draft-preview-banner no-print">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <EyeOff size={18} />
              <span>
                <strong>Chế độ xem trước Bản nháp:</strong> Bài viết này chưa được công khai với khách truy cập.
              </span>
            </div>
            <Link href={`/admin/posts/${post.id}/edit`} style={{ textDecoration: 'underline', fontWeight: 700 }}>
              Quay lại chỉnh sửa &rarr;
            </Link>
          </div>
        )}

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="no-print" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '28px', flexWrap: 'wrap' }}>
          <Link href="/">Trang chủ</Link>
          <ChevronRight size={14} />
          <Link href={`/category/${post.category.slug}`}>{post.category.name}</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--primary)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '320px' }}>
            {post.title}
          </span>
        </nav>

        <div className="post-detail-grid">
          {/* Main Content Column */}
          <article className="article-printable" style={{ backgroundColor: '#ffffff', padding: '36px', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)' }}>
            <h1 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', color: 'var(--primary)', marginBottom: '18px', lineHeight: 1.25, fontFamily: 'var(--font-title)' }}>
              {post.title}
            </h1>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '26px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', gap: '18px', color: 'var(--text-muted)', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} /> {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                </span>
                <Link href={`/category/${post.category.slug}`} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--secondary)', fontWeight: 500 }}>
                  <Tag size={14} /> {post.category.name}
                </Link>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Clock size={14} /> ~{readingMinutes} phút đọc
                </span>
                {post.published && <ViewTracker slug={slug} initialViews={post.views} />}
              </div>

              <PostReaderTools title={post.title} />
            </div>

            {post.thumbnail && (
              <div style={{ marginBottom: '26px', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                <img
                  src={post.thumbnail}
                  alt={post.title}
                  style={{ width: '100%', maxHeight: '380px', objectFit: 'cover', display: 'block' }}
                />
              </div>
            )}

            <div style={{ fontStyle: 'italic', fontSize: '1.08rem', color: '#475569', backgroundColor: '#f1f5f9', padding: '16px 20px', borderRadius: '4px', borderLeft: '4px solid var(--accent)', marginBottom: '26px', lineHeight: 1.55 }}>
              {post.summary}
            </div>

            {/* Table of Contents for multi-section legal articles */}
            {headings.length >= 2 && (
              <nav className="post-toc-box no-print" aria-label="Mục lục bài viết">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--primary)', marginBottom: '10px', fontSize: '0.98rem' }}>
                  <ListOrdered size={17} color="var(--accent)" />
                  <span>Mục lục nội dung</span>
                </div>
                <ul className="post-toc-list">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? 'toc-sub' : undefined}>
                      <a href={`#${h.id}`}>{h.text}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div
              id="article-content-root"
              className="article-body"
              style={{ lineHeight: 1.75, fontSize: '1.05rem', color: '#334155' }}
              dangerouslySetInnerHTML={{ __html: htmlWithAnchors }}
            />

            {/* Legal Attachments */}
            <PostAttachmentsViewer attachments={post.attachments} />

            {/* Legal Disclaimer */}
            <div className="legal-disclaimer-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: 700, marginBottom: '6px' }}>
                <ShieldAlert size={16} />
                <span>Lưu ý miễn trừ trách nhiệm pháp lý</span>
              </div>
              Nội dung bài viết được biên tập bởi Ban Chuyên Môn {siteConfig.fullName} nhằm mục đích cung cấp thông tin tham khảo chung tại thời điểm đăng tải. Để được đánh giá chính xác theo tình tiết hồ sơ thực tế và văn bản pháp luật đang có hiệu lực, quý khách vui lòng liên hệ trực tiếp với luật sư.
            </div>

            {/* In-article CTA */}
            <div className="post-cta-box no-print">
              <div>
                <h3>Bạn đang gặp vướng mắc pháp lý tương tự?</h3>
                <p>Kết nối ngay với luật sư chuyên trách của {siteConfig.name} để được phân tích hồ sơ và tư vấn phương án bảo vệ quyền lợi hợp pháp.</p>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a href={siteConfig.hotlinePrimaryHref} className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.92rem' }}>
                  <Phone size={16} /> {siteConfig.hotlinePrimary}
                </a>
                <Link href="/contact#tu-van-form" className="btn btn-secondary" style={{ padding: '10px 18px', fontSize: '0.92rem' }}>
                  Đặt lịch tư vấn
                </Link>
              </div>
            </div>

            <div className="no-print" style={{ marginTop: '32px', paddingTop: '20px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <Link href={`/category/${post.category.slug}`} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--secondary)', fontWeight: 600 }}>
                <ArrowLeft size={16} /> Xem các bài viết cùng chuyên mục
              </Link>
              <Link href="/posts" style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.92rem' }}>
                Tất cả bài viết pháp luật &rarr;
              </Link>
            </div>
          </article>

          {/* Sidebar Column */}
          <aside className="no-print" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {/* Consultation Widget */}
            <div style={{ backgroundColor: 'var(--primary)', color: 'var(--text-light)', padding: '28px', borderRadius: '8px', boxShadow: 'var(--shadow-md)', borderTop: '4px solid var(--accent)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', marginBottom: '10px' }}>
                <Scale size={20} />
                <h3 style={{ color: 'var(--accent)', fontFamily: 'var(--font-title)', fontSize: '1.25rem', margin: 0 }}>Tư Vấn Pháp Luật</h3>
              </div>
              <p style={{ fontSize: '0.9rem', opacity: 0.85, marginBottom: '18px' }}>
                Đội ngũ {siteConfig.name} sẵn sàng lắng nghe và hỗ trợ giải đáp mọi vướng mắc pháp lý của quý khách.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <a href={siteConfig.hotlinePrimaryHref} style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '12px 15px', borderRadius: '4px', fontWeight: 700, color: 'var(--accent)' }}>
                  <Phone size={18} /> {siteConfig.hotlinePrimary}
                </a>
                {siteConfig.hotlineSecondary && (
                  <a href={siteConfig.hotlineSecondaryHref} style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '12px 15px', borderRadius: '4px', fontWeight: 700, color: 'var(--accent)' }}>
                    <Phone size={18} /> {siteConfig.hotlineSecondary}
                  </a>
                )}
                <Link href="/contact#tu-van-form" className="btn btn-primary" style={{ width: '100%', padding: '10px 16px', fontSize: '0.92rem' }}>
                  Gửi yêu cầu trực tuyến
                </Link>
              </div>
            </div>

            {/* Categories List Widget */}
            <div style={{ backgroundColor: '#ffffff', padding: '28px', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)' }}>
              <h3 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '1.2rem', marginBottom: '18px', borderBottom: '2px solid var(--accent)', paddingBottom: '10px' }}>
                Dịch Vụ Luật Sư
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {categories.map((cat) => (
                  <li key={cat.id} style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                    <Link
                      href={`/category/${cat.slug}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.95rem',
                        color: cat.slug === post.category.slug ? 'var(--secondary)' : 'var(--text-dark)',
                        fontWeight: cat.slug === post.category.slug ? 700 : 400,
                      }}
                    >
                      <span>{cat.name}</span>
                      <ChevronRight size={14} color="var(--text-muted)" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other Latest Posts Widget */}
            <div style={{ backgroundColor: '#ffffff', padding: '28px', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)' }}>
              <h3 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '1.2rem', marginBottom: '18px', borderBottom: '2px solid var(--accent)', paddingBottom: '10px' }}>
                Bài Viết Mới Nhất
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {otherPosts.map((op) => (
                  <li key={op.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <Link href={`/post/${op.slug}`} style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--primary)', lineHeight: 1.35 }}>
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
