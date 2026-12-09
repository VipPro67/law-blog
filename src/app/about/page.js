import Link from 'next/link';
import { Shield, Award, Users, Scale, CheckCircle2, BadgeCheck } from 'lucide-react';
import { getSiteConfig } from '@/lib/getSiteConfig';

export async function generateMetadata() {
  const siteConfig = await getSiteConfig();
  return {
    title: 'Giới thiệu',
    description: `Tìm hiểu về ${siteConfig.fullName}, sứ mệnh, giá trị cốt lõi và đội ngũ luật sư chuyên môn cao tại TP. Hồ Chí Minh.`,
  };
}

export default async function AboutPage() {
  const siteConfig = await getSiteConfig();
  const lawyers = (siteConfig.lawyers || []).filter(
    (lawyer) => typeof lawyer?.name === 'string' && lawyer.name.trim()
  );
  const storyParagraph1 =
    typeof siteConfig.aboutStoryParagraph1 === 'string' ? siteConfig.aboutStoryParagraph1 : '';
  const storyParagraph2 =
    typeof siteConfig.aboutStoryParagraph2 === 'string' ? siteConfig.aboutStoryParagraph2 : '';
  const storySlogan = typeof siteConfig.slogan === 'string' ? siteConfig.slogan : '';
  const storyBullets = (siteConfig.aboutStoryBullets || []).filter(
    (item) => typeof item === 'string' && item.trim()
  );
  const coreValues = (siteConfig.coreValues || []).filter(
    (value) => typeof value?.title === 'string' && value.title.trim()
  );
  const hasStoryContent = [
    storyParagraph1,
    storyParagraph2,
    storySlogan,
    ...storyBullets,
  ].some((content) => typeof content === 'string' && content.trim());
  const coreValueIcons = [
    <Shield key="s" size={32} />,
    <Award key="a" size={32} />,
    <Scale key="sc" size={32} />,
    <Users key="u" size={32} />,
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-light)' }}>
      {/* Page Header */}
      <section
        style={{
          backgroundImage: `linear-gradient(rgba(10, 25, 47, 0.85), rgba(10, 25, 47, 0.95)), url("${siteConfig.images?.aboutHeaderImage || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200'}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#ffffff',
          padding: '80px 0',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-title)', marginBottom: '15px', color: 'var(--accent)' }}>
            Về Chúng Tôi - {siteConfig.name}
          </h1>
          <p style={{ fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto', opacity: 0.9, lineHeight: 1.6 }}>
            {siteConfig.fullName} tự hào là điểm tựa pháp lý vững chắc, cung cấp giải pháp toàn diện và thực chiến hàng đầu cho khách hàng cá nhân và doanh nghiệp.
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      {siteConfig.sections?.showAboutStory !== false && hasStoryContent && (
        <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
          <div className="container">
            <div className="about-intro-grid">
              <div>
                <h2 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '2rem', marginBottom: '20px' }}>
                  {siteConfig.aboutStoryTitle || 'Câu Chuyện & Sứ Mệnh'}
                </h2>
                {storyParagraph1.trim() && (
                  <p style={{ color: 'var(--text-dark)', lineHeight: 1.7, marginBottom: '15px' }}>
                    {storyParagraph1}
                  </p>
                )}
                {(storyParagraph2.trim() || storySlogan.trim()) && (
                  <p style={{ color: 'var(--text-dark)', lineHeight: 1.7, marginBottom: '20px' }}>
                    {storyParagraph2}
                    {storySlogan.trim() && (
                      <> Sứ mệnh của chúng tôi là: <strong>&ldquo;{storySlogan}&rdquo;</strong>.</>
                    )}
                  </p>
                )}
                {storyBullets.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {storyBullets.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <CheckCircle2 size={20} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ color: 'var(--text-dark)', fontSize: '0.95rem' }}>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div
                style={{
                  backgroundImage: `url("${siteConfig.images?.aboutIntroImage || 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=600'}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: 'var(--card-radius)',
                  height: '380px',
                  boxShadow: 'var(--card-shadow)',
                }}
              />
            </div>
          </div>
        </section>
      )}

      {/* Core Values Section */}
      {siteConfig.sections?.showCoreValues !== false && coreValues.length > 0 && (
        <section className="section-padding" style={{ backgroundColor: '#f1f5f9' }}>
          <div className="container text-center">
            <h2 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '2rem', marginBottom: '15px' }}>
              Giá Trị Cốt Lõi
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 45px auto' }}>
              Kim chỉ nam giúp {siteConfig.name} xây dựng niềm tin vững chắc nơi khách hàng cá nhân và doanh nghiệp.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
              {coreValues.map((val, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: 'var(--card-bg)',
                    padding: '30px',
                    borderRadius: 'var(--card-radius)',
                    boxShadow: 'var(--card-shadow)',
                    border: '1px solid var(--border-color)',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      color: 'var(--accent)',
                      backgroundColor: 'rgba(var(--primary-rgb), 0.06)',
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 20px auto',
                    }}
                  >
                    {coreValueIcons[idx % coreValueIcons.length]}
                  </div>
                  <h3 style={{ color: 'var(--primary)', fontSize: '1.25rem', marginBottom: '10px', fontWeight: 700 }}>
                    {val.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lawyers Section */}
      {siteConfig.sections?.showLawyers !== false && lawyers.length > 0 && (
        <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
          <div className="container text-center">
            <h2 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '2rem', marginBottom: '15px' }}>
              {siteConfig.aboutTeamTitle || 'Đội Ngũ Luật Sư Sáng Lập'}
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 45px auto' }}>
              {siteConfig.aboutTeamSubtitle}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', justifyContent: 'center' }}>
              {lawyers.map((lawyer, idx) => (
                <div
                  key={`${lawyer.name}-${idx}`}
                  style={{
                    backgroundColor: 'var(--card-bg)',
                    borderRadius: 'var(--card-radius)',
                    overflow: 'hidden',
                    boxShadow: 'var(--card-shadow)',
                    border: '1px solid var(--border-color)',
                    maxWidth: '360px',
                    width: '100%',
                    margin: '0 auto',
                  }}
                >
                  <div
                    style={{
                      backgroundImage: `url("${lawyer.image}")`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'top center',
                      height: '300px',
                    }}
                  />
                  <div style={{ padding: '25px', textAlign: 'left' }}>
                    <h3 style={{ color: 'var(--primary)', fontSize: '1.25rem', marginBottom: '5px', fontWeight: 700 }}>
                      {lawyer.name}
                    </h3>
                    <span style={{ color: 'var(--accent)', fontSize: '0.88rem', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                      {lawyer.role}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--secondary)', marginBottom: '12px', fontWeight: 500 }}>
                      <BadgeCheck size={15} />
                      <span>{lawyer.credential}</span>
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.55 }}>
                      {lawyer.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '50px' }}>
              <Link href="/contact" className="btn btn-primary">Liên Hệ Luật Sư Ngay</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
