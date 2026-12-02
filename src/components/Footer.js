import Link from 'next/link';
import { Mail, Phone, MapPin, Shield, Clock } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function Footer({ categories }) {
  return (
    <footer className="footer-section no-print">
      <div className="container footer-grid">
        <div className="footer-col footer-about">
          <h3>LUẬT NGỌC AN</h3>
          <p>
            {siteConfig.fullName} tự hào là điểm tựa pháp lý đáng tin cậy của quý khách hàng.
            Với đội ngũ luật sư tận tâm, chuyên môn vững vàng, giàu kinh nghiệm thực chiến,
            chúng tôi cam kết đem lại phương án tối ưu và bảo vệ tối đa quyền lợi hợp pháp cho khách hàng.
          </p>
          <p style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', opacity: 0.78 }}>
            <Shield size={14} />
            Bảo mật thông tin khách hàng tuyệt đối theo Quy tắc đạo đức Luật sư.
          </p>
        </div>

        <div className="footer-col">
          <h3>Dịch Vụ Luật Sư</h3>
          <ul className="footer-links">
            {categories.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <Link href={`/category/${cat.slug}`}>{cat.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/posts" style={{ color: 'var(--accent)' }}>
                Xem tất cả bài viết pháp luật &rarr;
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Thông Tin Liên Hệ</h3>
          <ul className="footer-contact-list">
            <li className="footer-contact-item">
              <MapPin size={18} />
              <span>{siteConfig.address}</span>
            </li>
            <li className="footer-contact-item">
              <Phone size={16} />
              <span>
                <a href={siteConfig.hotlinePrimaryHref}>{siteConfig.hotlinePrimary}</a>
                {' - '}
                <a href={siteConfig.hotlineSecondaryHref}>{siteConfig.hotlineSecondary}</a>
              </span>
            </li>
            <li className="footer-contact-item">
              <Mail size={16} />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li className="footer-contact-item">
              <Clock size={16} />
              <span>{siteConfig.workingHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p style={{ marginBottom: 8, fontSize: '0.8rem', opacity: 0.85 }}>
          Lưu ý: Các bài viết trên website chỉ mang tính chất tham khảo pháp lý chung, không thay thế cho ý kiến tư vấn pháp lý chính thức đối với từng hồ sơ cụ thể.
        </p>
        <p>&copy; {new Date().getFullYear()} {siteConfig.fullName}. Tất cả quyền lợi được bảo lưu. {siteConfig.tagline}.</p>
        <p style={{ marginTop: 6, fontSize: '0.75rem' }}>
          <Link href="/about" style={{ marginRight: 12, textDecoration: 'underline' }}>Giới thiệu</Link>
          <Link href="/contact" style={{ marginRight: 12, textDecoration: 'underline' }}>Đặt lịch tư vấn</Link>
          <Link href="/login" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Quản trị viên Đăng nhập</Link>
        </p>
      </div>
    </footer>
  );
}
