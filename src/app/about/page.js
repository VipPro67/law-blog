import Link from 'next/link';
import { Shield, Award, Users, Scale, CheckCircle2, BadgeCheck } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export const metadata = {
  title: 'Giới thiệu',
  description: `Tìm hiểu về ${siteConfig.fullName}, sứ mệnh, giá trị cốt lõi và đội ngũ luật sư chuyên môn cao tại TP. Hồ Chí Minh.`,
};

const lawyers = [
  {
    name: 'Luật sư Trần Ngọc An',
    role: 'Luật sư Điều hành / Trưởng Văn phòng',
    credential: `Thẻ Luật sư - ${siteConfig.barAssociation}`,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400',
    desc: 'Hơn 15 năm kinh nghiệm tranh tụng Hình sự, giải quyết tranh chấp Đất đai, Thừa kế phức tạp tại Tòa án nhân dân các cấp.',
  },
  {
    name: 'Luật sư Nguyễn Minh Châu',
    role: 'Luật sư Thành viên / Thạc sĩ Luật học',
    credential: `Thẻ Luật sư - ${siteConfig.barAssociation}`,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400',
    desc: 'Chuyên gia tư vấn Pháp luật Doanh nghiệp, Hợp đồng thương mại, Sở hữu trí tuệ, Lao động và Hôn nhân gia đình.',
  },
];

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: '#f8fafc' }}>
      {/* Page Header */}
      <section
        style={{
          backgroundImage:
            'linear-gradient(rgba(10, 25, 47, 0.85), rgba(10, 25, 47, 0.95)), url("https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200")',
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
      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <div className="about-intro-grid">
            <div>
              <h2 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '2rem', marginBottom: '20px' }}>
                Câu Chuyện &amp; Sứ Mệnh
              </h2>
              <p style={{ color: 'var(--text-dark)', lineHeight: 1.7, marginBottom: '15px' }}>
                Được thành lập bởi đội ngũ luật sư giàu kinh nghiệm thực chiến và tâm huyết với nghề thuộc {siteConfig.barAssociation}, {siteConfig.fullName} từng bước khẳng định vị thế là đơn vị cung cấp dịch vụ pháp lý tin cậy cho hàng ngàn khách hàng.
              </p>
              <p style={{ color: 'var(--text-dark)', lineHeight: 1.7, marginBottom: '20px' }}>
                Chúng tôi không chỉ tư vấn pháp luật thuần túy, mà luôn nỗ lực tìm kiếm giải pháp thực tiễn tối ưu, bảo vệ tối đa quyền và lợi ích hợp pháp của khách hàng trong mọi hoàn cảnh. Sứ mệnh của chúng tôi là: <strong>&ldquo;{siteConfig.slogan}&rdquo;</strong>.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  'Bảo vệ quyền lợi hợp pháp của khách hàng dựa trên nền tảng pháp luật hiện hành.',
                  'Đề xuất phương án thực chiến, tối ưu thời gian và chi phí cho từng hồ sơ.',
                  'Tuân thủ nghiêm ngặt Quy tắc đạo đức và ứng xử nghề nghiệp Luật sư Việt Nam.',
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <CheckCircle2 size={20} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ color: 'var(--text-dark)', fontSize: '0.95rem' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div
              style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=600")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: '8px',
                height: '380px',
                boxShadow: 'var(--shadow-lg)',
              }}
            />
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section-padding" style={{ backgroundColor: '#f1f5f9' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '2rem', marginBottom: '15px' }}>
            Giá Trị Cốt Lõi
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 45px auto' }}>
            Kim chỉ nam giúp {siteConfig.name} xây dựng niềm tin vững chắc nơi khách hàng cá nhân và doanh nghiệp.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            {[
              {
                icon: <Shield size={32} />,
                title: 'Bảo Mật Tuyệt Đối',
                desc: 'Mọi thông tin khách hàng và chi tiết hồ sơ vụ việc luôn được bảo mật ở cấp độ cao nhất.',
              },
              {
                icon: <Award size={32} />,
                title: 'Tận Tâm & Uy Tín',
                desc: 'Làm việc trách nhiệm, minh bạch về phạm vi công việc và đặt quyền lợi hợp pháp của khách hàng lên hàng đầu.',
              },
              {
                icon: <Scale size={32} />,
                title: 'Kinh Nghiệm Thực Chiến',
                desc: 'Đội ngũ luật sư có bề dày tranh tụng thực tiễn tại các cấp Tòa án và làm việc với cơ quan nhà nước.',
              },
              {
                icon: <Users size={32} />,
                title: 'Giải Pháp Đồng Bộ',
                desc: 'Giải quyết vụ việc toàn diện, kết hợp hài hòa giữa thương lượng, thủ tục hành chính và tố tụng.',
              },
            ].map((val, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#ffffff',
                  padding: '30px',
                  borderRadius: '8px',
                  boxShadow: 'var(--shadow-sm)',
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
                  {val.icon}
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

      {/* Lawyers Section */}
      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '2rem', marginBottom: '15px' }}>
            Đội Ngũ Luật Sư Sáng Lập
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 45px auto' }}>
            Những luật sư có chuyên môn sâu rộng và bề dày kinh nghiệm trực tiếp tư vấn và tham gia bảo vệ quyền lợi cho khách hàng.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', justifyContent: 'center' }}>
            {lawyers.map((lawyer) => (
              <div
                key={lawyer.name}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-md)',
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
    </div>
  );
}
