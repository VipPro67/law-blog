'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Save,
  RotateCcw,
  Upload,
  Palette,
  Type,
  Image as ImageIcon,
  Building2,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Scale,
  Home,
  Info,
  PhoneCall,
  CheckCircle2,
  Shield,
  Award,
  Users,
  BadgeCheck,
  Clock,
  GraduationCap,
  ShieldCheck,
  HeartHandshake,
  ExternalLink,
} from 'lucide-react';
import {
  defaultSiteConfig,
  mergeSiteConfig,
  buildThemeCssVars,
  TITLE_FONT_OPTIONS,
  BODY_FONT_OPTIONS,
  CARD_RADIUS_OPTIONS,
  CARD_SHADOW_OPTIONS,
  formatHotlineNumbers,
} from '@/lib/siteConfig';

const hasText = (value) => typeof value === 'string' && value.trim().length > 0;

const PREVIEW_PAGE_BY_TARGET = {
  brand: 'home',
  hotline: 'home',
  'site-contact': 'contact',
  footer: 'home',
  seo: 'home',
  'home-hero': 'home',
  'home-stats': 'home',
  'home-process': 'home',
  'home-why': 'home',
  'home-faqs': 'home',
  'about-header': 'about',
  'about-story': 'about',
  'about-values': 'about',
  'about-lawyers': 'about',
  'contact-header': 'contact',
  'contact-details': 'contact',
  'contact-quote': 'contact',
  'contact-map': 'contact',
};

const PREVIEW_TARGET_LABELS = {
  brand: 'Thương hiệu trên header',
  hotline: 'Hotline trên header',
  'site-contact': 'Thông tin liên hệ',
  footer: 'Giới thiệu ở footer',
  seo: 'Mô tả SEO',
  theme: 'Giao diện chung',
  'home-hero': 'Banner trang chủ',
  'home-stats': 'Các con số thống kê',
  'home-process': 'Quy trình làm việc',
  'home-why': 'Tại sao chọn chúng tôi',
  'home-faqs': 'Câu hỏi thường gặp',
  'about-header': 'Banner trang giới thiệu',
  'about-story': 'Câu chuyện và sứ mệnh',
  'about-values': 'Giá trị cốt lõi',
  'about-lawyers': 'Đội ngũ luật sư',
  'contact-header': 'Banner trang liên hệ',
  'contact-details': 'Thông tin văn phòng',
  'contact-quote': 'Trích dẫn nổi bật',
  'contact-map': 'Bản đồ và chỉ đường',
};

