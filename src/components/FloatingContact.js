'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Phone, MessageSquareText } from 'lucide-react';
import { defaultSiteConfig } from '@/lib/siteConfig';

export default function FloatingContact({ siteConfig: propSiteConfig }) {
  const siteConfig = propSiteConfig || defaultSiteConfig;
  const pathname = usePathname();

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/login')) {
    return null;
  }

  return (
    <div className="floating-contact" aria-label="Liên hệ nhanh">
      <a
        href={siteConfig.hotlinePrimaryHref}
        className="floating-btn floating-btn-phone"
        title={`Gọi Hotline ${siteConfig.hotlinePrimary}`}
      >
        <Phone size={18} />
        <span>{siteConfig.hotlinePrimary}</span>
      </a>
      <Link
        href="/contact#tu-van-form"
        className="floating-btn floating-btn-consult"
        title="Đặt lịch tư vấn"
      >
        <MessageSquareText size={18} />
        <span>Tư vấn ngay</span>
      </Link>
    </div>
  );
}
