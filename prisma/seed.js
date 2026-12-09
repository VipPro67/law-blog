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
    { name: 'Luật đất đai', slug: 'luat-dat-dai', description: 'Tư vấn tranh chấp đất đai, cấp sổ đỏ, thừa kế nhà đất và các thủ tục pháp lý liên quan.' },
    { name: 'Luật hôn nhân gia đình', slug: 'luat-hon-nhan-gia-dinh', description: 'Tư vấn kết hôn, ly hôn, phân chia tài sản chung, tranh chấp quyền nuôi con.' },
    { name: 'Luật thừa kế', slug: 'luat-thua-ke', description: 'Tư vấn lập di chúc, khai nhận di sản thừa kế, phân chia tài sản thừa kế.' },
    { name: 'Luật dân sự', slug: 'luat-dan', description: 'Tư vấn các tranh chấp hợp đồng, đòi nợ, bồi thường thiệt hại ngoài hợp đồng.' },
    { name: 'Luật hình sự', slug: 'luat-hinh', description: 'Tham gia tố tụng, bào chữa cho bị can, bị cáo trong các vụ án hình sự.' },
    { name: 'Luật doanh nghiệp', slug: 'luat-doanh-nghiep', description: 'Tư vấn pháp luật thường xuyên cho doanh nghiệp, soạn thảo hợp đồng thương mại.' },
    { name: 'Luật lao động', slug: 'luat-lao-dong', description: 'Tư vấn hợp đồng lao động, sa thải, bồi thường, bảo hiểm xã hội và tranh chấp lao động.' },
    { name: 'Luật sở hữu trí tuệ', slug: 'luat-so-huu-tri-tue', description: 'Tư vấn đăng ký nhãn hiệu, bản quyền tác giả, sáng chế và xử lý hành vi xâm phạm.' },
  ];

  const legacyCategorySlugs = {
    'luat-dat-dai': 'luat-su-dat-dai',
    'luat-hon-nhan-gia-dinh': 'luat-su-hon-nhan-gia-dinh',
    'luat-thua-ke': 'luat-su-thua-ke',
    'luat-dan': 'luat-su-dan-su',
    'luat-hinh': 'luat-su-hinh-su',
    'luat-doanh-nghiep': 'luat-su-doanh-nghiep',
    'luat-lao-dong': 'luat-su-lao-dong',
    'luat-so-huu-tri-tue': 'luat-su-so-huu-tri-tue',
  };

  for (const category of categoriesData) {
    const legacySlug = legacyCategorySlugs[category.slug];
    const legacyCategory = legacySlug
      ? await prisma.category.findUnique({ where: { slug: legacySlug } })
      : null;
    if (!legacyCategory) continue;

    const existingCategory = await prisma.category.findUnique({
      where: { slug: category.slug },
    });

    if (existingCategory) {
      await prisma.post.updateMany({
        where: { categoryId: legacyCategory.id },
        data: { categoryId: existingCategory.id },
      });
      await prisma.category.delete({ where: { id: legacyCategory.id } });
    } else {
      await prisma.category.update({
        where: { id: legacyCategory.id },
        data: category,
      });
    }
  }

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
      categoryId: categories.find(c => c.slug === 'luat-dat-dai').id,
      views: 0,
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

<p>Liên hệ đội ngũ luật sư hôn nhân gia đình của <strong>Luật Ngọc An</strong> để bảo vệ quyền lợi tốt nhất cho con bạn. Hotline: <strong>0908 765 432</strong>.</p>`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-hon-nhan-gia-dinh').id,
      views: 0,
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
      categoryId: categories.find(c => c.slug === 'luat-thua-ke').id,
      views: 0,
    },
    {
      title: 'Thủ tục sang tên sổ đỏ khi nhận chuyển nhượng quyền sử dụng đất',
      slug: 'thu-tuc-sang-ten-so-do-khi-chuyen-nhuong',
      summary: 'Hướng dẫn hồ sơ, thuế phí và thời hạn thực hiện thủ tục sang tên Giấy chứng nhận quyền sử dụng đất.',
      content: `
