import Link from 'next/link';
import { db } from '@/lib/db';
import { ShieldCheck, Scale, ArrowRight, Gavel, Users, Briefcase, GraduationCap, FileText, HeartHandshake, Phone, Mail } from 'lucide-react';
import ConsultationForm from '@/components/ConsultationForm';
import PostsListClient from '@/components/PostsListClient';
import { Suspense } from 'react';
import { unstable_cache } from 'next/cache';

const getHomeCategories = unstable_cache(
  async () => {
    return db.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
      },
      orderBy: { name: 'asc' }
    });
  },
  ['home-categories'],
  { revalidate: 300, tags: ['categories-list'] }
);

const getHomeCategoriesWithPosts = unstable_cache(
  async () => {
    return db.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        posts: {
          where: { published: true },
          take: 3,
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            title: true,
            slug: true,
            summary: true,
            thumbnail: true,
            createdAt: true,
            category: {
              select: {
                name: true,
                slug: true
              }
            }
          }
        }
      },
      orderBy: { name: 'asc' }
    });
  },
  ['home-categories-with-posts'],
  { revalidate: 300, tags: ['posts-list', 'categories-list'] }
);

const iconMap = {
  'luat-su-dat-dai': <Scale size={24} />,
  'luat-su-hon-nhan-gia-dinh': <Users size={24} />,
  'luat-su-thua-ke': <FileText size={24} />,
  'luat-su-dan-su': <Gavel size={24} />,
  'luat-su-hinh-su': <ShieldCheck size={24} />,
  'luat-su-doanh-nghiep': <Briefcase size={24} />,
};