function ImageUploaderField({ label, value, onChange, hint, previewTarget }) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/admin/upload-image', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Lỗi tải ảnh');
      }
      onChange(data.url);
    } catch (err) {
      alert(err.message || 'Không thể tải ảnh lên');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div data-preview-target={previewTarget} style={{ marginBottom: '14px' }}>
      <label className="form-label" style={{ display: 'block', marginBottom: '6px' }}>
        {label}
      </label>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
        <input
          type="text"
          className="form-input"
          style={{ flex: 1, minWidth: '180px' }}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Dán URL ảnh hoặc tải ảnh lên..."
        />
        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '9px 14px',
            backgroundColor: 'var(--primary)',
            color: '#ffffff',
            borderRadius: '4px',
            cursor: uploading ? 'wait' : 'pointer',
            fontSize: '0.84rem',
            fontWeight: 600,
            whiteSpace: 'nowrap',
          }}
        >
          <Upload size={15} />
          {uploading ? 'Đang tải...' : 'Tải ảnh'}
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
            style={{ display: 'none' }}
          />
        </label>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            style={{
              padding: '9px 12px',
              borderRadius: '4px',
              border: '1px solid #fecaca',
              backgroundColor: '#fef2f2',
              color: '#dc2626',
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            Xóa ảnh
          </button>
        )}
      </div>
      {hint && <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>{hint}</p>}
      {value && (
        <div
          style={{
            marginTop: '8px',
            width: '100%',
            maxWidth: '280px',
            height: '100px',
            borderRadius: '6px',
            overflow: 'hidden',
            border: '1px solid var(--border-color)',
            backgroundImage: `url("${value}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}
    </div>
  );
}

function SectionToggle({ enabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        padding: '4px 10px',
        borderRadius: '999px',
        border: enabled ? '1px solid #bbf7d0' : '1px solid #fecaca',
        backgroundColor: enabled ? '#f0fdf4' : '#fef2f2',
        color: enabled ? '#15803d' : '#dc2626',
        fontSize: '0.76rem',
        fontWeight: 600,
        cursor: 'pointer',
      }}
      title={enabled ? 'Bấm để ẩn mục này khỏi trang web' : 'Bấm để hiện lại mục này'}
    >
      {enabled ? <Eye size={13} /> : <EyeOff size={13} />}
      {enabled ? 'Đang hiện' : 'Đang ẩn'}
    </button>
  );
}

function ColorPickerField({ label, value, onChange, previewTarget }) {
  return (
    <div data-preview-target={previewTarget} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-dark)' }}>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <input
          type="color"
          value={value || '#000000'}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: '38px',
            height: '34px',
            padding: '2px',
            border: '1px solid var(--border-color)',
            borderRadius: '4px',
            cursor: 'pointer',
            backgroundColor: '#fff',
          }}
        />
        <input
          type="text"
          className="form-input"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          style={{ padding: '6px 10px', fontSize: '0.85rem', width: '105px' }}
        />
      </div>
    </div>
  );
}

export default function SiteSettingsPanel({ initialSettings, onNotice }) {
  const router = useRouter();
  const [settings, setSettings] = useState(() => mergeSiteConfig(initialSettings || {}));
  const [loading, setLoading] = useState(!initialSettings);
  const [saving, setSaving] = useState(false);
  const [sectionTab, setSectionTab] = useState('info');
  const [previewPage, setPreviewPage] = useState('home');
  const [showPreview, setShowPreview] = useState(true);
  const [activePreviewTarget, setActivePreviewTarget] = useState('');
  const [previewTargetVisible, setPreviewTargetVisible] = useState(true);
  const previewViewportRef = useRef(null);
  const previewProcessSteps = (settings.processSteps || []).filter(
    (item) => hasText(item?.title) || hasText(item?.desc)
  );
  const previewStoryBullets = (settings.aboutStoryBullets || []).filter(hasText);
  const previewCoreValues = (settings.coreValues || []).filter(
    (item) => hasText(item?.title)
  );
  const previewLawyers = (settings.lawyers || []).filter(
    (item) => hasText(item?.name)
  );

  useEffect(() => {
    if (!activePreviewTarget || !showPreview) return;

    const viewport = previewViewportRef.current;
    if (!viewport) return;

    const target = viewport.querySelector(
      `[data-preview-section="${activePreviewTarget}"]`
    );
    setPreviewTargetVisible(Boolean(target));

    if (!target) {
      viewport.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const viewportRect = viewport.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const targetTop =
      viewport.scrollTop +
      targetRect.top -
      viewportRect.top -
      (viewport.clientHeight - targetRect.height) / 2;

    viewport.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  }, [activePreviewTarget, previewPage, showPreview]);

  const handleSettingsFocus = (event) => {
    const setting = event.target.closest?.('[data-preview-target]');
    const target = setting?.dataset.previewTarget;
    if (!target) return;

    setActivePreviewTarget(target);
    const page = PREVIEW_PAGE_BY_TARGET[target];
    if (page) setPreviewPage(page);
  };

  const previewHighlightStyle = (target) =>
    activePreviewTarget === target
      ? {
          outline: '3px solid #f59e0b',
          outlineOffset: '-3px',
          boxShadow: '0 0 0 4px rgba(245, 158, 11, 0.22)',
          position: 'relative',
          zIndex: 1,
        }
      : {};

  useEffect(() => {
    if (initialSettings) return;
    let active = true;
    fetch('/api/admin/settings')
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.settings) {
          setSettings(mergeSiteConfig(data.settings));
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialSettings]);

  const handleSelectTab = (tabId) => {
    setSectionTab(tabId);
    setActivePreviewTarget('');
    if (tabId === 'home') setPreviewPage('home');
    if (tabId === 'about') setPreviewPage('about');
    if (tabId === 'contact_page') setPreviewPage('contact');
  };

  const updateField = (key, val) => {
    setSettings((prev) => ({ ...prev, [key]: val }));
  };

  const toggleSection = (key) => {
    setSettings((prev) => ({
      ...prev,
      sections: {
        ...(prev.sections || {}),
        [key]: prev.sections?.[key] === false,
      },
    }));
  };

  const updateTheme = (key, val) => {
    setSettings((prev) => ({
      ...prev,
      theme: { ...prev.theme, [key]: val },
    }));
  };

  const updateImage = (key, val) => {
    setSettings((prev) => ({
      ...prev,
      images: { ...prev.images, [key]: val },
    }));
  };

  const updateArrayItem = (arrayKey, idx, field, val) => {
    setSettings((prev) => {
      const next = [...(prev[arrayKey] || [])];
      next[idx] = field ? { ...next[idx], [field]: val } : val;
      return { ...prev, [arrayKey]: next };
    });
  };

  const addArrayItem = (arrayKey, newItem) => {
    setSettings((prev) => ({
      ...prev,
      [arrayKey]: [...(prev[arrayKey] || []), newItem],
    }));
  };

  const removeArrayItem = (arrayKey, idx) => {
    setSettings((prev) => ({
      ...prev,
      [arrayKey]: (prev[arrayKey] || []).filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    onNotice?.('', '');
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Lỗi lưu cấu hình');
      }
      setSettings(mergeSiteConfig(data.settings));
      onNotice?.('', 'Đã lưu cấu hình website thành công! Trang web đã được cập nhật.');
      router.refresh();
    } catch (err) {
      onNotice?.(err.message || 'Lỗi lưu cấu hình', '');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!confirm('Bạn có chắc muốn khôi phục toàn bộ cấu hình giao diện và thông tin về mặc định?')) return;
    setSaving(true);
    onNotice?.('', '');
    try {
      const res = await fetch('/api/admin/settings', { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Lỗi khôi phục mặc định');
      setSettings(mergeSiteConfig(data.settings || defaultSiteConfig));
      onNotice?.('', 'Đã khôi phục cấu hình mặc định!');
      router.refresh();
    } catch (err) {
      onNotice?.(err.message || 'Lỗi khôi phục mặc định', '');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '8px', textAlign: 'center', color: 'var(--text-muted)' }}>
        Đang tải cấu hình website...
      </div>
    );
  }

  const previewThemeVars = buildThemeCssVars(settings);
  const pageBgStyle = settings.theme?.pageBgImage
    ? {
        backgroundImage: `linear-gradient(rgba(248, 250, 252, ${settings.theme?.pageBgOverlay || '0.94'}), rgba(248, 250, 252, ${settings.theme?.pageBgOverlay || '0.94'})), url("${settings.theme.pageBgImage}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : { backgroundColor: settings.theme?.bgLightColor || '#f8fafc' };

  const subTabs = [
    { id: 'info', label: 'Thông tin & Liên hệ', icon: <Building2 size={15} /> },
    { id: 'theme', label: 'Giao diện chung', icon: <Palette size={15} /> },
    { id: 'home', label: 'Trang chủ', icon: <Home size={15} /> },
    { id: 'about', label: 'Trang Giới thiệu', icon: <Info size={15} /> },
    { id: 'contact_page', label: 'Trang Liên hệ', icon: <PhoneCall size={15} /> },
  ];

  const coreValueIcons = [
    <Shield key="s" size={18} />,
    <Award key="a" size={18} />,
    <Scale key="sc" size={18} />,
    <Users key="u" size={18} />,
  ];

  const whyIcons = [
    <GraduationCap key="g" size={18} />,
    <ShieldCheck key="s" size={18} />,
    <HeartHandshake key="h" size={18} />,
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: showPreview ? 'minmax(0, 1.08fr) minmax(360px, 0.92fr)' : '1fr', gap: '24px', alignItems: 'start' }}>
      {/* Left Column: Settings Form */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
        {/* Action Bar */}
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', backgroundColor: '#f8fafc' }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {subTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTab(t.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: sectionTab === t.id ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                  backgroundColor: sectionTab === t.id ? 'var(--primary)' : '#ffffff',
                  color: sectionTab === t.id ? '#ffffff' : 'var(--text-dark)',
                  fontSize: '0.83rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                backgroundColor: showPreview ? '#eef2ff' : '#ffffff',
                color: 'var(--primary)',
                fontSize: '0.83rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {showPreview ? <EyeOff size={14} /> : <Eye size={14} />}
              {showPreview ? 'Ẩn Preview' : 'Hiện Preview'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={saving}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                backgroundColor: '#ffffff',
                color: 'var(--text-muted)',
                fontSize: '0.83rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={14} /> Mặc định
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="btn btn-primary"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <Save size={15} /> {saving ? 'Đang lưu...' : 'Lưu cấu hình'}
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div style={{ padding: '22px' }} onFocusCapture={handleSettingsFocus}>
          {/* TAB 1: THÔNG TIN & LIÊN HỆ */}
          {sectionTab === 'info' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div data-preview-target="brand" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Tên ngắn (Brand Name)</label>
                  <input className="form-input" value={settings.name || ''} onChange={(e) => updateField('name', e.target.value)} />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Tên đầy đủ (Full Name)</label>
                  <input className="form-input" value={settings.fullName || ''} onChange={(e) => updateField('fullName', e.target.value)} />
                </div>
              </div>

              <div data-preview-target="brand" style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '12px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Chữ Logo</label>
                  <input className="form-input" value={settings.shortLogo || ''} onChange={(e) => updateField('shortLogo', e.target.value)} maxLength={4} />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Tagline (Dưới tên thương hiệu)</label>
                  <input className="form-input" value={settings.tagline || ''} onChange={(e) => updateField('tagline', e.target.value)} />
                </div>
              </div>

              <ImageUploaderField
                label="Ảnh Logo (tùy chọn, thay thế chữ viết tắt)"
                value={settings.logoImage}
                onChange={(val) => updateField('logoImage', val)}
                hint="Để trống nếu muốn dùng hộp chữ viết tắt mặc định."
                previewTarget="brand"
              />

              <div className="form-group" data-preview-target="home-hero" style={{ marginBottom: 0 }}>
                <label className="form-label">Slogan chính (Dùng ở Hero &amp; Sứ mệnh)</label>
                <input className="form-input" value={settings.slogan || ''} onChange={(e) => updateField('slogan', e.target.value)} />
              </div>

              <div className="form-group" data-preview-target="seo" style={{ marginBottom: 0 }}>
                <label className="form-label">Mô tả SEO (Meta Description)</label>
                <textarea className="form-textarea" rows={2} value={settings.description || ''} onChange={(e) => updateField('description', e.target.value)} />
              </div>

              <div className="form-group" data-preview-target="footer" style={{ marginBottom: 0 }}>
                <label className="form-label">Giới thiệu ngắn ở Footer (sau Tên đầy đủ)</label>
                <textarea className="form-textarea" rows={2} value={settings.footerAbout || ''} onChange={(e) => updateField('footerAbout', e.target.value)} />
              </div>

              <hr style={{ border: 0, borderTop: '1px solid var(--border-color)', margin: '4px 0' }} />

              <div data-preview-target="hotline" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Hotline chính</label>
                  <input className="form-input" value={settings.hotlinePrimary || ''} onChange={(e) => updateField('hotlinePrimary', e.target.value)} />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Hotline phụ</label>
                  <input className="form-input" value={settings.hotlineSecondary || ''} onChange={(e) => updateField('hotlineSecondary', e.target.value)} />
                </div>
              </div>

              <div data-preview-target="site-contact" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group" data-preview-target="site-contact" style={{ marginBottom: 0 }}>
                  <label className="form-label">Email liên hệ</label>
                  <input className="form-input" value={settings.email || ''} onChange={(e) => updateField('email', e.target.value)} />
                </div>
                <div className="form-group" data-preview-target="contact-details" style={{ marginBottom: 0 }}>
                  <label className="form-label">Giờ làm việc</label>
                  <input className="form-input" value={settings.workingHours || ''} onChange={(e) => updateField('workingHours', e.target.value)} />
                </div>
              </div>

              <div className="form-group" data-preview-target="site-contact" style={{ marginBottom: 0 }}>
                <label className="form-label">Địa chỉ đầy đủ</label>
                <input className="form-input" value={settings.address || ''} onChange={(e) => updateField('address', e.target.value)} />
              </div>

              <div data-preview-target="site-contact" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Địa chỉ rút gọn</label>
                  <input className="form-input" value={settings.shortAddress || ''} onChange={(e) => updateField('shortAddress', e.target.value)} />
                </div>
                <div className="form-group" data-preview-target="about-lawyers" style={{ marginBottom: 0 }}>
                  <label className="form-label">Đoàn Luật sư</label>
                  <input className="form-input" value={settings.barAssociation || ''} onChange={(e) => updateField('barAssociation', e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: GIAO DIỆN CHUNG */}
          {sectionTab === 'theme' && (
            <div data-preview-target="theme" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h4 style={{ fontSize: '0.95rem', marginBottom: '12px', color: 'var(--primary)' }}>Bảng màu Website</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))', gap: '14px' }}>
                  <ColorPickerField label="Màu chủ đạo (Primary)" value={settings.theme?.primaryColor} onChange={(v) => updateTheme('primaryColor', v)} previewTarget="theme" />
                  <ColorPickerField label="Màu phụ (Secondary)" value={settings.theme?.secondaryColor} onChange={(v) => updateTheme('secondaryColor', v)} previewTarget="theme" />
                  <ColorPickerField label="Màu nhấn (Accent)" value={settings.theme?.accentColor} onChange={(v) => updateTheme('accentColor', v)} previewTarget="theme" />
                  <ColorPickerField label="Màu nhấn Hover" value={settings.theme?.accentHoverColor} onChange={(v) => updateTheme('accentHoverColor', v)} previewTarget="theme" />
                  <ColorPickerField label="Nền trang (Background)" value={settings.theme?.bgLightColor} onChange={(v) => updateTheme('bgLightColor', v)} previewTarget="theme" />
                  <ColorPickerField label="Nền Card" value={settings.theme?.cardBgColor} onChange={(v) => updateTheme('cardBgColor', v)} previewTarget="theme" />
                  <ColorPickerField label="Chữ chính" value={settings.theme?.textDarkColor} onChange={(v) => updateTheme('textDarkColor', v)} previewTarget="theme" />
                  <ColorPickerField label="Chữ phụ" value={settings.theme?.textMutedColor} onChange={(v) => updateTheme('textMutedColor', v)} previewTarget="theme" />
                  <ColorPickerField label="Viền (Border)" value={settings.theme?.borderColor} onChange={(v) => updateTheme('borderColor', v)} previewTarget="theme" />
                </div>
              </div>

              <hr style={{ border: 0, borderTop: '1px solid var(--border-color)' }} />

              <div>
                <h4 style={{ fontSize: '0.95rem', marginBottom: '12px', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Type size={16} /> Font chữ
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Font Tiêu đề (Heading)</label>
                    <select className="form-select" value={settings.theme?.titleFont || 'lora'} onChange={(e) => updateTheme('titleFont', e.target.value)}>
                      {TITLE_FONT_OPTIONS.map((f) => (
                        <option key={f.id} value={f.id}>{f.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Font Nội dung (Body)</label>
                    <select className="form-select" value={settings.theme?.bodyFont || 'be-vietnam'} onChange={(e) => updateTheme('bodyFont', e.target.value)}>
                      {BODY_FONT_OPTIONS.map((f) => (
                        <option key={f.id} value={f.id}>{f.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <hr style={{ border: 0, borderTop: '1px solid var(--border-color)' }} />

              <div>
                <h4 style={{ fontSize: '0.95rem', marginBottom: '12px', color: 'var(--primary)' }}>Kiểu dáng Card</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Bo góc Card (Border Radius)</label>
                    <select className="form-select" value={settings.theme?.cardRadius || '6px'} onChange={(e) => updateTheme('cardRadius', e.target.value)}>
                      {CARD_RADIUS_OPTIONS.map((r) => (
                        <option key={r.id} value={r.id}>{r.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Đổ bóng Card (Shadow)</label>
                    <select className="form-select" value={settings.theme?.cardShadow || 'md'} onChange={(e) => updateTheme('cardShadow', e.target.value)}>
                      {CARD_SHADOW_OPTIONS.map((s) => (
                        <option key={s.id} value={s.id}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <hr style={{ border: 0, borderTop: '1px solid var(--border-color)' }} />

              <div>
                <h4 style={{ fontSize: '0.95rem', marginBottom: '12px', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ImageIcon size={16} /> Hình nền toàn trang (Tùy chọn)
                </h4>
                <ImageUploaderField
                  label="Ảnh nền toàn trang"
                  value={settings.theme?.pageBgImage}
                  onChange={(v) => updateTheme('pageBgImage', v)}
                  hint="Để trống nếu chỉ muốn dùng màu nền trơn."
                />
                {settings.theme?.pageBgImage && (
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">
                      Độ mờ lớp phủ sáng trên ảnh nền ({Math.round((Number(settings.theme?.pageBgOverlay ?? 0.94)) * 100)}%)
                    </label>
                    <input
                      type="range"
                      min="0.5"
                      max="0.98"
                      step="0.02"
                      value={settings.theme?.pageBgOverlay ?? '0.94'}
                      onChange={(e) => updateTheme('pageBgOverlay', e.target.value)}
                      style={{ width: '100%' }}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: TRANG CHỦ */}
          {sectionTab === 'home' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div data-preview-target="home-hero">
                <h4 style={{ fontSize: '0.95rem', marginBottom: '12px', color: 'var(--primary)' }}>Banner Hero Đầu Trang</h4>
                <ImageUploaderField
                  label="Ảnh nền Hero"
                  value={settings.images?.heroBgImage}
                  onChange={(v) => updateImage('heroBgImage', v)}
                  previewTarget="home-hero"
                />
                <div className="form-group" style={{ marginBottom: '12px' }}>
                  <label className="form-label">
                    Độ tối lớp phủ Hero ({Math.round((Number(settings.images?.heroOverlayOpacity ?? 0.88)) * 100)}%)
                  </label>
                  <input
                    type="range"
                    min="0.3"
                    max="0.98"
                    step="0.02"
                    value={settings.images?.heroOverlayOpacity ?? '0.88'}
                    onChange={(e) => updateImage('heroOverlayOpacity', e.target.value)}
                    style={{ width: '100%' }}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Đoạn mô tả Hero (dưới Slogan)</label>
                  <textarea
                    className="form-textarea"
                    rows={3}
                    value={settings.heroDescription || ''}
                    onChange={(e) => updateField('heroDescription', e.target.value)}
                  />
                </div>
              </div>

              <hr style={{ border: 0, borderTop: '1px solid var(--border-color)' }} />

              <div data-preview-target="home-stats">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h4 style={{ fontSize: '0.95rem', margin: 0, color: 'var(--primary)' }}>Các Con số Thống kê</h4>
                    <SectionToggle enabled={settings.sections?.showStats !== false} onToggle={() => toggleSection('showStats')} />
                  </div>
                  <button
                    type="button"
                    onClick={() => addArrayItem('stats', { number: '100%', label: 'Chỉ số mới' })}
                    style={{ fontSize: '0.8rem', color: 'var(--primary)', background: 'none', border: '1px solid var(--border-color)', borderRadius: '4px', padding: '5px 10px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}
                  >
                    <Plus size={14} /> Thêm chỉ số
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {(settings.stats || []).map((st, idx) => (
                    <div key={idx} style={{ padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '75px 1fr', gap: '8px', flex: 1 }}>
                        <input
                          className="form-input"
                          value={st.number || ''}
                          onChange={(e) => updateArrayItem('stats', idx, 'number', e.target.value)}
                          placeholder="10+"
                        />
                        <input
                          className="form-input"
                          value={st.label || ''}
                          onChange={(e) => updateArrayItem('stats', idx, 'label', e.target.value)}
                          placeholder="Năm Kinh Nghiệm"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeArrayItem('stats', idx)}
                        style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                        title="Xóa chỉ số"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <hr style={{ border: 0, borderTop: '1px solid var(--border-color)' }} />

              <div data-preview-target="home-process">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h4 style={{ fontSize: '0.95rem', margin: 0, color: 'var(--primary)' }}>Quy Trình Làm Việc</h4>
                    <SectionToggle enabled={settings.sections?.showProcess !== false} onToggle={() => toggleSection('showProcess')} />
                  </div>
                  <button
                    type="button"
                    onClick={() => addArrayItem('processSteps', { step: `0${(settings.processSteps || []).length + 1}`, title: 'Bước mới', desc: 'Mô tả bước...' })}
                    style={{ fontSize: '0.8rem', color: 'var(--primary)', background: 'none', border: '1px solid var(--border-color)', borderRadius: '4px', padding: '5px 10px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}
                  >
                    <Plus size={14} /> Thêm bước
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {(settings.processSteps || []).map((st, idx) => (
                    <div key={idx} style={{ padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '55px 1fr', gap: '6px', flex: 1 }}>
                          <input
                            className="form-input"
                            value={st.step || ''}
                            onChange={(e) => updateArrayItem('processSteps', idx, 'step', e.target.value)}
                            placeholder="01"
                          />
                          <input
                            className="form-input"
                            value={st.title || ''}
                            onChange={(e) => updateArrayItem('processSteps', idx, 'title', e.target.value)}
                            placeholder="Tiêu đề bước"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('processSteps', idx)}
                          style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                          title="Xóa bước"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <textarea
                        className="form-textarea"
                        rows={2}
                        value={st.desc || ''}
                        onChange={(e) => updateArrayItem('processSteps', idx, 'desc', e.target.value)}
                        placeholder="Mô tả bước"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <hr style={{ border: 0, borderTop: '1px solid var(--border-color)' }} />

              <div data-preview-target="home-why">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h4 style={{ fontSize: '0.95rem', margin: 0, color: 'var(--primary)' }}>Mục &ldquo;Tại Sao Chọn Chúng Tôi&rdquo;</h4>
                    <SectionToggle enabled={settings.sections?.showWhyChooseUs !== false} onToggle={() => toggleSection('showWhyChooseUs')} />
                  </div>
                  <button
                    type="button"
                    onClick={() => addArrayItem('whyChooseUs', { title: 'Ưu điểm mới', desc: 'Mô tả ưu điểm...' })}
                    style={{ fontSize: '0.8rem', color: 'var(--primary)', background: 'none', border: '1px solid var(--border-color)', borderRadius: '4px', padding: '5px 10px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}
                  >
                    <Plus size={14} /> Thêm thẻ
                  </button>
                </div>
                <ImageUploaderField
                  label="Ảnh nền mục Tại sao chọn chúng tôi (tùy chọn)"
                  value={settings.images?.whySectionBgImage}
                  onChange={(v) => updateImage('whySectionBgImage', v)}
                  hint="Để trống để dùng nền xám nhạt mặc định."
                  previewTarget="home-why"
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {(settings.whyChooseUs || []).map((w, idx) => (
                    <div key={idx} style={{ padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <input
                          className="form-input"
                          value={w.title || ''}
                          onChange={(e) => updateArrayItem('whyChooseUs', idx, 'title', e.target.value)}
                          placeholder="Tiêu đề"
                        />
                        <button
                          type="button"
                          onClick={() => removeArrayItem('whyChooseUs', idx)}
                          style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                          title="Xóa thẻ"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <textarea
                        className="form-textarea"
                        rows={2}
                        value={w.desc || ''}
                        onChange={(e) => updateArrayItem('whyChooseUs', idx, 'desc', e.target.value)}
                        placeholder="Mô tả"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <hr style={{ border: 0, borderTop: '1px solid var(--border-color)' }} />

              <div data-preview-target="home-faqs">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h4 style={{ fontSize: '0.95rem', color: 'var(--primary)', margin: 0 }}>Câu Hỏi Thường Gặp (FAQ)</h4>
                    <SectionToggle enabled={settings.sections?.showFaqs !== false} onToggle={() => toggleSection('showFaqs')} />
                  </div>
                  <button
                    type="button"
                    onClick={() => addArrayItem('faqs', { q: 'Câu hỏi mới?', a: 'Nội dung giải đáp...' })}
                    style={{ fontSize: '0.8rem', color: 'var(--primary)', background: 'none', border: '1px solid var(--border-color)', borderRadius: '4px', padding: '5px 10px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}
                  >
                    <Plus size={14} /> Thêm câu hỏi
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {(settings.faqs || []).map((faq, idx) => (
                    <div key={idx} style={{ padding: '12px', border: '1px solid var(--border-color)', borderRadius: '6px', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                        <input
                          className="form-input"
                          value={faq.q || ''}
                          onChange={(e) => updateArrayItem('faqs', idx, 'q', e.target.value)}
                          placeholder="Câu hỏi"
                        />
                        <button
                          type="button"
                          onClick={() => removeArrayItem('faqs', idx)}
                          style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                          title="Xóa câu hỏi"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <textarea
                        className="form-textarea"
                        rows={2}
                        value={faq.a || ''}
                        onChange={(e) => updateArrayItem('faqs', idx, 'a', e.target.value)}
                        placeholder="Câu trả lời"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TRANG GIỚI THIỆU */}
          {sectionTab === 'about' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div data-preview-target="about-header">
                <h4 style={{ fontSize: '0.95rem', marginBottom: '12px', color: 'var(--primary)' }}>Banner Đầu Trang (/about)</h4>
                <ImageUploaderField
                  label="Ảnh nền Header Trang Giới thiệu"
                  value={settings.images?.aboutHeaderImage}
                  onChange={(v) => updateImage('aboutHeaderImage', v)}
                  previewTarget="about-header"
                />
              </div>

              <hr style={{ border: 0, borderTop: '1px solid var(--border-color)' }} />

              <div data-preview-target="about-story">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <h4 style={{ fontSize: '0.95rem', margin: 0, color: 'var(--primary)' }}>Câu Chuyện &amp; Sứ Mệnh</h4>
                  <SectionToggle enabled={settings.sections?.showAboutStory !== false} onToggle={() => toggleSection('showAboutStory')} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Tiêu đề mục</label>
                    <input className="form-input" value={settings.aboutStoryTitle || ''} onChange={(e) => updateField('aboutStoryTitle', e.target.value)} />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Đoạn văn 1</label>
                    <textarea className="form-textarea" rows={3} value={settings.aboutStoryParagraph1 || ''} onChange={(e) => updateField('aboutStoryParagraph1', e.target.value)} />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Đoạn văn 2 (trước câu Sứ mệnh)</label>
                    <textarea className="form-textarea" rows={3} value={settings.aboutStoryParagraph2 || ''} onChange={(e) => updateField('aboutStoryParagraph2', e.target.value)} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <label className="form-label" style={{ margin: 0 }}>Các gạch đầu dòng cam kết</label>
                      <button
                        type="button"
                        onClick={() => addArrayItem('aboutStoryBullets', 'Cam kết mới...')}
                        style={{ fontSize: '0.8rem', color: 'var(--primary)', background: 'none', border: '1px solid var(--border-color)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Plus size={13} /> Thêm dòng
                      </button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {(settings.aboutStoryBullets || []).map((b, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <input
                            className="form-input"
                            value={b}
                            onChange={(e) => updateArrayItem('aboutStoryBullets', idx, null, e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => removeArrayItem('aboutStoryBullets', idx)}
                            style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                  <ImageUploaderField
                    label="Ảnh minh họa bên phải Câu chuyện & Sứ mệnh"
                    value={settings.images?.aboutIntroImage}
                    onChange={(v) => updateImage('aboutIntroImage', v)}
                    previewTarget="about-story"
                  />
                </div>
              </div>

              <hr style={{ border: 0, borderTop: '1px solid var(--border-color)' }} />

              <div data-preview-target="about-values">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h4 style={{ fontSize: '0.95rem', margin: 0, color: 'var(--primary)' }}>Giá Trị Cốt Lõi</h4>
                    <SectionToggle enabled={settings.sections?.showCoreValues !== false} onToggle={() => toggleSection('showCoreValues')} />
                  </div>
                  <button
                    type="button"
                    onClick={() => addArrayItem('coreValues', { title: 'Giá trị mới', desc: 'Mô tả giá trị cốt lõi...' })}
                    style={{ fontSize: '0.8rem', color: 'var(--primary)', background: 'none', border: '1px solid var(--border-color)', borderRadius: '4px', padding: '5px 10px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}
                  >
                    <Plus size={14} /> Thêm giá trị
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {(settings.coreValues || []).map((val, idx) => (
                    <div key={idx} style={{ padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <input
                          className="form-input"
                          value={val.title || ''}
                          onChange={(e) => updateArrayItem('coreValues', idx, 'title', e.target.value)}
                          placeholder="Tiêu đề"
                        />
                        <button
                          type="button"
                          onClick={() => removeArrayItem('coreValues', idx)}
                          style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                          title="Xóa thẻ"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <textarea
                        className="form-textarea"
                        rows={2}
                        value={val.desc || ''}
                        onChange={(e) => updateArrayItem('coreValues', idx, 'desc', e.target.value)}
                        placeholder="Mô tả"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <hr style={{ border: 0, borderTop: '1px solid var(--border-color)' }} />

              <div data-preview-target="about-lawyers">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h4 style={{ fontSize: '0.95rem', color: 'var(--primary)', margin: 0 }}>Đội Ngũ Luật Sư</h4>
                    <SectionToggle enabled={settings.sections?.showLawyers !== false} onToggle={() => toggleSection('showLawyers')} />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addArrayItem('lawyers', {
                        name: 'Luật sư Mới',
                        role: 'Luật sư Tư vấn',
                        credential: `Thẻ Luật sư - ${settings.barAssociation}`,
                        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400',
                        desc: 'Mô tả kinh nghiệm và chuyên môn của luật sư.',
                      })
                    }
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--primary)', backgroundColor: '#ffffff', color: 'var(--primary)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}
                  >
                    <Plus size={14} /> Thêm luật sư
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px', marginBottom: '12px' }}>
                  <input className="form-input" value={settings.aboutTeamTitle || ''} onChange={(e) => updateField('aboutTeamTitle', e.target.value)} placeholder="Tiêu đề mục" />
                  <textarea className="form-textarea" rows={2} value={settings.aboutTeamSubtitle || ''} onChange={(e) => updateField('aboutTeamSubtitle', e.target.value)} placeholder="Mô tả mục" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {(settings.lawyers || []).map((lawyer, idx) => (
                    <div key={idx} style={{ padding: '14px', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: '#f8fafc' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <strong style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>Luật sư #{idx + 1}</strong>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('lawyers', idx)}
                          style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}
                        >
                          <Trash2 size={14} /> Xóa
                        </button>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                        <input className="form-input" value={lawyer.name || ''} onChange={(e) => updateArrayItem('lawyers', idx, 'name', e.target.value)} placeholder="Họ và tên" />
                        <input className="form-input" value={lawyer.role || ''} onChange={(e) => updateArrayItem('lawyers', idx, 'role', e.target.value)} placeholder="Chức danh" />
                      </div>
                      <input className="form-input" style={{ marginBottom: '10px' }} value={lawyer.credential || ''} onChange={(e) => updateArrayItem('lawyers', idx, 'credential', e.target.value)} placeholder="Số thẻ / Đoàn luật sư" />
                      <textarea className="form-textarea" rows={2} style={{ marginBottom: '10px' }} value={lawyer.desc || ''} onChange={(e) => updateArrayItem('lawyers', idx, 'desc', e.target.value)} placeholder="Giới thiệu chuyên môn" />
                      <ImageUploaderField
                        label="Ảnh chân dung"
                        value={lawyer.image}
                        onChange={(v) => updateArrayItem('lawyers', idx, 'image', v)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: TRANG LIÊN HỆ */}
          {sectionTab === 'contact_page' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <ImageUploaderField
                label="Ảnh nền Header Trang Liên hệ (/contact)"
                value={settings.images?.contactHeaderImage}
                onChange={(v) => updateImage('contactHeaderImage', v)}
                previewTarget="contact-header"
              />
              <div className="form-group" data-preview-target="contact-quote" style={{ marginBottom: 0 }}>
                <label className="form-label">Câu trích dẫn nổi bật (Quote Box)</label>
                <textarea
                  className="form-textarea"
                  rows={2}
                  value={settings.contactQuote || ''}
                  onChange={(e) => updateField('contactQuote', e.target.value)}
                />
              </div>
              <div className="form-group" data-preview-target="contact-details" style={{ marginBottom: 0 }}>
                <label className="form-label">Ghi chú hỗ trợ dưới Giờ làm việc</label>
                <input
                  className="form-input"
                  value={settings.contactSupportNote || ''}
                  onChange={(e) => updateField('contactSupportNote', e.target.value)}
                />
              </div>
              <div className="form-group" data-preview-target="contact-map" style={{ marginBottom: 0 }}>
                <label className="form-label">Link Google Maps (Nút &ldquo;Mở trên Google Maps&rdquo;)</label>
                <input className="form-input" value={settings.mapUrl || ''} onChange={(e) => updateField('mapUrl', e.target.value)} />
              </div>
              <div className="form-group" data-preview-target="contact-map" style={{ marginBottom: 0 }}>
                <label className="form-label">Link nhúng bản đồ (Iframe Embed URL)</label>
                <input className="form-input" value={settings.mapEmbedUrl || ''} onChange={(e) => updateField('mapEmbedUrl', e.target.value)} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Realistic Live Preview */}
      {showPreview && (
        <div style={{ position: 'sticky', top: '20px', backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
          <div style={{ padding: '10px 14px', backgroundColor: '#0f172a', color: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 600 }}>
              <Eye size={14} color="#d4af37" /> Live Preview (UI thực)
            </span>
            <span style={{ fontSize: '0.72rem', color: '#cbd5e1', flex: 1, minWidth: '130px' }}>
              {activePreviewTarget
                ? `${PREVIEW_TARGET_LABELS[activePreviewTarget] || 'Khu vực xem trước'}${previewTargetVisible ? ' đang được đánh dấu' : ' đang ẩn hoặc chưa có nội dung'}`
                : 'Chọn trường cài đặt để làm nổi bật khu vực tương ứng'}
            </span>
            <div style={{ display: 'flex', gap: '4px' }}>
              {[
                { id: 'home', label: 'Trang chủ' },
                { id: 'about', label: 'Giới thiệu' },
                { id: 'contact', label: 'Liên hệ' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPreviewPage(p.id);
                    setActivePreviewTarget('');
                  }}
                  style={{
                    padding: '4px 9px',
                    fontSize: '0.75rem',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 600,
                    backgroundColor: previewPage === p.id ? '#d4af37' : 'rgba(255,255,255,0.12)',
                    color: previewPage === p.id ? '#0b192c' : '#e2e8f0',
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Preview Viewport */}
          <div
            ref={previewViewportRef}
            data-preview-section={['theme', 'seo'].includes(activePreviewTarget) ? activePreviewTarget : undefined}
            style={{
              ...previewThemeVars,
              ...pageBgStyle,
              fontFamily: 'var(--font-body)',
              color: 'var(--text-dark)',
              maxHeight: '80vh',
              overflowY: 'auto',
              fontSize: '11.5px',
              ...previewHighlightStyle('theme'),
              ...previewHighlightStyle('seo'),
              ...(activePreviewTarget && !previewTargetVisible
                ? {
                    outline: '3px solid #f59e0b',
                    outlineOffset: '-3px',
                    boxShadow: '0 0 0 4px rgba(245, 158, 11, 0.22)',
                  }
                : {}),
            }}
          >
            {/* Header Top */}
            <div style={{ backgroundColor: 'var(--primary)', color: '#e2e8f0', padding: '5px 14px', fontSize: '9.5px', display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={10} color="var(--accent)" /> {settings.shortAddress || settings.address}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Mail size={10} color="var(--accent)" /> {settings.email}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '10px', opacity: 0.85 }}>
                <span>Giới thiệu</span>
                <span>Liên hệ</span>
              </div>
            </div>

            {/* Header Main */}
            <div style={{ backgroundColor: '#ffffff', padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <div data-preview-section="brand" style={{ display: 'flex', alignItems: 'center', gap: '8px', ...previewHighlightStyle('brand') }}>
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '4px',
                    backgroundColor: settings.logoImage ? 'transparent' : 'var(--primary)',
                    color: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontFamily: 'var(--font-title)',
                    overflow: 'hidden',
                    border: '2px solid var(--accent)',
                    flexShrink: 0,
                  }}
                >
                  {settings.logoImage ? (
                    <img src={settings.logoImage} alt="logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    settings.shortLogo
                  )}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '13.5px', color: 'var(--primary)', letterSpacing: '0.5px' }}>
                    {(settings.name || '').toUpperCase()}
                  </div>
                  <div style={{ fontSize: '9.5px', color: 'var(--text-muted)' }}>{settings.tagline}</div>
                </div>
              </div>
              <div data-preview-section="hotline" style={{ display: 'flex', alignItems: 'center', gap: '6px', ...previewHighlightStyle('hotline') }}>
                <div style={{ width: '26px', height: '26px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone size={12} />
                </div>
                <div>
                  <div style={{ fontSize: '8.5px', color: 'var(--text-muted)' }}>Hotline tư vấn</div>
                  <div style={{ fontWeight: 700, fontSize: '11px', color: 'var(--primary)' }}>{settings.hotlinePrimary}</div>
                  {hasText(settings.hotlineSecondary) && (
                    <div style={{ fontWeight: 700, fontSize: '10px', color: 'var(--primary)' }}>{settings.hotlineSecondary}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Navbar */}
            <div style={{ backgroundColor: 'var(--primary)', color: '#ffffff', padding: '7px 14px', fontSize: '10px', fontWeight: 600, display: 'flex', gap: '14px', borderTop: '2px solid var(--accent)', overflowX: 'auto' }}>
              <span style={{ color: previewPage === 'home' ? 'var(--accent)' : '#fff' }}>Trang chủ</span>
              <span style={{ color: previewPage === 'about' ? 'var(--accent)' : '#fff' }}>Giới thiệu</span>
              <span>Dịch vụ luật sư</span>
              <span>Kiến thức pháp luật</span>
              <span style={{ color: previewPage === 'contact' ? 'var(--accent)' : '#fff' }}>Liên hệ</span>
            </div>

            {/* PAGE: HOME */}
            {previewPage === 'home' && (
              <>
                {/* Hero */}
                <div
                  data-preview-section="home-hero"
                  style={{
                    backgroundImage: `linear-gradient(rgba(11, 25, 44, ${settings.images?.heroOverlayOpacity || '0.88'}), rgba(7, 16, 28, 0.95)), url("${settings.images?.heroBgImage || ''}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    color: '#ffffff',
                    padding: '32px 16px',
                    textAlign: 'center',
                    ...previewHighlightStyle('home-hero'),
                  }}
                >
                  <div style={{ color: 'var(--accent)', fontSize: '9.5px', textTransform: 'uppercase', letterSpacing: '1.8px', fontWeight: 600, marginBottom: '6px' }}>
                    {settings.fullName}
                  </div>
                  <div style={{ fontFamily: 'var(--font-title)', fontSize: '18px', fontWeight: 700, marginBottom: '8px', lineHeight: 1.25 }}>
                    {settings.slogan}
                  </div>
                  <div style={{ fontSize: '10.5px', opacity: 0.9, maxWidth: '420px', margin: '0 auto 14px', lineHeight: 1.45 }}>
                    {settings.heroDescription}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                    <span style={{ backgroundColor: 'var(--accent)', color: 'var(--primary)', padding: '6px 12px', borderRadius: '4px', fontWeight: 700, fontSize: '10.5px' }}>
                      Đăng Ký Tư Vấn
                    </span>
                    <span style={{ border: '1.5px solid #fff', color: '#fff', padding: '6px 12px', borderRadius: '4px', fontWeight: 600, fontSize: '10.5px' }}>
                      Xem Dịch Vụ
                    </span>
                  </div>
                </div>

                {/* Stats */}
                {settings.sections?.showStats !== false && (settings.stats || []).length > 0 && (
                  <div data-preview-section="home-stats" style={{ backgroundColor: 'var(--primary)', color: '#fff', padding: '12px', display: 'grid', gridTemplateColumns: `repeat(${Math.min((settings.stats || []).length, 4)}, 1fr)`, gap: '6px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', ...previewHighlightStyle('home-stats') }}>
                    {(settings.stats || []).map((st, i) => (
                      <div key={i}>
                        <div style={{ color: 'var(--accent)', fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '14px' }}>{st.number}</div>
                        <div style={{ fontSize: '8.5px', opacity: 0.85 }}>{st.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Practice Areas Cards */}
                <div style={{ padding: '18px 14px' }}>
                  <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                    <div style={{ fontFamily: 'var(--font-title)', fontSize: '14px', fontWeight: 700, color: 'var(--primary)' }}>
                      Lĩnh Vực Hoạt Động
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {['Luật Sư Đất Đai', 'Hôn Nhân & Gia Đình'].map((title) => (
                      <div
                        key={title}
                        style={{
                          backgroundColor: 'var(--card-bg)',
                          borderRadius: 'var(--card-radius)',
                          boxShadow: 'var(--card-shadow)',
                          border: '1px solid var(--border-color)',
                          borderBottom: '3px solid var(--primary)',
                          padding: '12px',
                        }}
                      >
                        <div style={{ width: '26px', height: '26px', borderRadius: '4px', backgroundColor: 'rgba(30,62,98,0.08)', color: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '8px' }}>
                          <Scale size={13} />
                        </div>
                        <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '11.5px', color: 'var(--primary)', marginBottom: '4px' }}>
                          {title}
                        </div>
                        <div style={{ fontSize: '9.5px', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                          Tư vấn giải quyết tranh chấp &amp; thủ tục pháp lý chuyên sâu.
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Process Steps */}
                {settings.sections?.showProcess !== false && previewProcessSteps.length > 0 && (
                  <div data-preview-section="home-process" style={{ padding: '16px 14px', backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-color)', ...previewHighlightStyle('home-process') }}>
                    <div style={{ fontFamily: 'var(--font-title)', fontSize: '13.5px', fontWeight: 700, color: 'var(--primary)', textAlign: 'center', marginBottom: '10px' }}>
                      Quy Trình Làm Việc Chuẩn Mực
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      {previewProcessSteps.map((st, idx) => (
                        <div
                          key={idx}
                          style={{
                            backgroundColor: 'var(--card-bg)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--card-radius)',
                            boxShadow: 'var(--card-shadow)',
                            padding: '10px',
                          }}
                        >
                          <span style={{ display: 'inline-flex', width: '22px', height: '22px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'var(--accent)', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '9.5px', border: '1.5px solid var(--accent)', marginBottom: '5px' }}>
                            {st.step}
                          </span>
                          <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '10.5px', color: 'var(--primary)', marginBottom: '3px' }}>{st.title}</div>
                          <div style={{ fontSize: '9px', color: 'var(--text-muted)', lineHeight: 1.35 }}>{st.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Why Choose Us */}
                {settings.sections?.showWhyChooseUs !== false && (settings.whyChooseUs || []).length > 0 && (
                  <div
                    data-preview-section="home-why"
                    style={{
                      padding: '16px 14px',
                      backgroundColor: '#f1f5f9',
                      ...(settings.images?.whySectionBgImage
                        ? {
                            backgroundImage: `linear-gradient(rgba(241, 245, 249, 0.9), rgba(241, 245, 249, 0.94)), url("${settings.images.whySectionBgImage}")`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                          }
                        : {}),
                      borderTop: '1px solid var(--border-color)',
                      ...previewHighlightStyle('home-why'),
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-title)', fontSize: '13.5px', fontWeight: 700, color: 'var(--primary)', textAlign: 'center', marginBottom: '10px' }}>
                      Tại Sao Chọn {settings.name}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min((settings.whyChooseUs || []).length, 3)}, 1fr)`, gap: '8px' }}>
                      {(settings.whyChooseUs || []).map((w, idx) => (
                        <div
                          key={idx}
                          style={{
                            backgroundColor: 'rgba(255,255,255,0.85)',
                            borderRadius: 'var(--card-radius)',
                            boxShadow: 'var(--card-shadow)',
                            padding: '10px 8px',
                            textAlign: 'center',
                            border: '1px solid var(--border-color)',
                          }}
                        >
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1.5px dashed var(--accent)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px' }}>
                            {whyIcons[idx % whyIcons.length]}
                          </div>
                          <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '10px', color: 'var(--primary)', marginBottom: '3px' }}>{w.title}</div>
                          <div style={{ fontSize: '8.5px', color: 'var(--text-muted)', lineHeight: 1.35 }}>{w.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* FAQ */}
                {settings.sections?.showFaqs !== false && (settings.faqs || []).length > 0 && (
                  <div data-preview-section="home-faqs" style={{ padding: '16px 14px', backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-color)', ...previewHighlightStyle('home-faqs') }}>
                    <div style={{ fontFamily: 'var(--font-title)', fontSize: '13.5px', fontWeight: 700, color: 'var(--primary)', textAlign: 'center', marginBottom: '10px' }}>
                      Câu Hỏi Thường Gặp
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      {(settings.faqs || []).map((faq, idx) => (
                        <div
                          key={idx}
                          style={{
                            backgroundColor: 'var(--card-bg)',
                            border: '1px solid var(--border-color)',
                            borderLeft: '3px solid var(--accent)',
                            borderRadius: 'var(--card-radius)',
                            boxShadow: 'var(--card-shadow)',
                            padding: '10px',
                          }}
                        >
                          <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '10px', color: 'var(--primary)', marginBottom: '4px' }}>{faq.q}</div>
                          <div style={{ fontSize: '8.8px', color: 'var(--text-muted)', lineHeight: 1.35 }}>{faq.a}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* PAGE: ABOUT */}
            {previewPage === 'about' && (
              <>
                <div
                  data-preview-section="about-header"
                  style={{
                    backgroundImage: `linear-gradient(rgba(10, 25, 47, 0.85), rgba(10, 25, 47, 0.95)), url("${settings.images?.aboutHeaderImage || ''}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    color: '#fff',
                    padding: '26px 16px',
                    textAlign: 'center',
                    ...previewHighlightStyle('about-header'),
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-title)', fontSize: '16px', fontWeight: 700, color: 'var(--accent)', marginBottom: '5px' }}>
                    Về Chúng Tôi - {settings.name}
                  </div>
                  <div style={{ fontSize: '10px', opacity: 0.9, maxWidth: '380px', margin: '0 auto', lineHeight: 1.45 }}>
                    {settings.fullName} tự hào là điểm tựa pháp lý vững chắc cho khách hàng cá nhân và doanh nghiệp.
                  </div>
                </div>

                {/* Story & Mission */}
                {settings.sections?.showAboutStory !== false &&
                  ([settings.aboutStoryParagraph1, settings.aboutStoryParagraph2, settings.slogan].some(hasText) ||
                    previewStoryBullets.length > 0) && (
                  <div data-preview-section="about-story" style={{ padding: '16px 14px', backgroundColor: '#ffffff', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '12px', alignItems: 'center', ...previewHighlightStyle('about-story') }}>
                    <div>
                      <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, color: 'var(--primary)', fontSize: '13px', marginBottom: '6px' }}>
                        {settings.aboutStoryTitle || 'Câu Chuyện & Sứ Mệnh'}
                      </div>
                      {hasText(settings.aboutStoryParagraph1) && (
                        <div style={{ fontSize: '9.5px', color: 'var(--text-dark)', lineHeight: 1.45, marginBottom: '6px' }}>
                          {settings.aboutStoryParagraph1}
                        </div>
                      )}
                      {(hasText(settings.aboutStoryParagraph2) || hasText(settings.slogan)) && (
                        <div style={{ fontSize: '9.5px', color: 'var(--text-dark)', lineHeight: 1.45, marginBottom: '8px' }}>
                          {settings.aboutStoryParagraph2}
                          {hasText(settings.slogan) && <> Sứ mệnh: <strong>&ldquo;{settings.slogan}&rdquo;</strong></>}
                        </div>
                      )}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {previewStoryBullets.map((b, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '5px', fontSize: '9px' }}>
                            <CheckCircle2 size={11} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div
                      style={{
                        height: '150px',
                        borderRadius: 'var(--card-radius)',
                        boxShadow: 'var(--card-shadow)',
                        backgroundImage: `url("${settings.images?.aboutIntroImage || ''}")`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                  </div>
                )}

                {/* Core Values */}
                {settings.sections?.showCoreValues !== false && previewCoreValues.length > 0 && (
                  <div data-preview-section="about-values" style={{ padding: '16px 14px', backgroundColor: '#f1f5f9', ...previewHighlightStyle('about-values') }}>
                    <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, color: 'var(--primary)', fontSize: '13px', textAlign: 'center', marginBottom: '10px' }}>
                      Giá Trị Cốt Lõi
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      {previewCoreValues.map((val, idx) => (
                        <div
                          key={idx}
                          style={{
                            backgroundColor: 'var(--card-bg)',
                            borderRadius: 'var(--card-radius)',
                            boxShadow: 'var(--card-shadow)',
                            border: '1px solid var(--border-color)',
                            padding: '10px',
                            textAlign: 'center',
                          }}
                        >
                          <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'rgba(var(--primary-rgb), 0.06)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px' }}>
                            {coreValueIcons[idx % coreValueIcons.length]}
                          </div>
                          <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '10.5px', color: 'var(--primary)', marginBottom: '3px' }}>{val.title}</div>
                          <div style={{ fontSize: '8.8px', color: 'var(--text-muted)', lineHeight: 1.35 }}>{val.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Lawyers */}
                {settings.sections?.showLawyers !== false && previewLawyers.length > 0 && (
                  <div data-preview-section="about-lawyers" style={{ padding: '16px 14px', backgroundColor: '#ffffff', ...previewHighlightStyle('about-lawyers') }}>
                    <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, color: 'var(--primary)', fontSize: '13px', textAlign: 'center', marginBottom: '3px' }}>
                      {settings.aboutTeamTitle || 'Đội Ngũ Luật Sư Sáng Lập'}
                    </div>
                    <div style={{ fontSize: '9px', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '10px' }}>
                      {settings.aboutTeamSubtitle}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px' }}>
                      {previewLawyers.map((l, i) => (
                        <div
                          key={i}
                          style={{
                            backgroundColor: 'var(--card-bg)',
                            borderRadius: 'var(--card-radius)',
                            boxShadow: 'var(--card-shadow)',
                            border: '1px solid var(--border-color)',
                            overflow: 'hidden',
                          }}
                        >
                          <div style={{ height: '105px', backgroundImage: `url("${l.image || ''}")`, backgroundSize: 'cover', backgroundPosition: 'top center' }} />
                          <div style={{ padding: '10px' }}>
                            <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '11px', color: 'var(--primary)' }}>{l.name}</div>
                            <div style={{ fontSize: '9px', color: 'var(--accent)', fontWeight: 600, marginBottom: '3px' }}>{l.role}</div>
                            <div style={{ fontSize: '8.5px', color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '4px' }}>
                              <BadgeCheck size={10} /> {l.credential}
                            </div>
                            <div style={{ fontSize: '8.8px', color: 'var(--text-muted)', lineHeight: 1.35 }}>{l.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* PAGE: CONTACT */}
            {previewPage === 'contact' && (
              <>
                <div
                  data-preview-section="contact-header"
                  style={{
                    backgroundImage: `linear-gradient(rgba(10, 25, 47, 0.85), rgba(10, 25, 47, 0.95)), url("${settings.images?.contactHeaderImage || ''}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    color: '#fff',
                    padding: '26px 16px',
                    textAlign: 'center',
                    ...previewHighlightStyle('contact-header'),
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-title)', fontSize: '16px', fontWeight: 700, color: 'var(--accent)', marginBottom: '4px' }}>
                    Liên Hệ Với Chúng Tôi
                  </div>
                  <div style={{ fontSize: '10px', opacity: 0.9 }}>
                    {settings.fullName} luôn sẵn sàng hỗ trợ giải đáp trực tuyến.
                  </div>
                </div>

                <div style={{ padding: '16px 14px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {/* Info Column */}
                  <div data-preview-section="site-contact" style={{ display: 'flex', flexDirection: 'column', gap: '10px', ...previewHighlightStyle('site-contact') }}>
                    <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '13px', color: 'var(--primary)' }}>
                      Thông Tin Văn Phòng
                    </div>
                    {[
                      { icon: <MapPin size={12} />, title: 'Trụ Sở Chính', val: settings.address },
                      { icon: <Phone size={12} />, title: 'Điện Thoại', val: formatHotlineNumbers(settings.hotlinePrimary, settings.hotlineSecondary) },
                      { icon: <Mail size={12} />, title: 'Email', val: settings.email },
                      { icon: <Clock size={12} />, title: 'Giờ Làm Việc', val: `${settings.workingHours} · ${settings.contactSupportNote || ''}` },
                    ].map((row, idx) => (
                      <div
                        key={idx}
                        data-preview-section={row.title === 'Giờ Làm Việc' ? 'contact-details' : undefined}
                        style={{
                          display: 'flex',
                          gap: '8px',
                          alignItems: 'flex-start',
                          ...previewHighlightStyle(row.title === 'Giờ Làm Việc' ? 'contact-details' : ''),
                        }}
                      >
                        <div style={{ width: '24px', height: '24px', borderRadius: '5px', backgroundColor: 'rgba(var(--primary-rgb), 0.06)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          {row.icon}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '10px', color: 'var(--primary)' }}>{row.title}</div>
                          <div style={{ fontSize: '9px', color: 'var(--text-dark)', lineHeight: 1.35 }}>{row.val}</div>
                        </div>
                      </div>
                    ))}
                    <div data-preview-section="contact-quote" style={{ padding: '10px', backgroundColor: 'var(--card-bg)', borderLeft: '3px solid var(--accent)', borderRadius: '0 6px 6px 0', boxShadow: 'var(--card-shadow)', fontStyle: 'italic', fontSize: '9.5px', color: 'var(--primary)', ...previewHighlightStyle('contact-quote') }}>
                      &ldquo;{settings.contactQuote}&rdquo;
                    </div>
                  </div>

                  {/* Mini Consultation Form Card */}
                  <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', boxShadow: 'var(--card-shadow)', border: '1px solid var(--border-color)', padding: '12px' }}>
                    <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '12px', color: 'var(--primary)', marginBottom: '8px' }}>
                      Đặt Lịch Tư Vấn
                    </div>
                    {['Họ và tên *', 'Số điện thoại *', 'Lĩnh vực cần tư vấn', 'Nội dung tóm tắt'].map((lbl) => (
                      <div key={lbl} style={{ marginBottom: '6px' }}>
                        <div style={{ fontSize: '8.5px', fontWeight: 600, marginBottom: '2px', color: 'var(--text-dark)' }}>{lbl}</div>
                        <div style={{ height: lbl.includes('Nội dung') ? '28px' : '20px', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: '#f8fafc' }} />
                      </div>
                    ))}
                    <div style={{ backgroundColor: 'var(--accent)', color: 'var(--primary)', textAlign: 'center', padding: '6px', borderRadius: '4px', fontWeight: 700, fontSize: '10px', marginTop: '8px' }}>
                      Gửi Yêu Cầu Tư Vấn
                    </div>
                  </div>
                </div>

                {/* Map Bar */}
                <div data-preview-section="contact-map" style={{ padding: '12px 14px', backgroundColor: '#ffffff', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...previewHighlightStyle('contact-map') }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '11px', color: 'var(--primary)' }}>Chỉ Đường Đến {settings.fullName}</div>
                    <div style={{ fontSize: '8.8px', color: 'var(--text-muted)' }}>{settings.shortAddress || settings.address}</div>
                  </div>
                  <span style={{ border: '1px solid var(--primary)', color: 'var(--primary)', padding: '4px 8px', borderRadius: '4px', fontSize: '8.8px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    Google Maps <ExternalLink size={9} />
                  </span>
                </div>
              </>
            )}

            {/* Footer */}
            <div style={{ backgroundColor: 'var(--primary)', color: '#cbd5e1', padding: '14px', fontSize: '9.5px', borderTop: '3px solid var(--accent)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '12px' }}>
              <div data-preview-section="footer" style={previewHighlightStyle('footer')}>
                  <div style={{ fontFamily: 'var(--font-title)', color: 'var(--accent)', fontWeight: 700, fontSize: '11px', marginBottom: '4px' }}>
                    {(settings.name || '').toUpperCase()}
                  </div>
                  <div style={{ opacity: 0.85, lineHeight: 1.4 }}>
                    {settings.fullName} {settings.footerAbout}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', opacity: 0.9 }}>
                  <div style={{ fontFamily: 'var(--font-title)', color: 'var(--accent)', fontWeight: 700, fontSize: '10.5px', marginBottom: '2px' }}>
                    Thông Tin Liên Hệ
                  </div>
                  <div>{settings.shortAddress || settings.address}</div>
                  <div>{formatHotlineNumbers(settings.hotlinePrimary, settings.hotlineSecondary)}</div>
                  <div>{settings.email}</div>
                  <div>{settings.workingHours}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