<h3>1. Hồ sơ cần chuẩn bị</h3>
<p>Người nhận chuyển nhượng cần chuẩn bị hợp đồng chuyển nhượng đã công chứng, giấy chứng nhận quyền sử dụng đất, CCCD và các giấy tờ liên quan.</p>

<h3>2. Nghĩa vụ tài chính</h3>
<ul>
<li>Lệ phí trước bạ.</li>
<li>Thuế thu nhập cá nhân (nếu thuộc diện phải nộp).</li>
<li>Phí thẩm định hồ sơ.</li>
</ul>

<h3>3. Thời gian giải quyết</h3>
<p>Cơ quan đăng ký đất đai thực hiện thủ tục theo thời hạn quy định của pháp luật.</p>

<p>Luật Ngọc An hỗ trợ thực hiện thủ tục sang tên nhanh chóng và đúng quy định.</p>
`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-dat-dai').id,
      views: 0,
    },
    {
      title: 'Phân chia tài sản chung của vợ chồng khi ly hôn',
      slug: 'phan-chia-tai-san-chung-khi-ly-hon',
      summary: 'Nguyên tắc chia tài sản chung, xác định tài sản riêng và các trường hợp được chia không đều.',
      content: `
<h3>1. Nguyên tắc chia tài sản</h3>
<p>Tài sản chung được chia đôi nhưng có xem xét đến công sức đóng góp và hoàn cảnh của các bên.</p>

<h3>2. Tài sản riêng</h3>
<p>Tài sản có trước hôn nhân hoặc được tặng cho riêng, thừa kế riêng thường không bị chia.</p>

<h3>3. Nợ chung</h3>
<p>Nghĩa vụ trả nợ phát sinh trong thời kỳ hôn nhân có thể được xác định là nghĩa vụ chung của vợ chồng.</p>

<p>Luật Ngọc An tư vấn bảo vệ quyền lợi khi giải quyết ly hôn và chia tài sản.</p>
`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-hon-nhan-gia-dinh').id,
      views: 0,
    },
    {
      title: 'Thủ tục khai nhận di sản thừa kế theo quy định mới',
      slug: 'thu-tuc-khai-nhan-di-san-thua-ke',
      summary: 'Các bước thực hiện khai nhận di sản thừa kế tại tổ chức công chứng và cơ quan có thẩm quyền.',
      content: `
<h3>1. Hồ sơ khai nhận</h3>
<p>Chuẩn bị giấy chứng tử, giấy tờ chứng minh quan hệ thừa kế và giấy tờ về tài sản.</p>

<h3>2. Công chứng văn bản</h3>
<p>Người thừa kế thực hiện thủ tục công chứng văn bản khai nhận hoặc thỏa thuận phân chia di sản.</p>

<h3>3. Sang tên tài sản</h3>
<p>Sau khi hoàn thành công chứng, người thừa kế thực hiện đăng ký biến động đối với tài sản.</p>

<p>Luật Ngọc An hỗ trợ giải quyết thủ tục thừa kế nhanh chóng.</p>
`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-thua-ke').id,
      views: 0,
    },
    {
      title: 'Khởi kiện đòi nợ theo hợp đồng cần chuẩn bị những gì?',
      slug: 'khoi-kien-doi-no-theo-hop-dong',
      summary: 'Hồ sơ khởi kiện, chứng cứ cần thiết và thời hiệu khởi kiện tranh chấp hợp đồng dân sự.',
      content: `
<h3>1. Chứng cứ</h3>
<p>Hợp đồng, biên bản đối chiếu công nợ, hóa đơn và các tài liệu chứng minh nghĩa vụ thanh toán.</p>

<h3>2. Hồ sơ khởi kiện</h3>
<ul>
<li>Đơn khởi kiện.</li>
<li>Chứng cứ liên quan.</li>
<li>CCCD của người khởi kiện.</li>
</ul>

<h3>3. Lưu ý về thời hiệu</h3>
<p>Cần khởi kiện trong thời hiệu theo quy định của Bộ luật Dân sự.</p>

<p>Luật Ngọc An hỗ trợ giải quyết tranh chấp hợp đồng và thu hồi công nợ.</p>
`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-dan').id,
      views: 0,
    },
    {
      title: 'Quyền của người bị tạm giữ trong vụ án hình sự',
      slug: 'quyen-cua-nguoi-bi-tam-giu',
      summary: 'Những quyền cơ bản của người bị tạm giữ theo Bộ luật Tố tụng hình sự.',
      content: `
