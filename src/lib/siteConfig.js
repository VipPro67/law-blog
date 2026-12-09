export const TITLE_FONT_OPTIONS = [
  { id: 'lora', label: 'Lora (Serif cổ điển, trang trọng)', cssVar: 'var(--font-lora), Georgia, serif' },
  { id: 'playfair', label: 'Playfair Display (Serif sang trọng)', cssVar: 'var(--font-playfair), Georgia, serif' },
  { id: 'merriweather', label: 'Merriweather (Serif dễ đọc)', cssVar: 'var(--font-merriweather), Georgia, serif' },
  { id: 'be-vietnam', label: 'Be Vietnam Pro (Sans hiện đại)', cssVar: 'var(--font-be-vietnam), system-ui, sans-serif' },
  { id: 'inter', label: 'Inter (Sans tối giản)', cssVar: 'var(--font-inter), system-ui, sans-serif' },
];

export const BODY_FONT_OPTIONS = [
  { id: 'be-vietnam', label: 'Be Vietnam Pro (Mặc định, chuẩn tiếng Việt)', cssVar: 'var(--font-be-vietnam), system-ui, sans-serif' },
  { id: 'inter', label: 'Inter (Sạch sẽ, hiện đại)', cssVar: 'var(--font-inter), system-ui, sans-serif' },
  { id: 'roboto', label: 'Roboto (Quen thuộc, rõ nét)', cssVar: 'var(--font-roboto), system-ui, sans-serif' },
  { id: 'lora', label: 'Lora (Serif cổ điển)', cssVar: 'var(--font-lora), Georgia, serif' },
];

export const CARD_RADIUS_OPTIONS = [
  { id: '0px', label: 'Vuông vức (0px)' },
  { id: '6px', label: 'Bo nhẹ (6px)' },
  { id: '12px', label: 'Bo vừa (12px)' },
  { id: '18px', label: 'Bo mềm (18px)' },
];

export const CARD_SHADOW_OPTIONS = [
  { id: 'none', label: 'Không đổ bóng', value: 'none' },
  { id: 'sm', label: 'Nhẹ nhàng', value: '0 1px 3px rgba(0,0,0,0.08)' },
  { id: 'md', label: 'Tiêu chuẩn', value: '0 4px 12px -2px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)' },
  { id: 'lg', label: 'Nổi bật', value: '0 14px 28px -6px rgba(0,0,0,0.14), 0 6px 12px -4px rgba(0,0,0,0.08)' },
];

