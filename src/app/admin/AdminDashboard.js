'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LogOut,
  Plus,
  Trash2,
  Calendar,
  FileText,
  Globe,
  EyeOff,
  LayoutDashboard,
  Edit,
  Check,
  X,
  MessageSquare,
  Eye,
  KeyRound,
  Phone,
  Mail,
  Paperclip,
  SlidersHorizontal,
} from 'lucide-react';
import SiteSettingsPanel from '@/components/SiteSettingsPanel';

export default function AdminDashboard({ initialPosts, initialConsultations, categories, initialSettings, adminUser }) {
  const [posts, setPosts] = useState(initialPosts);
  const [consultations, setConsultations] = useState(initialConsultations || []);
  const [activeTab, setActiveTab] = useState('posts');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Post search, filter, and pagination states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPublishFilter, setSelectedPublishFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 10;

  // Consultation search, filter & detail modal states
  const [consultSearch, setConsultSearch] = useState('');
  const [consultStatusFilter, setConsultStatusFilter] = useState('ALL');
  const [selectedConsultation, setSelectedConsultation] = useState(null);

  // Change password modal states
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? post.categoryId === selectedCategory : true;
    const matchesPublish =
      selectedPublishFilter === 'ALL'
        ? true
        : selectedPublishFilter === 'PUBLISHED'
        ? post.published
        : !post.published;
    return matchesSearch && matchesCategory && matchesPublish;
  });

  const filteredConsultations = consultations.filter((c) => {
    const q = consultSearch.toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      (c.notes && c.notes.toLowerCase().includes(q));
    const matchesStatus = consultStatusFilter === 'ALL' ? true : c.status === consultStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingConsultCount = consultations.filter((c) => c.status === 'PENDING').length;

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(1);
  };

  const handlePublishFilterChange = (e) => {
    setSelectedPublishFilter(e.target.value);
    setCurrentPage(1);
  };

  const router = useRouter();

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth', { method: 'DELETE' });
      if (res.ok) {
        router.push('/login');
        router.refresh();
      }
    } catch {
      setError('Lỗi khi đăng xuất');
    }
  };

  const handleDelete = async (postId) => {
    if (!confirm('Bạn có chắc chắn muốn xóa bài viết này không?')) return;
    setError('');
    setSuccess('');

    try {
      const res = await fetch(`/api/admin/posts/${postId}`, { method: 'DELETE' });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Lỗi khi xóa bài viết');
      }

      setPosts(posts.filter((post) => post.id !== postId));
      setSuccess('Đã xóa bài viết thành công!');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleStatus = async (consultId, currentStatus) => {
    setError('');
    setSuccess('');
    const newStatus = currentStatus === 'PENDING' ? 'RESOLVED' : 'PENDING';

    try {
      const res = await fetch('/api/admin/consultations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: consultId, status: newStatus }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Lỗi khi cập nhật trạng thái');
      }

      setConsultations(
        consultations.map((c) => (c.id === consultId ? { ...c, status: newStatus } : c))
      );
      if (selectedConsultation?.id === consultId) {
        setSelectedConsultation({ ...selectedConsultation, status: newStatus });
      }
      setSuccess('Đã cập nhật trạng thái yêu cầu tư vấn!');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteConsultation = async (consultId) => {
    if (!confirm('Bạn có chắc chắn muốn xóa yêu cầu tư vấn này không?')) return;
    setError('');
    setSuccess('');

    try {
      const res = await fetch(`/api/admin/consultations?id=${consultId}`, {
        method: 'DELETE',
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Lỗi khi xóa yêu cầu tư vấn');
      }

      setConsultations(consultations.filter((c) => c.id !== consultId));
      if (selectedConsultation?.id === consultId) {
        setSelectedConsultation(null);
      }
      setSuccess('Đã xóa yêu cầu tư vấn thành công!');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError('');

    if (newPassword.length < 8) {
      setPasswordError('Mật khẩu mới phải có ít nhất 8 ký tự.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Xác nhận mật khẩu mới không khớp.');
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Không thể đổi mật khẩu');
      }

      setShowPasswordModal(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setSuccess('Đổi mật khẩu quản trị thành công!');
    } catch (err) {
      setPasswordError(err.message);
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '80vh', padding: '50px 0' }}>
      <div className="container">
        {/* Header Admin */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', padding: '20px 30px', borderRadius: '8px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', marginBottom: '30px', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--primary)', color: 'var(--accent)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <LayoutDashboard size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', fontFamily: 'var(--font-title)' }}>Trang Quản Trị</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Xin chào, <strong>{adminUser}</strong></p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/admin/posts/new" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>
              <Plus size={16} /> Viết bài mới
            </Link>
            <button
              type="button"
              onClick={() => {
                setPasswordError('');
                setShowPasswordModal(true);
              }}
              className="btn btn-outline"
              style={{ padding: '10px 16px', fontSize: '0.9rem' }}
            >
              <KeyRound size={16} /> Đổi mật khẩu
            </button>
            <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '10px 16px', fontSize: '0.9rem', borderColor: '#ef4444', color: '#ef4444' }}>
              <LogOut size={16} /> Đăng xuất
            </button>
          </div>
        </div>

        {/* Notices */}
        {error && (
          <div style={{ padding: '12px 16px', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#991b1b', border: '1px solid #fecaca', borderRadius: '4px', fontSize: '0.9rem', marginBottom: '20px' }}>
            {error}
          </div>
        )}
        {success && (
          <div style={{ padding: '12px 16px', backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#166534', border: '1px solid #bbf7d0', borderRadius: '4px', fontSize: '0.9rem', marginBottom: '20px' }}>
            {success}
          </div>
        )}

        {/* Tab Selector */}
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('posts')}
            style={{
              padding: '10px 20px',
              borderRadius: '6px',
              border: activeTab === 'posts' ? '1px solid var(--primary)' : '1px solid var(--border-color)',
              backgroundColor: activeTab === 'posts' ? 'var(--primary)' : '#ffffff',
              color: activeTab === 'posts' ? '#ffffff' : 'var(--primary)',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: 'var(--shadow-sm)',
              transition: 'all 0.2s ease',
            }}
          >
            Bài viết ({posts.length})
          </button>
          <button
            onClick={() => setActiveTab('consultations')}
            style={{
              padding: '10px 20px',
              borderRadius: '6px',
              border: activeTab === 'consultations' ? '1px solid var(--primary)' : '1px solid var(--border-color)',
              backgroundColor: activeTab === 'consultations' ? 'var(--primary)' : '#ffffff',
              color: activeTab === 'consultations' ? '#ffffff' : 'var(--primary)',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: 'var(--shadow-sm)',
              transition: 'all 0.2s ease',
            }}
          >
            Yêu cầu tư vấn ({consultations.length}
            {pendingConsultCount > 0 ? ` · ${pendingConsultCount} mới` : ''})
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            style={{
              padding: '10px 20px',
              borderRadius: '6px',
              border: activeTab === 'settings' ? '1px solid var(--primary)' : '1px solid var(--border-color)',
              backgroundColor: activeTab === 'settings' ? 'var(--primary)' : '#ffffff',
              color: activeTab === 'settings' ? '#ffffff' : 'var(--primary)',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: 'var(--shadow-sm)',
              transition: 'all 0.2s ease',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
            }}
          >
            <SlidersHorizontal size={16} />
            Cấu hình &amp; Giao diện
          </button>
        </div>

        {/* Table Section */}
        {activeTab === 'posts' ? (
          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
            {/* Search & Filter Panel Header */}
            <div style={{ padding: '20px 30px', borderBottom: '1px solid var(--border-color)', display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fafafa' }}>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--primary)', margin: 0 }}>Danh sách bài viết</h3>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder="Tìm kiếm tiêu đề, tóm tắt..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    width: '230px',
                  }}
                />

                <select
                  value={selectedCategory}
                  onChange={handleCategoryChange}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    backgroundColor: '#ffffff',
                    color: 'var(--text-dark)',
                  }}
                >
                  <option value="">Tất cả chuyên mục</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedPublishFilter}
                  onChange={handlePublishFilterChange}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    backgroundColor: '#ffffff',
                    color: 'var(--text-dark)',
                  }}
                >
                  <option value="ALL">Tất cả trạng thái</option>
                  <option value="PUBLISHED">Công khai</option>
                  <option value="DRAFT">Bản nháp</option>
                </select>
              </div>
            </div>

            {filteredPosts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                <FileText size={48} color="var(--text-muted)" style={{ marginBottom: '15px' }} />
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                  {posts.length === 0
                    ? 'Chưa có bài viết nào. Hãy click "Viết bài mới" để đăng bài viết đầu tiên!'
                    : 'Không tìm thấy bài viết nào khớp với bộ lọc đã chọn.'}
                </p>
              </div>
            ) : (
              <>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f1f5f9', borderBottom: '1px solid var(--border-color)', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                        <th style={{ padding: '15px 30px' }}>Tiêu đề bài viết</th>
                        <th style={{ padding: '15px 20px' }}>Chuyên mục</th>
                        <th style={{ padding: '15px 20px' }}>Ngày đăng</th>
                        <th style={{ padding: '15px 20px' }}>Lượt xem</th>
                        <th style={{ padding: '15px 20px' }}>Trạng thái</th>
                        <th style={{ padding: '15px 30px', textAlign: 'right' }}>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody style={{ fontSize: '0.95rem', color: 'var(--text-dark)' }}>
                      {currentPosts.map((post) => (
                        <tr key={post.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                          <td style={{ padding: '15px 30px', fontWeight: 500 }}>
                            <Link href={`/post/${post.slug}`} target="_blank" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                              {post.title}
                            </Link>
                            {post._count?.attachments > 0 && (
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  marginLeft: '8px',
                                  fontSize: '0.75rem',
                                  color: 'var(--secondary)',
                                  backgroundColor: 'rgba(var(--primary-rgb), 0.06)',
                                  padding: '2px 7px',
                                  borderRadius: '10px',
                                }}
                                title={`${post._count.attachments} tệp văn bản đính kèm`}
                              >
                                <Paperclip size={11} /> {post._count.attachments}
                              </span>
                            )}
                          </td>
                          <td style={{ padding: '15px 20px', color: 'var(--text-muted)' }}>
                            {post.category.name}
                          </td>
                          <td style={{ padding: '15px 20px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                              <Calendar size={14} /> {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                            </span>
                          </td>
                          <td style={{ padding: '15px 20px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                            {post.views ?? 0}
                          </td>
                          <td style={{ padding: '15px 20px' }}>
                            {post.published ? (
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#166534', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 600 }}>
                                <Globe size={12} /> Công khai
                              </span>
                            ) : (
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: 'rgba(100, 116, 139, 0.1)', color: '#475569', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 600 }}>
                                <EyeOff size={12} /> Bản nháp
                              </span>
                            )}
                          </td>
                          <td style={{ padding: '15px 30px', textAlign: 'right' }}>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', alignItems: 'center' }}>
                              <Link href={`/admin/posts/${post.id}/edit`} style={{ color: 'var(--secondary)', display: 'flex', alignItems: 'center' }} title="Sửa bài viết">
                                <Edit size={18} />
                              </Link>
                              <button onClick={() => handleDelete(post.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0', display: 'flex', alignItems: 'center' }} title="Xóa bài viết">
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '20px 30px', borderTop: '1px solid var(--border-color)', backgroundColor: '#fafafa' }}>
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '4px',
                        border: '1px solid var(--border-color)',
                        backgroundColor: '#ffffff',
                        color: currentPage === 1 ? 'var(--text-muted)' : 'var(--primary)',
                        cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                        fontSize: '0.85rem',
                        fontWeight: 500,
                      }}
                    >
                      Trước
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '4px',
                          border: page === currentPage ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                          backgroundColor: page === currentPage ? 'var(--primary)' : '#ffffff',
                          color: page === currentPage ? '#ffffff' : 'var(--primary)',
                          cursor: 'pointer',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '4px',
                        border: '1px solid var(--border-color)',
                        backgroundColor: '#ffffff',
                        color: currentPage === totalPages ? 'var(--text-muted)' : 'var(--primary)',
                        cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                        fontSize: '0.85rem',
                        fontWeight: 500,
                      }}
                    >
                      Sau
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ) : (
          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
            <div style={{ padding: '20px 30px', borderBottom: '1px solid var(--border-color)', display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fafafa' }}>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--primary)', margin: 0 }}>Yêu cầu tư vấn của khách hàng</h3>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder="Tìm tên, SĐT, nội dung..."
                  value={consultSearch}
                  onChange={(e) => setConsultSearch(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    width: '220px',
                  }}
                />
                <select
                  value={consultStatusFilter}
                  onChange={(e) => setConsultStatusFilter(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    backgroundColor: '#ffffff',
                    color: 'var(--text-dark)',
                  }}
                >
                  <option value="ALL">Tất cả trạng thái</option>
                  <option value="PENDING">Chưa liên hệ</option>
                  <option value="RESOLVED">Đã liên hệ</option>
                </select>
              </div>
            </div>

            {filteredConsultations.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                <MessageSquare size={48} color="var(--text-muted)" style={{ marginBottom: '15px' }} />
                <p style={{ color: 'var(--text-muted)' }}>
                  {consultations.length === 0
                    ? 'Chưa có yêu cầu tư vấn nào được đăng ký.'
                    : 'Không tìm thấy yêu cầu tư vấn phù hợp.'}
                </p>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f1f5f9', borderBottom: '1px solid var(--border-color)', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                      <th style={{ padding: '15px 30px' }}>Khách hàng</th>
                      <th style={{ padding: '15px 20px' }}>Liên hệ</th>
                      <th style={{ padding: '15px 20px' }}>Lĩnh vực</th>
                      <th style={{ padding: '15px 20px' }}>Ghi chú vụ việc</th>
                      <th style={{ padding: '15px 20px' }}>Ngày gửi</th>
                      <th style={{ padding: '15px 20px' }}>Trạng thái</th>
                      <th style={{ padding: '15px 30px', textAlign: 'right' }}>Thao tác</th>
                    </tr>
                  </thead>
                  <tbody style={{ fontSize: '0.95rem', color: 'var(--text-dark)' }}>
                    {filteredConsultations.map((c) => (
                      <tr key={c.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '15px 30px', fontWeight: 600 }}>{c.name}</td>
                        <td style={{ padding: '15px 20px' }}>
                          <div style={{ fontWeight: 500 }}>
                            <a href={`tel:${c.phone}`} style={{ color: 'var(--secondary)' }}>{c.phone}</a>
                          </div>
                          {c.email && (
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                              <a href={`mailto:${c.email}`}>{c.email}</a>
                            </div>
                          )}
                        </td>
                        <td style={{ padding: '15px 20px' }}>
                          <span style={{ backgroundColor: 'rgba(var(--primary-rgb), 0.06)', color: 'var(--primary)', padding: '3px 8px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 500 }}>
                            {c.category}
                          </span>
                        </td>
                        <td style={{ padding: '15px 20px', color: 'var(--text-muted)', maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={c.notes || ''}>
                          {c.notes || '-'}
                        </td>
                        <td style={{ padding: '15px 20px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <Calendar size={14} /> {new Date(c.createdAt).toLocaleDateString('vi-VN')}
                          </span>
                        </td>
                        <td style={{ padding: '15px 20px' }}>
                          {c.status === 'RESOLVED' ? (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#166534', padding: '4px 10px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 600 }}>
                              Đã liên hệ
                            </span>
                          ) : (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: 'rgba(234, 179, 8, 0.1)', color: '#854d0e', padding: '4px 10px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 600 }}>
                              Chưa liên hệ
                            </span>
                          )}
                        </td>
                        <td style={{ padding: '15px 30px', textAlign: 'right' }}>
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '14px', alignItems: 'center' }}>
                            <button
                              type="button"
                              onClick={() => setSelectedConsultation(c)}
                              style={{ background: 'none', border: 'none', color: 'var(--secondary)', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}
                              title="Xem chi tiết"
                            >
                              <Eye size={18} />
                            </button>
                            <button
                              onClick={() => handleToggleStatus(c.id, c.status)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: c.status === 'RESOLVED' ? '#ef4444' : '#22c55e',
                                cursor: 'pointer',
                                padding: 0,
                                display: 'flex',
                                alignItems: 'center',
                              }}
                              title={c.status === 'RESOLVED' ? 'Đánh dấu Chưa liên hệ' : 'Đánh dấu Đã liên hệ'}
                            >
                              {c.status === 'RESOLVED' ? <X size={18} /> : <Check size={18} />}
                            </button>
                            <button
                              onClick={() => handleDeleteConsultation(c.id)}
                              style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}
                              title="Xóa yêu cầu"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <SiteSettingsPanel
            initialSettings={initialSettings}
            onNotice={(err, ok) => {
              setError(err || '');
              setSuccess(ok || '');
            }}
          />
        )}
      </div>

      {/* Consultation Detail Modal */}
      {selectedConsultation && (
        <div className="admin-modal-backdrop" onClick={() => setSelectedConsultation(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Chi Tiết Yêu Cầu Tư Vấn</h3>
              <button
                type="button"
                onClick={() => setSelectedConsultation(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                aria-label="Đóng"
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.95rem' }}>
              <div><strong>Khách hàng:</strong> {selectedConsultation.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={15} color="var(--secondary)" />
                <a href={`tel:${selectedConsultation.phone}`} style={{ color: 'var(--secondary)', fontWeight: 600 }}>
                  {selectedConsultation.phone}
                </a>
              </div>
              {selectedConsultation.email && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Mail size={15} color="var(--secondary)" />
                  <a href={`mailto:${selectedConsultation.email}`} style={{ color: 'var(--secondary)' }}>
                    {selectedConsultation.email}
                  </a>
                </div>
              )}
              <div><strong>Lĩnh vực:</strong> {selectedConsultation.category}</div>
              <div><strong>Ngày gửi:</strong> {new Date(selectedConsultation.createdAt).toLocaleString('vi-VN')}</div>
              <div>
                <strong>Tóm tắt nội dung vụ việc:</strong>
                <div style={{ marginTop: '6px', padding: '12px', backgroundColor: '#f8fafc', borderRadius: '6px', border: '1px solid var(--border-color)', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
                  {selectedConsultation.notes || 'Khách hàng không để lại ghi chú chi tiết.'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '22px' }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ padding: '9px 16px', fontSize: '0.9rem' }}
                onClick={() => handleToggleStatus(selectedConsultation.id, selectedConsultation.status)}
              >
                {selectedConsultation.status === 'RESOLVED' ? 'Đánh dấu Chưa liên hệ' : 'Đánh dấu Đã liên hệ'}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                style={{ padding: '9px 16px', fontSize: '0.9rem' }}
                onClick={() => setSelectedConsultation(null)}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="admin-modal-backdrop" onClick={() => setShowPasswordModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Đổi Mật Khẩu Quản Trị</h3>
              <button
                type="button"
                onClick={() => setShowPasswordModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                aria-label="Đóng"
              >
                <X size={20} />
              </button>
            </div>
            {passwordError && (
              <div style={{ padding: '10px 14px', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#991b1b', border: '1px solid #fecaca', borderRadius: '4px', fontSize: '0.88rem', marginBottom: '16px' }}>
                {passwordError}
              </div>
            )}
            <form onSubmit={handleChangePassword}>
              <div className="form-group">
                <label className="form-label" htmlFor="currentPassword">Mật khẩu hiện tại</label>
                <input
                  id="currentPassword"
                  type="password"
                  className="form-input"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="newPassword">Mật khẩu mới (tối thiểu 8 ký tự)</label>
                <input
                  id="newPassword"
                  type="password"
                  className="form-input"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  minLength={8}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="confirmPassword">Xác nhận mật khẩu mới</label>
                <input
                  id="confirmPassword"
                  type="password"
                  className="form-input"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength={8}
                  required
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ padding: '9px 16px', fontSize: '0.9rem' }}
                  onClick={() => setShowPasswordModal(false)}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ padding: '9px 16px', fontSize: '0.9rem' }}
                  disabled={passwordLoading}
                >
                  {passwordLoading ? 'Đang lưu...' : 'Cập nhật mật khẩu'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
