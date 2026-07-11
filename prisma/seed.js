const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const pg = require('pg');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const connectionString = process.env.DATABASE_URL;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding database...');

  // Create default admin
  const passwordHash = await bcrypt.hash('Admin@123456', 10);
  const admin = await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      passwordHash: passwordHash,
    },
  });
  console.log('Admin user seeded:', admin.username);

  // Categories
  const categoriesData = [
    { name: 'Luật sư đất đai', slug: 'luat-su-dat-dai', description: 'Tư vấn tranh chấp đất đai, cấp sổ đỏ, thừa kế nhà đất và các thủ tục pháp lý liên quan.' },
    { name: 'Luật sư hôn nhân gia đình', slug: 'luat-su-hon-nhan-gia-dinh', description: 'Tư vấn kết hôn, ly hôn, phân chia tài sản chung, tranh chấp quyền nuôi con.' },
    { name: 'Luật sư thừa kế', slug: 'luat-su-thua-ke', description: 'Tư vấn lập di chúc, khai nhận di sản thừa kế, phân chia tài sản thừa kế.' },
    { name: 'Luật sư dân sự', slug: 'luat-su-dan-su', description: 'Tư vấn các tranh chấp hợp đồng, đòi nợ, bồi thường thiệt hại ngoài hợp đồng.' },
    { name: 'Luật sư hình sự', slug: 'luat-su-hinh-su', description: 'Tham gia tố tụng, bào chữa cho bị can, bị cáo trong các vụ án hình sự.' },
    { name: 'Luật sư doanh nghiệp', slug: 'luat-su-doanh-nghiep', description: 'Tư vấn pháp luật thường xuyên cho doanh nghiệp, soạn thảo hợp đồng thương mại.' }
  ];

  const categories = [];
  for (const cat of categoriesData) {
    const category = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { description: cat.description },
      create: cat,
    });
    categories.push(category);
    console.log(`Category seeded: ${category.name}`);
  }

  // Create some sample posts for each category
  const postsData = [
    {
      title: 'Thủ tục giải quyết tranh chấp đất đai năm 2026',
      slug: 'thu-tuc-giai-quyet-tranh-chap-dat-dai-2026',
      summary: 'Bài viết chi tiết hướng dẫn các bước hòa giải và khởi kiện tranh chấp đất đai tại Tòa án nhân dân theo quy định mới nhất.',
      content: `<h3>1. Hòa giải tranh chấp đất đai tại Ủy ban nhân dân cấp xã</h3>
<p>Theo quy định của Luật Đất đai, Nhà nước khuyến khích các bên tranh chấp đất đai tự hòa giải hoặc giải quyết tranh chấp thông qua hòa giải ở cơ sở.</p>
<p>Nếu không tự hòa giải được, các bên gửi đơn đến Ủy ban nhân dân cấp xã nơi có đất tranh chấp để yêu cầu giải quyết. Thủ tục hòa giải tại xã được thực hiện trong thời hạn không quá 45 ngày kể từ ngày nhận được đơn.</p>

<h3>2. Thủ tục khởi kiện tại Tòa án nhân dân</h3>
<p>Trường hợp hòa giải tại UBND cấp xã không thành, các bên có quyền nộp đơn khởi kiện đến Tòa án nhân dân có thẩm quyền giải quyết:</p>
<ul>
  <li>Đơn khởi kiện theo mẫu.</li>
  <li>Biên bản hòa giải không thành tại UBND cấp xã.</li>
  <li>Giấy tờ chứng minh quyền sử dụng đất hoặc các tài liệu liên quan.</li>
  <li>Chứng minh nhân dân/Căn cước công dân của người khởi kiện.</li>
</ul>

<p>Hãy liên hệ với <strong>Luật Ngọc An</strong> để nhận được hỗ trợ tư vấn pháp lý đất đai nhanh chóng nhất. Hotline: <strong>0909 123 456</strong>.</p>`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-su-dat-dai').id,
    },
    {
      title: 'Quyền nuôi con và nghĩa vụ cấp dưỡng sau khi ly hôn',
      slug: 'quyen-nuoi-con-va-cap-duong-sau-ly-hon',
      summary: 'Các tiêu chí của Tòa án khi quyết định quyền nuôi con dưới 36 tháng tuổi và trên 7 tuổi cùng cách xác định mức cấp dưỡng.',
      content: `<h3>1. Nguyên tắc giao người trực tiếp nuôi con</h3>
<p>Về nguyên tắc, khi ly hôn, hai vợ chồng tự thỏa thuận về người trực tiếp nuôi con, nghĩa vụ và quyền của mỗi bên sau khi ly hôn đối với con.</p>
<p>Nếu không thỏa thuận được thì Tòa án quyết định giao con cho một bên trực tiếp nuôi căn cứ vào quyền lợi về mọi mặt của con.</p>

<h3>2. Độ tuổi của con ảnh hưởng thế nào đến quyết định của Tòa án?</h3>
<ul>
  <li><strong>Con dưới 36 tháng tuổi:</strong> Được giao trực tiếp cho mẹ nuôi dưỡng, trừ trường hợp người mẹ không đủ điều kiện trực tiếp trông nom, chăm sóc, nuôi dưỡng con.</li>
  <li><strong>Con từ đủ 07 tuổi trở lên:</strong> Tòa án phải xem xét nguyện vọng của con muốn ở với ai trước khi đưa ra phán quyết cuối cùng.</li>
</ul>

<h3>3. Nghĩa vụ cấp dưỡng nuôi con</h3>
<p>Người không trực tiếp nuôi con có nghĩa vụ cấp dưỡng phù hợp với thu nhập thực tế và nhu cầu thiết yếu của con. Mức cấp dưỡng do các bên thỏa thuận, nếu không thỏa thuận được thì Tòa án sẽ quyết định.</p>

<p>Liên hệ đội ngũ luật sư hôn nhân gia đình của <strong>Luật Ngọc An</strong> để bảo vệ quyền lợi tốt nhất cho con bạn. Hotline 24/7: <strong>0908 765 432</strong>.</p>`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-su-hon-nhan-gia-dinh').id,
    },
    {
      title: 'Hướng dẫn lập di chúc hợp pháp theo Bộ luật Dân sự',
      slug: 'huong-dan-lap-di-chuc-hop-phap',
      summary: 'Làm thế nào để di chúc có hiệu lực pháp luật? Các hình thức di chúc bằng văn bản và di chúc miệng cần lưu ý gì?',
      content: `<h3>1. Điều kiện để di chúc có hiệu lực pháp luật</h3>
<p>Di chúc được coi là hợp pháp phải có đủ các điều kiện sau:</p>
<ul>
  <li>Người lập di chúc minh mẫn, sáng suốt trong khi lập di chúc; không bị lừa dối, đe doạ, cưỡng ép.</li>
  <li>Nội dung của di chúc không vi phạm điều cấm của luật, không trái đạo đức xã hội; hình thức di chúc không trái quy định của luật.</li>
</ul>

<h3>2. Các hình thức di chúc bằng văn bản</h3>
<ul>
  <li>Di chúc bằng văn bản không có người làm chứng.</li>
  <li>Di chúc bằng văn bản có người làm chứng.</li>
  <li>Di chúc bằng văn bản có công chứng.</li>
  <li>Di chúc bằng văn bản có chứng thực.</li>
</ul>

<h3>3. Người thừa kế không phụ thuộc vào nội dung di chúc</h3>
<p>Những người sau đây vẫn được hưởng phần di sản bằng hai phần ba suất của một người thừa kế theo pháp luật nếu di sản được chia theo pháp luật, trong trường hợp họ không được người lập di chúc cho hưởng di sản hoặc chỉ cho hưởng phần di sản ít hơn hai phần ba suất đó:</p>
<ul>
  <li>Con chưa thành niên, cha, mẹ, vợ, chồng.</li>
  <li>Con đã thành niên mà không có khả năng lao động.</li>
</ul>

<p>Hãy liên hệ <strong>Luật Ngọc An</strong> để được hỗ trợ soạn thảo di chúc và làm chứng di chúc đúng pháp luật. Hotline: <strong>0909 123 456</strong>.</p>`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-su-thua-ke').id,
    }
  ];

  for (const post of postsData) {
    const createdPost = await prisma.post.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        content: post.content,
        summary: post.summary,
        published: post.published,
      },
      create: post,
    });
    console.log(`Post seeded: ${createdPost.title}`);
  }

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