export const defaultSiteConfig = {
  name: 'Luật Ngọc An',
  fullName: 'Luật Ngọc An',
  shortLogo: 'NA',
  logoImage: '',
  tagline: 'Vững vàng - bền bỉ',
  slogan: 'Vững vàng - bền bỉ',
  description:
    'Luật Ngọc An chuyên cung cấp dịch vụ tư vấn pháp luật, tranh tụng đất đai, hôn nhân gia đình, thừa kế, dân sự, hình sự, lao động, sở hữu trí tuệ và doanh nghiệp tại TP. Hồ Chí Minh.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001',
  address: 'TP. Hồ Chí Minh',
  shortAddress: 'TP. Hồ Chí Minh',
  hotlinePrimary: '0981881398',
  hotlinePrimaryHref: 'tel:0981881398',
  hotlineSecondary: '',
  hotlineSecondaryHref: '',
  email: process.env.NEXT_PUBLIC_SITE_EMAIL || 'lienhe@luatngocan.vn',
  workingHours: 'Thứ Hai - Thứ Bảy: 08:00 - 17:30',
  barAssociation: 'Đoàn Luật sư TP. Hồ Chí Minh',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=123+Le+Loi+Ben+Thanh+Quan+1+Ho+Chi+Minh',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=106.6960%2C10.7700%2C106.7050%2C10.7775&layer=mapnik&marker=10.7736%2C106.7005',

  heroDescription:
    'Chúng tôi cung cấp giải pháp pháp lý toàn diện, thực chiến và bảo mật tuyệt đối cho cá nhân và doanh nghiệp. Hãy để đội ngũ luật sư giàu kinh nghiệm gánh vác mọi khó khăn pháp lý cùng bạn.',
  footerAbout:
    'tự hào là điểm tựa pháp lý đáng tin cậy của quý khách hàng. Với đội ngũ luật sư tận tâm, chuyên môn vững vàng, giàu kinh nghiệm thực chiến, chúng tôi cam kết đem lại phương án tối ưu và bảo vệ tối đa quyền lợi hợp pháp cho khách hàng.',

  stats: [
    { number: '10+', label: 'Năm Kinh Nghiệm' },
    { number: '500+', label: 'Vụ Việc Thành Công' },
    { number: '20+', label: 'Luật Sư & Cộng Sự' },
    { number: '98%', label: 'Khách Hàng Hài Lòng' },
  ],

  lawyers: [
  ],

  aboutStoryTitle: 'Câu Chuyện & Sứ Mệnh',
  aboutStoryParagraph1:
    'aboutStoryParagraph1',
  aboutStoryParagraph2:
    'aboutStoryParagraph2',
  aboutStoryBullets: [
    'aboutStoryBullets1',
    'aboutStoryBullets2',
    'aboutStoryBullets3',
  ],
  aboutTeamTitle: 'Đội Ngũ Luật Sư Sáng Lập',
  aboutTeamSubtitle:
    'aboutTeamSubtitle',

  coreValues: [
    {
      title: 'Bảo Mật Tuyệt Đối',
      desc: 'Mọi thông tin khách hàng và chi tiết hồ sơ vụ việc luôn được bảo mật ở cấp độ cao nhất.',
    },
    {
      title: 'Tận Tâm & Uy Tín',
      desc: 'Làm việc trách nhiệm, minh bạch về phạm vi công việc và đặt quyền lợi hợp pháp của khách hàng lên hàng đầu.',
    },
    {
      title: 'Kinh Nghiệm Thực Chiến',
      desc: 'Đội ngũ luật sư có bề dày tranh tụng thực tiễn tại các cấp Tòa án và làm việc với cơ quan nhà nước.',
    },
    {
      title: 'Giải Pháp Đồng Bộ',
      desc: 'Giải quyết vụ việc toàn diện, kết hợp hài hòa giữa thương lượng, thủ tục hành chính và tố tụng.',
    },
  ],

  processSteps: [
    {
      step: '01',
      title: 'Tiếp nhận & Đánh giá hồ sơ',
      desc: 'Luật sư lắng nghe trình bày, kiểm tra tài liệu chứng cứ ban đầu và nhận định rủi ro pháp lý sơ bộ.',
    },
    {
      step: '02',
      title: 'Đề xuất phương án & Báo phí',
      desc: 'Đưa ra lộ trình giải quyết khả thi nhất (thương lượng, khiếu nại hoặc khởi kiện) kèm mức phí minh bạch.',
    },
    {
      step: '03',
      title: 'Ký hợp đồng dịch vụ pháp lý',
      desc: 'Thỏa thuận rõ ràng phạm vi công việc, thời hạn thực hiện và cam kết bảo mật thông tin tuyệt đối.',
    },
    {
      step: '04',
      title: 'Thực hiện & Bảo vệ quyền lợi',
      desc: 'Luật sư trực tiếp soạn thảo văn bản, đại diện làm việc với cơ quan nhà nước và tham gia tố tụng tại Tòa án.',
    },
  ],

  whyChooseUs: [
    {
      title: 'Kinh Nghiệm Thực Chiến',
      desc: 'Luật sư của chúng tôi không chỉ nắm vững lý thuyết mà còn có nhiều năm tranh tụng thực tiễn tại các cấp Tòa án.',
    },
    {
      title: 'Bảo Mật Tuyệt Đối',
      desc: 'Mọi thông tin liên quan đến khách hàng, hồ sơ vụ việc đều được cam kết bảo mật tuyệt đối theo Quy tắc đạo đức Luật sư.',
    },
    {
      title: 'Tận Tâm & Uy Tín',
      desc: 'Chúng tôi đồng hành sát sao cùng khách hàng từ khâu tiếp nhận thông tin, tư vấn phương án đến khi đạt kết quả mong muốn.',
    },
  ],

  faqs: [
    {
      q: 'Tư vấn pháp luật ban đầu có mất phí không?',
      a: 'Chúng tôi hỗ trợ tư vấn định hướng sơ bộ qua Hotline hoặc biểu mẫu trực tuyến. Với các hồ sơ cần nghiên cứu tài liệu chuyên sâu hoặc soạn thảo văn bản, văn phòng sẽ báo phí rõ ràng trước khi thực hiện.',
    },
    {
      q: 'Thông tin vụ việc và tài liệu của khách hàng có được bảo mật không?',
      a: 'Tuyệt đối bảo mật. Mọi luật sư và chuyên viên đều tuân thủ nghiêm ngặt nghĩa vụ giữ bí mật thông tin khách hàng theo Luật Luật sư và Quy tắc đạo đức nghề nghiệp.',
    },
    {
      q: 'Văn phòng có nhận giải quyết hồ sơ ngoài TP. Hồ Chí Minh không?',
      a: 'Có. Bên cạnh trụ sở chính tại Quận 1, TP.HCM, đội ngũ luật sư của chúng tôi thường xuyên tư vấn trực tuyến toàn quốc và trực tiếp tham gia tố tụng tại nhiều tỉnh thành.',
    },
    {
      q: 'Sau khi gửi yêu cầu trên website thì bao lâu luật sư sẽ liên hệ lại?',
      a: 'Trong giờ làm việc, luật sư phụ trách chuyên môn sẽ liên hệ lại trong vòng 30–60 phút. Đối với các tình huống hình sự hoặc tranh chấp khẩn cấp, quý khách vui lòng gọi trực tiếp Hotline.',
    },
  ],

  contactQuote:
    'Sự tin tưởng và hài lòng của khách hàng là mục tiêu cao nhất trong mọi hành động pháp lý của chúng tôi.',
  contactSupportNote: 'Hỗ trợ trực tuyến Hotline & Email:',

  sections: {
    showStats: true,
    showProcess: true,
    showWhyChooseUs: true,
    showFaqs: true,
    showAboutStory: true,
    showCoreValues: true,
    showLawyers: true,
  },

  images: {
    heroBgImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200',
    heroOverlayOpacity: '0.88',
    whySectionBgImage: '',
    aboutHeaderImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200',
    aboutIntroImage: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=600',
    contactHeaderImage: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=1200',
  },

  theme: {
    primaryColor: '#0b192c',
    secondaryColor: '#1e3e62',
    accentColor: '#d4af37',
    accentHoverColor: '#f1c40f',
    bgLightColor: '#f8fafc',
    cardBgColor: '#ffffff',
    textDarkColor: '#1e293b',
    textMutedColor: '#64748b',
    borderColor: '#e2e8f0',
    pageBgImage: '',
    pageBgOverlay: '0.94',
    titleFont: 'lora',
    bodyFont: 'be-vietnam',
    cardRadius: '6px',
    cardShadow: 'md',
  },
};

