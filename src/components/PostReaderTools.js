'use client';

import { useEffect, useState } from 'react';
import { Printer, ZoomIn, ZoomOut } from 'lucide-react';
import ShareButton from './ShareButton';

export default function PostReaderTools({ title }) {
  const [fontScale, setFontScale] = useState(100);

  useEffect(() => {
    const el = document.getElementById('article-content-root');
    if (el) {
      el.style.fontSize = `${(1.05 * fontScale) / 100}rem`;
    }
  }, [fontScale]);

  return (
    <div className="reader-toolbar no-print">
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <button
          type="button"
          className="btn-share-link"
          onClick={() => setFontScale((prev) => Math.max(85, prev - 10))}
          title="Thu nhỏ cỡ chữ"
          aria-label="Thu nhỏ cỡ chữ"
        >
          <ZoomOut size={14} /> A-
        </button>
        <button
          type="button"
          className="btn-share-link"
          onClick={() => setFontScale((prev) => Math.min(130, prev + 10))}
          title="Phóng to cỡ chữ"
          aria-label="Phóng to cỡ chữ"
        >
          <ZoomIn size={14} /> A+
        </button>
      </div>

      <button
        type="button"
        className="btn-share-link"
        onClick={() => window.print()}
        title="In bài viết hoặc lưu thành PDF"
      >
        <Printer size={14} />
        <span>In / Lưu PDF</span>
      </button>

      <ShareButton title={title} />
    </div>
  );
}
