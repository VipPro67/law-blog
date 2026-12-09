'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Search } from 'lucide-react';
import { defaultSiteConfig } from '@/lib/siteConfig';

export default function Navbar({ categories, siteConfig: propSiteConfig }) {
  const siteConfig = propSiteConfig || defaultSiteConfig;
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const pathname = usePathname();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/posts?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push(`/posts`);
    }
    setIsOpen(false);
  };

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href);
  };

  return (
    <div className="no-print">
      {/* Header Top */}
      <div className="header-top">
        <div className="container">
          <ul className="header-info-list">
            <li className="header-info-item">
              <MapPin size={14} />
              <span>{siteConfig.address}</span>
            </li>
            <li className="header-info-item">
              <Mail size={14} />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
          </ul>
          <ul className="header-top-links">
            <li>
              <Link href="/about">Giới thiệu</Link>
            </li>
            <li>
              <Link href="/contact">Liên hệ</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Header Main */}
      <header className="header-main">
        <div className="container">
          <Link href="/" className="brand">
            <div className="brand-logo" style={siteConfig.logoImage ? { padding: 0, overflow: 'hidden', background: 'transparent' } : undefined}>
              {siteConfig.logoImage ? (
                <img src={siteConfig.logoImage} alt={siteConfig.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                siteConfig.shortLogo
              )}
            </div>
            <div className="brand-text">
              <h1>{siteConfig.name.toUpperCase()}</h1>
              <p>{siteConfig.tagline}</p>
            </div>
          </Link>
          <div className="hotline-banner">
            <div className="hotline-icon">
              <Phone size={20} />
            </div>
            <div className="hotline-numbers">
              <span className="hotline-label">Hotline tư vấn</span>
              <a href={siteConfig.hotlinePrimaryHref} className="hotline-val">
                {siteConfig.hotlinePrimary}
              </a>
              {siteConfig.hotlineSecondary && (
                <a href={siteConfig.hotlineSecondaryHref} className="hotline-val">
                  {siteConfig.hotlineSecondary}
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="navbar-section" aria-label="Điều hướng chính">
        <div className="container navbar-container">
          <button
            className="menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <ul className={`nav-menu ${isOpen ? 'open' : ''}`}>
            <li className="nav-item">
              <Link
                href="/"
                className="nav-link"
                style={isActive('/') ? { backgroundColor: 'var(--primary)', color: 'var(--accent)' } : undefined}
                onClick={() => setIsOpen(false)}
              >
                Trang chủ
              </Link>
            </li>
            <li className="nav-item">
              <Link
                href="/about"
                className="nav-link"
                style={isActive('/about') ? { backgroundColor: 'var(--primary)', color: 'var(--accent)' } : undefined}
                onClick={() => setIsOpen(false)}
              >
                Giới thiệu
              </Link>
            </li>
            <li className={`nav-item ${activeDropdown ? 'active' : ''}`}>
              <button
                type="button"
                className="nav-link"
                style={{
                  background: isActive('/category') ? 'var(--primary)' : 'none',
                  color: isActive('/category') ? 'var(--accent)' : undefined,
                  border: 'none',
                  cursor: 'pointer',
                  width: '100%',
                  textAlign: 'left',
                }}
                onClick={() => setActiveDropdown(!activeDropdown)}
                aria-expanded={activeDropdown}
              >
                Dịch vụ luật sư <ChevronDown size={14} style={{ marginLeft: 4 }} />
              </button>
              <ul className="dropdown-menu">
                {categories.map((cat) => (
                  <li key={cat.id} className="dropdown-item">
                    <Link
                      href={`/category/${cat.slug}`}
                      onClick={() => {
                        setIsOpen(false);
                        setActiveDropdown(false);
                      }}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item">
              <Link
                href="/posts"
                className="nav-link"
                style={isActive('/posts') || isActive('/post/') ? { backgroundColor: 'var(--primary)', color: 'var(--accent)' } : undefined}
                onClick={() => setIsOpen(false)}
              >
                Kiến thức pháp luật
              </Link>
            </li>
            <li className="nav-item">
              <Link
                href="/contact"
                className="nav-link"
                style={isActive('/contact') ? { backgroundColor: 'var(--primary)', color: 'var(--accent)' } : undefined}
                onClick={() => setIsOpen(false)}
              >
                Liên hệ
              </Link>
            </li>
          </ul>

          {/* Search Box */}
          <form onSubmit={handleSearch} className="navbar-search" role="search">
            <input
              type="text"
              placeholder="Tìm kiếm bài viết..."
              aria-label="Tìm kiếm bài viết pháp luật"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              aria-label="Tìm kiếm"
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent)',
                cursor: 'pointer',
                padding: '2px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Search size={16} />
            </button>
          </form>
        </div>
      </nav>
    </div>
  );
}
