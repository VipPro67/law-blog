'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalPages, baseUrl, queryParams = '' }) {
  const prevPage = currentPage - 1;
  const nextPage = currentPage + 1;

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      if (currentPage > 3) {
        pages.push('...');
      }
      
      const startPage = Math.max(2, currentPage - 1);
      const endPage = Math.min(totalPages - 1, currentPage + 1);
      
      for (let i = startPage; i <= endPage; i++) {
        if (!pages.includes(i)) {
          pages.push(i);
        }
      }
      
      if (currentPage < totalPages - 2) {
        pages.push('...');
      }
      
      pages.push(totalPages);
    }
    
    return pages;
  };

  const pageNumbers = getPageNumbers();
  const separator = queryParams ? '&' : '?';

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '40px', flexWrap: 'wrap' }}>
      {prevPage > 0 && (
        <Link
          href={`${baseUrl}${queryParams}${separator}page=${prevPage}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '8px 12px',
            borderRadius: '4px',
            border: '1px solid var(--border-color)',
            color: 'var(--primary)',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(var(--primary-rgb), 0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <ChevronLeft size={16} /> Trước
        </Link>
      )}

      {pageNumbers.map((page, idx) => {
        if (page === '...') {
          return (
            <span key={`ellipsis-${idx}`} style={{ padding: '8px 4px', color: 'var(--text-muted)' }}>
              ...
            </span>
          );
        }

        const isActive = page === currentPage;
        const url = `${baseUrl}${queryParams}${separator}page=${page}`;

        return isActive ? (
          <button
            key={page}
            disabled
            style={{
              padding: '8px 12px',
              borderRadius: '4px',
              border: '2px solid var(--primary)',
              backgroundColor: 'var(--primary)',
              color: 'white',
              fontWeight: 700,
              cursor: 'default',
              minWidth: '40px',
              textAlign: 'center',
            }}
          >
            {page}
          </button>
        ) : (
          <Link
            key={page}
            href={url}
            style={{
              display: 'inline-block',
              padding: '8px 12px',
              borderRadius: '4px',
              border: '1px solid var(--border-color)',
              color: 'var(--text-dark)',
              fontWeight: 500,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              minWidth: '40px',
              textAlign: 'center',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(var(--primary-rgb), 0.05)';
              e.currentTarget.style.borderColor = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = 'var(--border-color)';
            }}
          >
            {page}
          </Link>
        );
      })}

      {nextPage <= totalPages && (
        <Link
          href={`${baseUrl}${queryParams}${separator}page=${nextPage}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '8px 12px',
            borderRadius: '4px',
            border: '1px solid var(--border-color)',
            color: 'var(--primary)',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(var(--primary-rgb), 0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          Sau <ChevronRight size={16} />
        </Link>
      )}
    </div>
  );
}
