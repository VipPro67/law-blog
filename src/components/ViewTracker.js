'use client';

import { useEffect, useRef, useState } from 'react';
import { Eye } from 'lucide-react';

export default function ViewTracker({ slug, initialViews }) {
  const [views, setViews] = useState(initialViews);
  const requestedRef = useRef(false);

  useEffect(() => {
    if (requestedRef.current) return;
    requestedRef.current = true;

    const storageKey = `viewed_post_${slug}`;
    try {
      if (sessionStorage.getItem(storageKey)) {
        return;
      }
    } catch {
      // Ignore sessionStorage restrictions
    }

    const incrementViews = async () => {
      try {
        const response = await fetch(`/api/posts/${slug}/views`, {
          method: 'POST',
        });
        const data = await response.json();
        if (response.ok && typeof data.views === 'number') {
          setViews(data.views);
          try {
            sessionStorage.setItem(storageKey, '1');
          } catch {
            // Ignore
          }
        }
      } catch (error) {
        console.error('Error tracking views:', error);
      }
    };

    incrementViews();
  }, [slug]);

  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <Eye size={14} /> {views} lượt xem
    </span>
  );
}
