'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogOut, Plus, Trash2, Calendar, FileText, Globe, EyeOff, LayoutDashboard, Edit } from 'lucide-react';

export default function AdminDashboard({ initialPosts, adminUser }) {
  const [posts, setPosts] = useState(initialPosts);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth', { method: 'DELETE' });
      if (res.ok) {
        router.push('/login');
        router.refresh();
      }
    } catch (err) {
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

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '80vh', padding: '50px 0' }}>
      <div className="container">
        {/* Header Admin */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', padding: '20px 30px', borderRadius: '8px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', marginBottom: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--primary)', color: 'var(--accent)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <LayoutDashboard size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.4rem', color: 'var(--primary)', fontFamily: 'var(--font-title)' }}>Trang Quản Trị</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Xin chào, <strong>{adminUser}</strong></p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link href="/admin/posts/new" className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
              <Plus size={16} /> Viết bài mới
            </Link>
            <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '10px 20px', fontSize: '0.9rem', borderColor: '#ef4444', color: '#ef4444' }}>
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

        {/* Table of Posts */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
          <div style={{ padding: '20px 30px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--primary)' }}>Danh sách bài viết ({posts.length})</h3>
          </div>

          {posts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <FileText size={48} color="var(--text-muted)" style={{ marginBottom: '15px' }} />
              <p style={{ color: 'var(--text-muted)' }}>Chưa có bài viết nào. Hãy click "Viết bài mới" để đăng bài viết đầu tiên!</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f1f5f9', borderBottom: '1px solid var(--border-color)', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                    <th style={{ padding: '15px 30px' }}>Tiêu đề bài viết</th>
                    <th style={{ padding: '15px 20px' }}>Chuyên mục</th>
                    <th style={{ padding: '15px 20px' }}>Ngày đăng</th>
                    <th style={{ padding: '15px 20px' }}>Trạng thái</th>
                    <th style={{ padding: '15px 30px', textAlign: 'right' }}>Thao tác</th>
                  </tr>
                </thead>
                <tbody style={{ fontSize: '0.95rem', color: 'var(--text-dark)' }}>
                  {posts.map((post) => (
                    <tr key={post.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '15px 30px', fontWeight: 500 }}>
                        <Link href={`/post/${post.slug}`} target="_blank" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                          {post.title}
                        </Link>
                      </td>
                      <td style={{ padding: '15px 20px', color: 'var(--text-muted)' }}>
                        {post.category.name}
                      </td>
                      <td style={{ padding: '15px 20px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <Calendar size={14} /> {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                        </span>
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
          )}
        </div>
      </div>
    </div>
  );
}
