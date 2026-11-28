'use client';

import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

export default function ShareButton({ title }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to clipboard copy if share sheet dismissed
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="btn-share-link"
      title="Chia sẻ hoặc sao chép liên kết bài viết"
    >
      {copied ? <Check size={15} /> : <Share2 size={15} />}
      <span>{copied ? 'Đã sao chép liên kết' : 'Chia sẻ bài viết'}</span>
    </button>
  );
}
