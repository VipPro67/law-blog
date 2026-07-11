'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Save, ArrowLeft } from 'lucide-react';
import dynamic from 'next/dynamic';

const TiptapEditor = dynamic(() => import('@/components/TiptapEditor'), {
  ssr: false,
  loading: () => <div style={{ padding: '20px', border: '1px solid #e2e8f0', borderRadius: '4px', textAlign: 'center', color: '#64748b' }}>Đang tải trình soạn thảo...</div>
});

export default function EditPostForm({ post, categories }) {
  const [title, setTitle] = useState(post.title || '');
  const [slug, setSlug] = useState(post.slug || '');
  const [summary, setSummary] = useState(post.summary || '');
  const [content, setContent] = useState(post.content || '');
  const [categoryId, setCategoryId] = useState(post.categoryId || '');
  const [published, setPublished] = useState(post.published ?? true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!title || !summary || !content || !categoryId) {
      setError('Vui lòng điền đầy đủ các thông tin bắt buộc.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`/api/admin/posts/${post.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          slug: slug.trim(),
          summary,
          content,
          categoryId,
          published,
        }),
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

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '85vh', padding: '50px 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        {/* Back Link */}
        <div style={{ marginBottom: '20px' }}>
          <Link href="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--secondary)', fontWeight: 600, fontSize: '0.95rem' }}>
            <ArrowLeft size={16} /> Quay lại Trang quản trị
          </Link>
        </div>

        <div style={{ backgroundColor: '#ffffff', padding: '40px', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--primary)', fontFamily: 'var(--font-title)', marginBottom: '10px' }}>Chỉnh Sửa Bài Viết</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '30px' }}>Chỉnh sửa thông tin bài viết thuộc chuyên mục Luật Ngọc An</p>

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
              <label className="form-label" htmlFor="summary">Tóm tắt ngắn (Dùng làm trích dẫn SEO) *</label>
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
              <label className="form-label" htmlFor="content">Nội dung chi tiết *</label>
              <TiptapEditor value={content} onChange={setContent} />
            </div>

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