<h3>1. Quyền có luật sư</h3>
<p>Người bị tạm giữ có quyền mời luật sư hoặc được chỉ định người bào chữa theo quy định.</p>

<h3>2. Quyền trình bày ý kiến</h3>
<p>Có quyền khai báo, đưa ra chứng cứ và khiếu nại các quyết định tố tụng.</p>

<h3>3. Bảo đảm quyền con người</h3>
<p>Mọi hoạt động tố tụng phải tuân thủ quy định của pháp luật.</p>

<p>Luật Ngọc An tham gia bào chữa trong mọi giai đoạn tố tụng hình sự.</p>
`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-hinh').id,
      views: 0,
    },
    {
      title: 'Những điều khoản quan trọng trong hợp đồng thương mại',
      slug: 'dieu-khoan-quan-trong-trong-hop-dong-thuong-mai',
      summary: 'Các điều khoản doanh nghiệp cần lưu ý để hạn chế rủi ro khi ký kết hợp đồng.',
      content: `
<h3>1. Đối tượng hợp đồng</h3>
<p>Quy định rõ hàng hóa, dịch vụ và tiêu chuẩn chất lượng.</p>

<h3>2. Thanh toán</h3>
<p>Quy định thời hạn, phương thức và trách nhiệm khi chậm thanh toán.</p>

<h3>3. Giải quyết tranh chấp</h3>
<p>Nên xác định rõ cơ quan giải quyết tranh chấp hoặc trọng tài thương mại.</p>

<p>Luật Ngọc An hỗ trợ rà soát và soạn thảo hợp đồng doanh nghiệp.</p>
`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-doanh-nghiep').id,
      views: 0,
    },
    {
      title: 'Người lao động bị sa thải trái pháp luật được bảo vệ thế nào?',
      slug: 'sa-thai-trai-phap-luat',
      summary: 'Quyền lợi của người lao động khi bị chấm dứt hợp đồng lao động trái quy định.',
      content: `
<h3>1. Điều kiện sa thải</h3>
<p>Người sử dụng lao động chỉ được sa thải trong các trường hợp luật quy định.</p>

<h3>2. Quyền yêu cầu bồi thường</h3>
<p>Người lao động có thể yêu cầu nhận lại làm việc hoặc được bồi thường theo quy định.</p>

<h3>3. Khởi kiện</h3>
<p>Có thể yêu cầu hòa giải hoặc khởi kiện tranh chấp lao động.</p>

<p>Luật Ngọc An hỗ trợ giải quyết tranh chấp lao động hiệu quả.</p>
`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-lao-dong').id,
      views: 0,
    },
    {
      title: 'Đăng ký nhãn hiệu cho doanh nghiệp cần lưu ý gì?',
      slug: 'dang-ky-nhan-hieu-doanh-nghiep',
      summary: 'Quy trình đăng ký bảo hộ nhãn hiệu và các lỗi thường gặp khiến đơn bị từ chối.',
      content: `
<h3>1. Tra cứu nhãn hiệu</h3>
<p>Nên tra cứu khả năng đăng ký trước khi nộp đơn.</p>

<h3>2. Hồ sơ đăng ký</h3>
<ul>
<li>Tờ khai đăng ký.</li>
<li>Mẫu nhãn hiệu.</li>
<li>Danh mục hàng hóa, dịch vụ.</li>
</ul>

<h3>3. Thời gian xử lý</h3>
<p>Đơn đăng ký được thẩm định theo quy trình của cơ quan có thẩm quyền.</p>

<p>Luật Ngọc An hỗ trợ đăng ký nhãn hiệu và bảo vệ quyền sở hữu trí tuệ.</p>
`,
      published: true,
      categoryId: categories.find(c => c.slug === 'luat-so-huu-tri-tue').id,
      views: 0,
    },
  ];

  for (const post of postsData) {
    const createdPost = await prisma.post.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        content: post.content,
        summary: post.summary,
        published: post.published,
        views: post.views,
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
