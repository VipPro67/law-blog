'use client';

import { useState } from 'react';
import { Send, CheckCircle2, Lock } from 'lucide-react';

export default function ConsultationForm({ categories }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: '',
    notes: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.category) {
      setStatus({ type: 'error', message: 'Vui lòng nhập Họ tên, Số điện thoại và chọn Lĩnh vực tư vấn.' });
      return;
    }

    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Có lỗi xảy ra khi gửi yêu cầu.');
      }

      setStatus({
        type: 'success',
        message: 'Đăng ký tư vấn thành công! Luật sư chuyên trách của Luật Ngọc An sẽ liên hệ với bạn trong thời gian sớm nhất.',
      });
      setFormData({
        name: '',
        phone: '',
        email: '',
        category: '',
        notes: '',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Lỗi kết nối máy chủ. Vui lòng thử lại sau.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-form-panel" id="tu-van-form">
      <h3>Đăng Ký Tư Vấn Pháp Lý</h3>

      {status.message && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '4px',
            marginBottom: '20px',
            fontSize: '0.95rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: status.type === 'success' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            color: status.type === 'success' ? '#166534' : '#991b1b',
            border: `1px solid ${status.type === 'success' ? '#bbf7d0' : '#fecaca'}`,
          }}
        >
          {status.type === 'success' && <CheckCircle2 size={18} />}
          <span>{status.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="name">Họ và Tên *</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            placeholder="Ví dụ: Nguyễn Minh Quân"
            value={formData.name}
            onChange={handleChange}
            maxLength={120}
            required
          />
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label className="form-label" htmlFor="phone">Số Điện Thoại *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className="form-input"
              placeholder="Ví dụ: 0909 123 456"
              value={formData.phone}
              onChange={handleChange}
              maxLength={20}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email (Không bắt buộc)</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="Ví dụ: ten@domain.com"
              value={formData.email}
              onChange={handleChange}
              maxLength={120}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="category">Lĩnh Vực Cần Tư Vấn *</label>
          <select
            id="category"
            name="category"
            className="form-select"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">-- Chọn lĩnh vực pháp lý --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="notes">Tóm Tắt Nội Dung Vụ Việc (Không bắt buộc)</label>
          <textarea
            id="notes"
            name="notes"
            rows="3"
            className="form-textarea"
            placeholder="Mô tả ngắn gọn vấn đề pháp lý bạn đang gặp phải..."
            value={formData.notes}
            onChange={handleChange}
            maxLength={3000}
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', cursor: 'pointer' }} disabled={loading}>
          <Send size={16} />
          {loading ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu tư vấn'}
        </button>

        <p style={{ marginTop: '12px', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Lock size={13} />
          Thông tin hồ sơ của quý khách được bảo mật tuyệt đối theo Quy tắc đạo đức Luật sư.
        </p>
      </form>
    </div>
  );
}