function normalizeTelHref(phone, fallback) {
  const digits = String(phone || '').replace(/[^+\d]/g, '');
  return digits ? `tel:${digits}` : fallback;
}

export function formatHotlineNumbers(primary, secondary) {
  return [primary, secondary]
    .map((phone) => String(phone || '').trim())
    .filter(Boolean)
    .join(' - ');
}

function hexToRgbTuple(hex, fallback = '11, 25, 44') {
  if (!hex || typeof hex !== 'string') return fallback;
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return Number.isNaN(r) ? fallback : `${r}, ${g}, ${b}`;
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return Number.isNaN(r) ? fallback : `${r}, ${g}, ${b}`;
  }
  return fallback;
}

export function mergeSiteConfig(raw = {}) {
  const safe = raw && typeof raw === 'object' ? raw : {};
  const merged = {
    ...defaultSiteConfig,
    ...safe,
    images: {
      ...defaultSiteConfig.images,
      ...(safe.images && typeof safe.images === 'object' ? safe.images : {}),
    },
    theme: {
      ...defaultSiteConfig.theme,
      ...(safe.theme && typeof safe.theme === 'object' ? safe.theme : {}),
    },
    stats: Array.isArray(safe.stats) ? safe.stats : defaultSiteConfig.stats,
    lawyers: Array.isArray(safe.lawyers) ? safe.lawyers : defaultSiteConfig.lawyers,
    aboutStoryBullets: Array.isArray(safe.aboutStoryBullets)
      ? safe.aboutStoryBullets
      : defaultSiteConfig.aboutStoryBullets,
    coreValues: Array.isArray(safe.coreValues) ? safe.coreValues : defaultSiteConfig.coreValues,
    processSteps: Array.isArray(safe.processSteps) ? safe.processSteps : defaultSiteConfig.processSteps,
    whyChooseUs: Array.isArray(safe.whyChooseUs) ? safe.whyChooseUs : defaultSiteConfig.whyChooseUs,
    faqs: Array.isArray(safe.faqs) ? safe.faqs : defaultSiteConfig.faqs,
    sections: {
      ...defaultSiteConfig.sections,
      ...(safe.sections && typeof safe.sections === 'object' ? safe.sections : {}),
    },
  };

  merged.hotlineSecondary = String(merged.hotlineSecondary || '').trim();
  merged.hotlinePrimaryHref = normalizeTelHref(
    merged.hotlinePrimary,
    defaultSiteConfig.hotlinePrimaryHref
  );
  merged.hotlineSecondaryHref = normalizeTelHref(
    merged.hotlineSecondary,
    ''
  );

  return merged;
}

