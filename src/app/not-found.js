import Link from 'next/link';
import { Scale, ArrowLeft, Phone } from 'lucide-react';
import { getSiteConfig } from '@/lib/getSiteConfig';

export const metadata = {
  title: 'Không tìm thấy trang',
};

export default async function NotFound() {
  const siteConfig = await getSiteConfig();
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--bg-light)', minHeight: '65vh', display: 'flex', alignItems: 'center' }}>
      <div className="container text-center" style={{ maxWidth: '640px' }}>
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            backgroundColor: 'rgba(var(--primary-rgb), 0.08)',
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            border: '2px solid var(--accent)',
          }}
        >
          <Scale size={32} />
        </div>
        <p style={{ color: 'var(--accent)', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>
          Lỗi 404
        </p>
        <h1 style={{ fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '14px' }}>
          Không Tìm Thấy Trang Yêu Cầu
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '30px', lineHeight: 1.6 }}>
          Đường dẫn bạn truy cập có thể đã thay đổi, được gỡ bỏ hoặc không tồn tại. Quý khách có thể quay lại trang chủ hoặc xem kho kiến thức pháp luật của {siteConfig.name}.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <Link href="/" className="btn btn-primary">
            <ArrowLeft size={16} /> Về Trang Chủ
          </Link>
          <Link href="/posts" className="btn btn-outline">
            Kiến Thức Pháp Luật
          </Link>
          <a href={siteConfig.hotlinePrimaryHref} className="btn btn-outline">
            <Phone size={16} /> Hotline {siteConfig.hotlinePrimary}
          </a>
        </div>
      </div>
    </section>
  );
}
