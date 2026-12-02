'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Save, ArrowLeft, X, Upload, Eye } from 'lucide-react';
import dynamic from 'next/dynamic';
import PostAttachmentManager from '@/components/PostAttachmentManager';

const TiptapEditor = dynamic(() => import('@/components/TiptapEditor'), {
  ssr: false,
  loading: () => (
    <div style={{ padding: '20px', border: '1px solid #e2e8f0', borderRadius: '4px', textAlign: 'center', color: '#64748b' }}>
      Đang tải trình soạn thảo...
    </div>
  ),
});

function toSlugPreview(text) {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/[^0-9a-z-\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export default function EditPostForm({ post, categories }) {
  const [title, setTitle] = useState(post.title || '');
  const [slug, setSlug] = useState(post.slug || '');
  const [summary, setSummary] = useState(post.summary || '');
  const [content, setContent] = useState(post.content || '');
  const [categoryId, setCategoryId] = useState(post.categoryId || '');
  const [published, setPublished] = useState(post.published ?? true);
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(post.thumbnail || '');
  const [removeThumbnail, setRemoveThumbnail] = useState(false);
  const [existingAttachments, setExistingAttachments] = useState(post.attachments || []);
  const [newAttachments, setNewAttachments] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleThumbnailChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
      const maxSize = 2 * 1024 * 1024; // 2MB

      if (!allowedTypes.includes(file.type)) {
        setError('Chỉ hỗ trợ định dạng: JPEG, PNG, WebP, GIF');
        return;
      }

      if (file.size > maxSize) {
        setError('Kích thước ảnh không được vượt quá 2MB');
        return;
      }

      setThumbnail(file);
      setRemoveThumbnail(false);
      setError('');

      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnailPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveThumbnail = () => {
    setThumbnail(null);
    setThumbnailPreview('');
    setRemoveThumbnail(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!title.trim() || !summary.trim() || !content.trim() || !categoryId) {
      setError('Vui lòng điền đầy đủ các thông tin bắt buộc.');
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('slug', slug.trim());
      formData.append('summary', summary.trim());
      formData.append('content', content);
      formData.append('categoryId', categoryId);
      formData.append('published', String(published));
      formData.append(
        'keepAttachmentIds',
        JSON.stringify(existingAttachments.map((att) => att.id))
      );

      if (thumbnail) {
        formData.append('thumbnail', thumbnail);
      } else if (removeThumbnail) {
        formData.append('removeThumbnail', 'true');
      }

      newAttachments.forEach((file) => {
        formData.append('attachments', file);
      });

      const res = await fetch(`/api/admin/posts/${post.id}`, {
        method: 'PUT',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Lỗi khi cập nhật bài viết');
      }

      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const effectiveSlug = toSlugPreview(slug.trim() || title);

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '85vh', padding: '50px 0' }}>
      <div className="container" style={{ maxWidth: '880px' }}>
        <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <Link href="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--secondary)', fontWeight: 600, fontSize: '0.95rem' }}>
            <ArrowLeft size={16} /> Quay lại Trang quản trị
          </Link>
          <Link href={`/post/${post.slug}`} target="_blank" className="btn-share-link">
            <Eye size={15} /> Xem bài viết
          </Link>
        </div>

        <div style={{ backgroundColor: '#ffffff', padding: '36px', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--primary)', fontFamily: 'var(--font-title)', marginBottom: '10px' }}>Chỉnh Sửa Bài Viết</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '28px' }}>
            Chỉnh sửa nội dung, tệp văn bản đính kèm và trạng thái xuất bản.
          </p>

          {error && (
            <div style={{ padding: '12px 16px', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#991b1b', border: '1px solid #fecaca', borderRadius: '4px', fontSize: '0.9rem', marginBottom: '25px' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="title">Tiêu đề bài viết *</label>
              <input
                type="text"
                id="title"
                className="form-input"
                placeholder="Nhập tiêu đề bài viết..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="slug">Đường dẫn tĩnh (Slug) *</label>
              <input
                type="text"
                id="slug"
                className="form-input"
                placeholder="Ví dụ: thu-tuc-tranh-chap-dat-dai"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                required
              />
              {effectiveSlug && (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                  URL bài viết: <code>/post/{effectiveSlug}</code>
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="categoryId">Chuyên mục bài viết *</label>
              <select
                id="categoryId"
                className="form-select"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
              >
                <option value="">-- Chọn chuyên mục pháp lý --</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="thumbnail">Ảnh bìa (Thumbnail) - Không bắt buộc</label>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '10px' }}>Hỗ trợ: JPEG, PNG, WebP, GIF. Tối đa 2MB</p>

              {thumbnailPreview ? (
                <div style={{ position: 'relative', marginBottom: '15px', borderRadius: '4px', overflow: 'hidden', border: '2px solid var(--accent)' }}>
                  <img src={thumbnailPreview} alt="Xem trước" style={{ width: '100%', height: 'auto', maxHeight: '300px', objectFit: 'cover' }} />
                  <button
                    type="button"
                    onClick={handleRemoveThumbnail}
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      backgroundColor: 'rgba(239, 68, 68, 0.9)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: '36px',
                      height: '36px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <X size={20} />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="thumbnail"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    border: '2px dashed var(--border-color)',
                    borderRadius: '4px',
                    padding: '26px',
                    cursor: 'pointer',
                    backgroundColor: 'rgba(148, 163, 184, 0.05)',
                  }}
                >
                  <Upload size={20} style={{ color: 'var(--text-muted)' }} />
                  <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Bấm để chọn ảnh bìa</span>
                  <input
                    type="file"
                    id="thumbnail"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleThumbnailChange}
                  />
                </label>
              )}
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label" htmlFor="summary">Tóm tắt ngắn (Dùng làm mô tả SEO) *</label>
                <span style={{ fontSize: '0.78rem', color: summary.length > 180 ? '#b45309' : 'var(--text-muted)' }}>
                  {summary.length} ký tự (khuyên dùng 120–160)
                </span>
              </div>
              <textarea
                id="summary"
                rows="3"
                className="form-textarea"
                placeholder="Nhập tóm tắt ngắn..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label className="form-label">Nội dung chi tiết *</label>
              <TiptapEditor value={content} onChange={setContent} />
            </div>

            <PostAttachmentManager
              existingAttachments={existingAttachments}
              onRemoveExisting={(attId) =>
                setExistingAttachments((prev) => prev.filter((item) => item.id !== attId))
              }
              newFiles={newAttachments}
              onAddFiles={(files) => setNewAttachments((prev) => [...prev, ...files])}
              onRemoveNew={(idx) => setNewAttachments((prev) => prev.filter((_, i) => i !== idx))}
              onError={setError}
            />

            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '25px 0' }}>
              <input
                type="checkbox"
                id="published"
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
              />
              <label htmlFor="published" style={{ cursor: 'pointer', fontSize: '0.95rem', fontWeight: 600, color: 'var(--primary)' }}>
                Công khai bài viết này
              </label>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', cursor: 'pointer' }} disabled={loading}>
              <Save size={18} style={{ marginRight: 6 }} /> {loading ? 'Đang cập nhật...' : 'Cập nhật bài viết'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
