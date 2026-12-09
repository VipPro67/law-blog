import { db } from '@/lib/db';
import ConsultationForm from '@/components/ConsultationForm';
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { getSiteConfig } from '@/lib/getSiteConfig';

export async function generateMetadata() {
  const siteConfig = await getSiteConfig();
  return {
    title: 'Liên hệ & Đặt lịch tư vấn',
    description: `Liên hệ ${siteConfig.fullName} tại ${siteConfig.shortAddress}. Hotline: ${siteConfig.hotlinePrimary}. Đặt lịch tư vấn pháp luật nhanh chóng và bảo mật.`,
  };
}

export default async function ContactPage() {
  const [categories, siteConfig] = await Promise.all([
    db.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
      },
      orderBy: { name: 'asc' },
    }).catch((error) => {
      console.error('Failed to load categories for contact page:', error);
      return [];
    }),
    getSiteConfig(),
  ]);

  return (
    <div style={{ backgroundColor: 'var(--bg-light)' }}>
      {/* Header Banner */}
      <section
        style={{
          backgroundImage: `linear-gradient(rgba(10, 25, 47, 0.85), rgba(10, 25, 47, 0.95)), url("${siteConfig.images?.contactHeaderImage || 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=1200'}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#ffffff',
          padding: '80px 0',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-title)', marginBottom: '15px', color: 'var(--accent)' }}>
            Liên Hệ Với Chúng Tôi
          </h1>
          <p style={{ fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto', opacity: 0.9, lineHeight: 1.6 }}>
            {siteConfig.fullName} luôn sẵn sàng hỗ trợ giải đáp trực tuyến và tiếp nhận hồ sơ yêu cầu tư vấn.
          </p>
        </div>
      </section>

      {/* Grid Content */}
      <section className="section-padding">
        <div className="container">
          <div className="contact-page-grid">
            {/* Information Column */}
            <div>
              <h2 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '1.8rem', marginBottom: '20px' }}>
                Thông Tin Văn Phòng
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '30px' }}>
                Quý khách có thể liên hệ trực tiếp qua hotline, gửi email hoặc đến trực tiếp trụ sở văn phòng của {siteConfig.name} để được trao đổi chi tiết cùng luật sư chuyên trách.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                {/* Trụ sở chính */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div
                    style={{
                      color: 'var(--accent)',
                      backgroundColor: 'rgba(var(--primary-rgb), 0.06)',
                      width: '46px',
                      height: '46px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '5px' }}>Trụ Sở Chính</h3>
                    <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: 1.4 }}>
                      {siteConfig.address}
                    </p>
                  </div>
                </div>

                {/* Điện thoại */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div
                    style={{
                      color: 'var(--accent)',
                      backgroundColor: 'rgba(var(--primary-rgb), 0.06)',
                      width: '46px',
                      height: '46px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Phone size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '5px' }}>Điện Thoại Hỗ Trợ</h3>
                    <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: 1.4, fontWeight: 600 }}>
                      <a href={siteConfig.hotlinePrimaryHref}>{siteConfig.hotlinePrimary}</a>
                      {siteConfig.hotlineSecondary && (
                        <>
                          {' - '}
                          <a href={siteConfig.hotlineSecondaryHref}>{siteConfig.hotlineSecondary}</a>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div
                    style={{
                      color: 'var(--accent)',
                      backgroundColor: 'rgba(var(--primary-rgb), 0.06)',
                      width: '46px',
                      height: '46px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '5px' }}>Hòm Thư Điện Tử</h3>
                    <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: 1.4 }}>
                      <a href={`mailto:${siteConfig.email}`} style={{ textDecoration: 'underline', color: 'var(--secondary)' }}>
                        {siteConfig.email}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Giờ làm việc */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div
                    style={{
                      color: 'var(--accent)',
                      backgroundColor: 'rgba(var(--primary-rgb), 0.06)',
                      width: '46px',
                      height: '46px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Clock size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '5px' }}>Giờ Làm Việc</h3>
                    <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: 1.4 }}>
                      {siteConfig.workingHours} <br />
                      {siteConfig.contactSupportNote || 'Hỗ trợ trực tuyến Hotline & Email:'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Quote */}
              <div
                style={{
                  marginTop: '40px',
                  padding: '20px',
                  backgroundColor: '#ffffff',
                  borderLeft: '4px solid var(--accent)',
                  borderRadius: '0 8px 8px 0',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <p style={{ fontStyle: 'italic', color: 'var(--primary)', fontWeight: 500, margin: 0, fontSize: '0.95rem' }}>
                  &ldquo;{siteConfig.contactQuote}&rdquo;
                </p>
              </div>
            </div>

            {/* Form Column */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '8px',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid var(--border-color)',
                overflow: 'hidden',
              }}
            >
              <ConsultationForm categories={categories} />
            </div>
          </div>
        </div>
      </section>

      {/* Location Map Section */}
      <section style={{ backgroundColor: '#ffffff', borderTop: '1px solid var(--border-color)', padding: '50px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h2 style={{ color: 'var(--primary)', fontSize: '1.5rem', marginBottom: '4px' }}>
                Chỉ Đường Đến {siteConfig.fullName}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>{siteConfig.address}</p>
            </div>
            <a
              href={siteConfig.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ padding: '10px 18px', fontSize: '0.9rem' }}
            >
              Mở trên Google Maps <ExternalLink size={15} />
            </a>
          </div>
          <div style={{ borderRadius: 'var(--card-radius)', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)' }}>
            <iframe
              title={`Bản đồ ${siteConfig.fullName}`}
              src={siteConfig.mapEmbedUrl || 'https://www.openstreetmap.org/export/embed.html?bbox=106.6960%2C10.7700%2C106.7050%2C10.7775&layer=mapnik&marker=10.7736%2C106.7005'}
              style={{ width: '100%', height: '340px', border: 0, display: 'block' }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