export function buildThemeCssVars(config) {
  const theme = config?.theme || defaultSiteConfig.theme;
  const titleFontObj = TITLE_FONT_OPTIONS.find((f) => f.id === theme.titleFont) || TITLE_FONT_OPTIONS[0];
  const bodyFontObj = BODY_FONT_OPTIONS.find((f) => f.id === theme.bodyFont) || BODY_FONT_OPTIONS[0];
  const shadowObj = CARD_SHADOW_OPTIONS.find((s) => s.id === theme.cardShadow) || CARD_SHADOW_OPTIONS[2];

  return {
    '--primary': theme.primaryColor || defaultSiteConfig.theme.primaryColor,
    '--primary-rgb': hexToRgbTuple(theme.primaryColor, '11, 25, 44'),
    '--secondary': theme.secondaryColor || defaultSiteConfig.theme.secondaryColor,
    '--accent': theme.accentColor || defaultSiteConfig.theme.accentColor,
    '--accent-hover': theme.accentHoverColor || defaultSiteConfig.theme.accentHoverColor,
    '--bg-light': theme.bgLightColor || defaultSiteConfig.theme.bgLightColor,
    '--card-bg': theme.cardBgColor || defaultSiteConfig.theme.cardBgColor,
    '--text-dark': theme.textDarkColor || defaultSiteConfig.theme.textDarkColor,
    '--text-muted': theme.textMutedColor || defaultSiteConfig.theme.textMutedColor,
    '--border-color': theme.borderColor || defaultSiteConfig.theme.borderColor,
    '--font-title': titleFontObj.cssVar,
    '--font-body': bodyFontObj.cssVar,
    '--card-radius': theme.cardRadius || defaultSiteConfig.theme.cardRadius,
    '--card-shadow': shadowObj.value,
  };
}

export const siteConfig = defaultSiteConfig;
