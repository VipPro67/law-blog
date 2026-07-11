'use client';

import { useState } from 'react';
import Link from 'next/link';
import ViewToggle from './ViewToggle';
import { Calendar, Tag } from 'lucide-react';

export default function PostsListClient({ posts, showViewToggle = true }) {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <>
      {showViewToggle && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '25px' }}>
          <ViewToggle viewMode={viewMode} onViewChange={setViewMode} />
        </div>
      )}

      {viewMode === 'grid' ? (
        <div className="news-grid">
          {posts.map((post) => (
            <div key={post.id} className="news-card">
              <div 
                className="news-image" 
                style={{ backgroundImage: `url('${post.thumbnail || 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=600'}')` }}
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
          {posts.map((post) => (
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
    </>
  );
}
