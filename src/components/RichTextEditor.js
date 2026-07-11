'use client';

import { useEffect, useRef } from 'react';
import { Bold, Italic, Link, Image, Palette, Type } from 'lucide-react';

export default function RichTextEditor({ value, onChange }) {
  const editorRef = useRef(null);
  const isInitialized = useRef(false);

  useEffect(() => {
    if (editorRef.current && !isInitialized.current) {
      editorRef.current.innerHTML = value || '';
      isInitialized.current = true;
    }
  }, [value]);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const executeCommand = (command, val = null) => {
    document.execCommand(command, false, val);
    handleInput();
  };

  const handleAddLink = () => {
    const url = prompt('Nhập đường dẫn URL:');
    if (url) {
      executeCommand('createLink', url);
    }
  };

  const handleAddImage = () => {
    const url = prompt('Nhập đường dẫn ảnh URL (ví dụ: https://example.com/image.jpg):');
    if (url) {
      executeCommand('insertImage', url);
    }
  };

  return (
    <div style={{ border: '1px solid var(--border-color)', borderRadius: '4px', overflow: 'hidden', backgroundColor: '#fff' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '10px 15px', borderBottom: '1px solid var(--border-color)', backgroundColor: '#f8fafc', alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => executeCommand('bold')}
          style={{ padding: '6px', background: 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Chữ đậm"
        >
          <Bold size={16} />
        </button>
        <button
          type="button"
          onClick={() => executeCommand('italic')}
          style={{ padding: '6px', background: 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Chữ nghiêng"
        >
          <Italic size={16} />
        </button>
        
        {/* Font Size Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', border: '1px solid #cbd5e1', borderRadius: '4px', padding: '3px 6px', backgroundColor: '#fff' }}>
          <Type size={14} color="var(--text-muted)" />
          <select
            onChange={(e) => executeCommand('fontSize', e.target.value)}
            defaultValue="3"
            style={{ border: 'none', background: 'none', outline: 'none', fontSize: '0.85rem', cursor: 'pointer' }}
            title="Cỡ chữ"
          >
            <option value="1">Rất nhỏ</option>
            <option value="2">Nhỏ</option>
            <option value="3">Trung bình</option>
            <option value="4">Lớn</option>
            <option value="5">Rất lớn</option>
            <option value="6">Cực lớn</option>
            <option value="7">Khổng lồ</option>
          </select>
        </div>

        {/* Font Color Picker */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', border: '1px solid #cbd5e1', borderRadius: '4px', padding: '3px 6px', backgroundColor: '#fff', position: 'relative' }}>
          <Palette size={14} color="var(--text-muted)" />
          <input
            type="color"
            onChange={(e) => executeCommand('foreColor', e.target.value)}
            style={{ width: '20px', height: '20px', border: 'none', padding: 0, cursor: 'pointer', background: 'none' }}
            title="Màu chữ"
          />
        </div>

        <button
          type="button"
          onClick={handleAddLink}
          style={{ padding: '6px', background: 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Chèn Link"
        >
          <Link size={16} />
        </button>
        <button
          type="button"
          onClick={handleAddImage}
          style={{ padding: '6px', background: 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Chèn Ảnh"
        >
          <Image size={16} />
        </button>
      </div>

      {/* Editor Body */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        style={{ minHeight: '350px', padding: '20px', outline: 'none', overflowY: 'auto', fontSize: '1rem', lineHeight: 1.6 }}
        placeholder="Nhập nội dung chi tiết bài viết tại đây..."
      ></div>
    </div>
  );
}
