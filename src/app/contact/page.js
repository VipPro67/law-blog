import { db } from '@/lib/db';
import ConsultationForm from '@/components/ConsultationForm';
import { Phone, Mail, MapPin, Gavel, Clock } from 'lucide-react';

export default async function ContactPage() {
  let categories = [];
  try {
    categories = await db.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
      },
      orderBy: { name: 'asc' }
    });
  } catch (error) {
    console.error("Failed to load categories for contact page:", error);
  }

  return (
    <div style={{ backgroundColor: '#f8fafc' }}>
      {/* Header Banner */}
      <section style={{
        backgroundImage: 'linear-gradient(rgba(10, 25, 47, 0.85), rgba(10, 25, 47, 0.95)), url("https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=1200")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#ffffff',
        padding: '80px 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-title)', marginBottom: '15px', color: 'var(--accent)' }}>
            Liên Hệ Với Chúng Tôi
          </h1>
          <p style={{ fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto', opacity: 0.9, lineHeight: 1.6 }}>
            Văn phòng Luật sư Ngọc An luôn sẵn sàng hỗ trợ giải đáp trực tuyến và tiếp nhận hồ sơ yêu cầu tư vấn 24/7.
          </p>
        </div>
      </section>

      {/* Grid Content */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '50px' }}>
            {/* Information Column */}
            <div>
              <h2 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '1.8rem', marginBottom: '20px' }}>
                Thông Tin Văn Phòng
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '30px' }}>
                Quý khách có thể liên hệ trực tiếp qua hotline, gửi email hoặc đến trực tiếp trụ sở văn phòng của Luật Ngọc An để được trao đổi chi tiết cùng luật sư chuyên trách.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                {/* Trụ sở chính */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div style={{
                    color: 'var(--accent)',
                    backgroundColor: 'rgba(var(--primary-rgb), 0.05)',
                    width: '46px',
                    height: '46px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '5px' }}>Trụ Sở Chính</h3>
                    <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: 1.4 }}>
                      Tầng 5, Tòa nhà Ngọc An, 123 Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh
                    </p>
                  </div>
                </div>

                {/* Điện thoại */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div style={{
                    color: 'var(--accent)',
                    backgroundColor: 'rgba(var(--primary-rgb), 0.05)',
                    width: '46px',
                    height: '46px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Phone size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '5px' }}>Điện Thoại Hỗ Trợ 24/7</h3>
                    <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: 1.4, fontWeight: 600 }}>
                      0909 123 456 - 0908 765 432
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div style={{
                    color: 'var(--accent)',
                    backgroundColor: 'rgba(var(--primary-rgb), 0.05)',
                    width: '46px',
                    height: '46px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '5px' }}>Hòm Thư Điện Tử</h3>
                    <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: 1.4 }}>
                      contact@luatngocan.example.com
                    </p>
                  </div>
                </div>

                {/* Giờ làm việc */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div style={{
                    color: 'var(--accent)',
                    backgroundColor: 'rgba(var(--primary-rgb), 0.05)',
                    width: '46px',
                    height: '46px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Clock size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '5px' }}>Giờ Làm Việc</h3>
                    <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: 1.4 }}>
                      Thứ Hai - Thứ Bảy: 08:00 - 17:30 <br />
                      Hỗ trợ trực tuyến Hotline & Email: 24/7
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Quote */}
              <div style={{
                marginTop: '40px',
                padding: '20px',
                backgroundColor: '#ffffff',
                borderLeft: '4px solid var(--accent)',
                borderRadius: '0 8px 8px 0',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <p style={{ fontStyle: 'italic', color: 'var(--primary)', fontWeight: 500, margin: 0, fontSize: '0.95rem' }}>
                  "Sự tin tưởng và hài lòng của khách hàng là mục tiêu cao nhất trong mọi hành động pháp lý của Văn phòng Luật Ngọc An."
                </p>
              </div>
            </div>

            {/* Form Column */}
            <div style={{
              backgroundColor: '#ffffff',
              padding: '40px',
              borderRadius: '8px',
              boxShadow: 'var(--shadow-md)',
              border: '1px solid var(--border-color)'
            }}>
              <h2 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '1.8rem', marginBottom: '25px', textAlign: 'center' }}>
                Đăng Ký Tư Vấn Pháp Luật
              </h2>
              <ConsultationForm categories={categories} />
            </div>
          </div>
        </div>
      </section>

      {/* Styled Map Placeholder */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid var(--border-color)' }}>
        <div style={{
          height: '350px',
          width: '100%',
          backgroundColor: '#e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-muted)'
        }}>
          <MapPin size={48} color="var(--primary)" style={{ marginBottom: '10px' }} />
          <h3 style={{ color: 'var(--primary)', fontWeight: 600, margin: 0 }}>Vị Trí Văn Phòng Luật Ngọc An</h3>
          <p style={{ fontSize: '0.9rem', margin: '5px 0 0 0' }}>123 Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh</p>
        </div>
      </section>
    </div>
  );
}