export default async function HomePage() {
  let categories = [];
  let categoriesWithPosts = [];

  try {
    const [fetchedCategories, fetchedCategoriesWithPosts] = await Promise.all([
      getHomeCategories(),
      getHomeCategoriesWithPosts()
    ]);
    categories = fetchedCategories;
    categoriesWithPosts = fetchedCategoriesWithPosts;
  } catch (error) {
    console.error("Failed to load home data:", error);
  }

  // Count total posts across all categories to check if we have any posts
  const hasPosts = categoriesWithPosts.some(cat => cat.posts.length > 0);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-content animate-fade-in-up">
          <span className="hero-subtitle">Văn phòng Luật sư Luật Ngọc An</span>
          <h2 className="hero-title">Đồng Hành Pháp Lý - Kiến Tạo Thành Công</h2>
          <p className="hero-description">
            Chúng tôi cung cấp giải pháp pháp lý toàn diện, thực chiến và bảo mật tuyệt đối cho cá nhân và doanh nghiệp.
            Hãy để đội ngũ luật sư giàu kinh nghiệm gánh vác mọi khó khăn pháp lý cùng bạn.
          </p>
          <div className="hero-buttons">
            <a href="#tu-van" className="btn btn-primary">Đăng Ký Tư Vấn</a>
            <a href="#dich-vu" className="btn btn-secondary">Xem Dịch Vụ</a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-item">
            <div className="stat-number">10+</div>
            <div className="stat-label">Năm Kinh Nghiệm</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Vụ Việc Thành Công</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">20+</div>
            <div className="stat-label">Luật Sư & Cộng Sự</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">98%</div>
            <div className="stat-label">Khách Hàng Hài Lòng</div>
          </div>
        </div>
      </section>

      {/* News & Blog Section (Moved ABOVE Practice Areas & Classified by Category) */}
      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container text-center">
          <h2 className="section-title">Tin Tức & Kiến Thức Pháp Luật</h2>
          <p className="section-subtitle">
            Cập nhật các kiến thức pháp lý mới nhất, hướng dẫn thủ tục hành chính hữu ích phân chia theo từng chuyên mục pháp lý.
          </p>
          
          {hasPosts ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '50px', marginTop: '45px' }}>
              {categoriesWithPosts.map((cat) => {
                if (cat.posts.length === 0) return null;
                
                return (
                  <div key={cat.id} style={{ textAlign: 'left' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid var(--accent)', paddingBottom: '10px', marginBottom: '25px' }}>
                      <h3 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', fontSize: '1.5rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {cat.name}
                      </h3>
                      <Link href={`/category/${cat.slug}`} style={{ fontSize: '0.9rem', color: 'var(--secondary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        Xem tất cả &rarr;
                      </Link>
                    </div>

                    <Suspense fallback={<div>Đang tải bài viết...</div>}>
                      <PostsListClient posts={cat.posts} showViewToggle={true} />
                    </Suspense>
                  </div>
                );
              })}
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Chưa có tin tức hay bài viết kiến thức pháp luật nào.</p>
          )}

          <div style={{ marginTop: '50px' }}>
            <Link href="/posts" className="btn btn-outline">Xem tất cả bài viết</Link>
          </div>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section id="dich-vu" className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container text-center">
          <h2 className="section-title">Lĩnh Vực Hoạt Động</h2>
          <p className="section-subtitle">
            Luật Ngọc An sở hữu năng lực thực chiến vượt trội trong nhiều lĩnh vực luật pháp, hỗ trợ khách hàng giải quyết mọi khó khăn.
          </p>
          
          <div className="practice-areas-grid">
            {categories.map((cat) => (
              <div key={cat.id} className="area-card">
                <div className="area-icon">
                  {iconMap[cat.slug] || <Scale size={24} />}
                </div>
                <h3 className="area-title">{cat.name}</h3>
                <p className="area-description">{cat.description}</p>
                <Link href={`/category/${cat.slug}`} className="area-link">
                  Tìm hiểu thêm <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section section-padding">
        <div className="container text-center">
          <h2 className="section-title">Tại Sao Chọn Luật Ngọc An</h2>
          <p className="section-subtitle">
            Chúng tôi luôn đặt quyền lợi của khách hàng làm trọng tâm, hành động dựa trên đạo đức nghề nghiệp và tính thực tiễn cao.
          </p>
          
          <div className="why-grid">
            <div className="why-card glass">
              <div className="why-icon">
                <GraduationCap size={32} />
              </div>
              <h3>Kinh Nghiệm Thực Chiến</h3>
              <p>Luật sư của chúng tôi không chỉ nắm vững lý thuyết mà còn có nhiều năm tranh tụng thực tiễn tại các cấp Tòa án.</p>
            </div>
            
            <div className="why-card glass">
              <div className="why-icon">
                <ShieldCheck size={32} />
              </div>
              <h3>Bảo Mật Tuyệt Đối</h3>
              <p>Mọi thông tin liên quan đến khách hàng, hồ sơ vụ việc đều được cam kết bảo mật tuyệt đối theo Quy tắc đạo đức Luật sư.</p>
            </div>
            
            <div className="why-card glass">
              <div className="why-icon">
                <HeartHandshake size={32} />
              </div>
              <h3>Tận Tâm & Uy Tín</h3>
              <p>Luật Ngọc An đồng hành sát sao cùng khách hàng từ khâu tiếp nhận thông tin, tư vấn phương án đến khi đạt kết quả mong muốn.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Consultation Form */}
      <section id="tu-van" className="section-padding contact-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info-panel">
              <h3>Văn Phòng Luật</h3>
              <p className="contact-info-desc">
                Liên hệ ngay với chúng tôi qua hotline hoặc điền thông tin vào mẫu đăng ký để được kết nối trực tiếp với luật sư chuyên trách.
              </p>
              
              <ul className="contact-details">
                <li className="contact-detail-item">
                  <div className="contact-detail-icon"><Gavel size={20} /></div>
                  <div className="contact-detail-text">
                    <h4>Văn phòng TP. Hồ Chí Minh</h4>
                    <p>Tầng 5, Tòa nhà Ngọc An, 123 Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh</p>
                  </div>
                </li>
                <li className="contact-detail-item">
                  <div className="contact-detail-icon"><Phone size={20} /></div>
                  <div className="contact-detail-text">
                    <h4>Hotline hỗ trợ 24/7</h4>
                    <p>0909 123 456 - 0908 765 432</p>
                  </div>
                </li>
                <li className="contact-detail-item">
                  <div className="contact-detail-icon"><Mail size={20} /></div>
                  <div className="contact-detail-text">
                    <h4>Hòm thư điện tử</h4>
                    <p>contact@luatngocan.example.com</p>
                  </div>
                </li>
              </ul>
              
              <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
                <p style={{ fontStyle: 'italic', fontSize: '0.85rem' }}>
                  "Luật Ngọc An - Điểm tựa pháp lý vững chắc cho niềm tin của bạn."
                </p>
              </div>
            </div>
            
            <ConsultationForm categories={categories} />
          </div>
        </div>
      </section>
    </div>
  );
}
