import Link from 'next/link';
import { Mail, Phone, MapPin, Shield } from 'lucide-react';

export default function Footer({ categories }) {
  return (
    <footer className="footer-section">
      <div className="container footer-grid">
        <div className="footer-col footer-about">
          <h3>LUẬT NGỌC AN</h3>
          <p>
            Văn phòng Luật Ngọc An tự hào là điểm tựa pháp lý đáng tin cậy của quý khách hàng.
            Với đội ngũ luật sư tận tâm, chuyên môn vững vàng, giàu kinh nghiệm thực chiến,
            chúng tôi cam kết đem lại phương án tối ưu và bảo vệ tối đa quyền lợi cho khách hàng.
          </p>
          <p style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', opacity: 0.7 }}>
            <Shield size={14} />
            Bảo mật thông tin khách hàng tuyệt đối.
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
          </ul>
        </div>

        <div className="footer-col">
          <h3>Thông Tin Liên Hệ</h3>
          <ul className="footer-contact-list">
            <li className="footer-contact-item">
              <MapPin size={18} />
              <span>Tầng 5, Tòa nhà Ngọc An, 123 Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh</span>
            </li>
            <li className="footer-contact-item">
              <Phone size={16} />
              <span>0909 123 456 - 0908 765 432</span>
            </li>
            <li className="footer-contact-item">
              <Mail size={16} />
              <span>contact@luatngocan.example.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Luật Ngọc An. Tất cả quyền lợi được bảo lưu. Điểm tựa pháp lý vững chắc.</p>
        <p style={{ marginTop: 5, fontSize: '0.75rem' }}>
          <Link href="/login" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Quản trị viên Đăng nhập</Link>
        </p>
      </div>
    </footer>
  );
}
