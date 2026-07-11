'use client';

import { Grid3x3, List } from 'lucide-react';

export default function ViewToggle({ viewMode, onViewChange }) {
  return (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginRight: '8px' }}>Hiển thị:</span>
      <button
        onClick={() => onViewChange('grid')}
        style={{
          padding: '8px 12px',
          borderRadius: '4px',
          border: viewMode === 'grid' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
          backgroundColor: viewMode === 'grid' ? 'rgba(var(--primary-rgb), 0.1)' : 'transparent',
          color: viewMode === 'grid' ? 'var(--primary)' : 'var(--text-muted)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontWeight: viewMode === 'grid' ? 600 : 400,
          transition: 'all 0.2s ease',
        }}
        title="Grid view"
      >
        <Grid3x3 size={16} /> Grid
      </button>
      <button
        onClick={() => onViewChange('list')}
        style={{
          padding: '8px 12px',
          borderRadius: '4px',
          border: viewMode === 'list' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
          backgroundColor: viewMode === 'list' ? 'rgba(var(--primary-rgb), 0.1)' : 'transparent',
          color: viewMode === 'list' ? 'var(--primary)' : 'var(--text-muted)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontWeight: viewMode === 'list' ? 600 : 400,
          transition: 'all 0.2s ease',
        }}
        title="List view"
      >
        <List size={16} /> List
      </button>
    </div>
  );
}
