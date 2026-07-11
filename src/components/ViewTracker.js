'use client';

import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

export default function ViewTracker({ slug, initialViews }) {
  const [views, setViews] = useState(initialViews);
  const [tracked, setTracked] = useState(false);

  useEffect(() => {
    // Only increment views once per page load
    if (!tracked) {
      const incrementViews = async () => {
        try {
          const response = await fetch(`/api/posts/${slug}/views`, {
            method: 'POST',
          });
          const data = await response.json();
          if (response.ok) {
            setViews(data.views);
            setTracked(true);
          }
        } catch (error) {
          console.error('Error tracking views:', error);
        }
      };

      incrementViews();
    }
  }, [slug, tracked]);

  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <Eye size={14} /> {views} lượt xem
    </span>
  );
}
