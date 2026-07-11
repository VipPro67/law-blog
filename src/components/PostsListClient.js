'use client';

import { useState } from 'react';
import Link from 'next/link';
import ViewToggle from './ViewToggle';
import { Calendar, Tag } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function PostsListClient({ 
  posts, 
  showViewToggle = true, 
  clientSideSearch = false, 
  clientSidePagination = false 
}) {
  const searchParams = useSearchParams();
  const searchVal = clientSideSearch ? (searchParams ? searchParams.get('search') || '' : '') : '';

  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 9;

  // Filter posts client-side if search query is active
  const filteredPosts = posts.filter((post) => {
    if (!clientSideSearch || !searchVal) return true;
    const query = searchVal.toLowerCase();
    return (
      post.title.toLowerCase().includes(query) ||
      post.summary.toLowerCase().includes(query) ||
      (post.category?.name && post.category.name.toLowerCase().includes(query))
    );
  });

  // Reset page to 1 if search query changes
  const [lastSearch, setLastSearch] = useState(searchVal);
  if (searchVal !== lastSearch) {
    setLastSearch(searchVal);
    setCurrentPage(1);
  }

  // Paginated posts
  const paginatedPosts = clientSidePagination 
    ? filteredPosts.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage)
    : filteredPosts;

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <>
      {showViewToggle && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '25px' }}>
          <ViewToggle viewMode={viewMode} onViewChange={setViewMode} />
        </div>
      )}

      {filteredPosts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid var(--border-color)', marginTop: '20px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', margin: 0 }}>
            Không tìm thấy bài viết nào khớp với từ khóa tìm kiếm của bạn.
          </p>
        </div>
      ) : (
        <>
          {viewMode === 'grid' ? (
            <div className="news-grid">
              {paginatedPosts.map((post) => (
                <div key={post.id} className="news-card">
                  <div 
                    className="news-image" 
                    style={{ backgroundImage: `url('${post.thumbnail}')` }}
                  >
                    <span className="news-category">{post.category?.name}</span>
                  </div>
                  <div className="news-body">
                    <div className="news-date">
                      {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                    </div>
                    <h3 className="news-card-title">{post.title}</h3>
                    <p className="news-excerpt">{post.summary}</p>
                    <Link href={`/post/${post.slug}`} className="news-readmore">
                      Đọc chi tiết &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {paginatedPosts.map((post) => (
                <div
                  key={post.id}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '20px',
                    display: 'grid',
                    gridTemplateColumns: '280px 1fr',
                    gap: '20px',
                    alignItems: 'start',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {/* Image */}
                  <div
                    style={{
                      backgroundImage: `url('${post.thumbnail || 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=400'}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      borderRadius: '4px',
                      minHeight: '180px',
                      position: 'relative',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        backgroundColor: 'var(--accent)',
                        color: 'white',
                        padding: '4px 10px',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                      }}
                    >
                      {post.category?.name}
                    </span>
                  </div>

                  {/* Content */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', gap: '16px', color: 'var(--text-muted)', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={14} /> {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Tag size={14} /> {post.category?.name}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--primary)', margin: '5px 0', lineHeight: 1.3 }}>
                      {post.title}
                    </h3>

                    <p style={{ color: '#475569', lineHeight: 1.5, margin: '5px 0' }}>
                      {post.summary}
                    </p>

                    <Link href={`/post/${post.slug}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--secondary)', fontWeight: 600, marginTop: '5px', textDecoration: 'none' }}>
                      Đọc chi tiết &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {clientSidePagination && totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '40px' }}>
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                style={{
                  padding: '8px 16px',
                  fontSize: '0.85rem',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                  opacity: currentPage === 1 ? 0.5 : 1,
                  borderRadius: '4px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: '#ffffff',
                  color: 'var(--primary)',
                  fontWeight: 600,
                }}
              >
                &larr; Trước
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '4px',
                    border: page === currentPage ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    backgroundColor: page === currentPage ? 'var(--primary)' : '#ffffff',
                    color: page === currentPage ? '#ffffff' : 'var(--primary)',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {page}
                </button>
              ))}
              
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                style={{
                  padding: '8px 16px',
                  fontSize: '0.85rem',
                  cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                  opacity: currentPage === totalPages ? 0.5 : 1,
                  borderRadius: '4px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: '#ffffff',
                  color: 'var(--primary)',
                  fontWeight: 600,
                }}
              >
                Sau &rarr;
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}
