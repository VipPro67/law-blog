'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Search } from 'lucide-react';

export default function Navbar({ categories }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/posts?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push(`/posts`);
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Header Top */}
      <div className="header-top">
        <div className="container">
          <ul className="header-info-list">
            <li className="header-info-item">
              <MapPin size={14} />
              <span>Tầng 5, Tòa nhà Ngọc An, 123 Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh</span>
            </li>
            <li className="header-info-item">
              <Mail size={14} />
              <span>contact@luatngocan.example.com</span>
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
            <div className="brand-logo">NA</div>
            <div className="brand-text">
              <h1>LUẬT NGỌC AN</h1>
              <p>Điểm tựa pháp lý vững chắc</p>
            </div>
          </Link>
          <div className="hotline-banner">
            <div className="hotline-icon">
              <Phone size={20} />
            </div>
            <div className="hotline-numbers">
              <span className="hotline-label">Hotline 24/7</span>
              <span className="hotline-val">0909 123 456</span>
              <span className="hotline-val">0908 765 432</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="navbar-section">
        <div className="container navbar-container">
          <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <ul className={`nav-menu ${isOpen ? 'open' : ''}`}>
            <li className="nav-item">
              <Link href="/" className="nav-link" onClick={() => setIsOpen(false)}>Trang chủ</Link>
            </li>
            <li className="nav-item">
              <Link href="/about" className="nav-link" onClick={() => setIsOpen(false)}>Giới thiệu</Link>
            </li>
            <li className={`nav-item ${activeDropdown ? 'active' : ''}`}>
              <a href="#" className="nav-link" onClick={(e) => {
                e.preventDefault();
                setActiveDropdown(!activeDropdown);
              }}>
                Dịch vụ luật sư <ChevronDown size={14} style={{ marginLeft: 4 }} />
              </a>
              <ul className="dropdown-menu">
                {categories.map((cat) => (
                  <li key={cat.id} className="dropdown-item">
                    <Link href={`/category/${cat.slug}`} onClick={() => {
                      setIsOpen(false);
                      setActiveDropdown(false);
                    }}>
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item">
              <Link href="/posts" className="nav-link" onClick={() => setIsOpen(false)}>Tin tức & Văn bản</Link>
            </li>
            <li className="nav-item">
              <Link href="/contact" className="nav-link" onClick={() => setIsOpen(false)}>Liên hệ</Link>
            </li>
          </ul>

          {/* Search Box */}
          <form onSubmit={handleSearch} style={{ display: 'flex', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '4px', padding: '2px 8px', border: '1px solid rgba(255,255,255,0.2)', marginLeft: '15px' }}>
            <input
              type="text"
              placeholder="Tìm kiếm bài viết..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ background: 'none', border: 'none', color: '#fff', outline: 'none', fontSize: '0.85rem', padding: '4px', width: '150px' }}
            />
            <button type="submit" style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', padding: '2px', display: 'flex', alignItems: 'center' }}>
              <Search size={16} />
            </button>
          </form>
        </div>
      </nav>
    </>
  );
}
