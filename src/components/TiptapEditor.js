'use client';

import { useEffect, useRef, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Underline } from '@tiptap/extension-underline';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import { Image } from '@tiptap/extension-image';
import { FileHandler } from '@tiptap/extension-file-handler';
import { TableKit } from '@tiptap/extension-table';
import { Link as TiptapLink } from '@tiptap/extension-link';
import { TextAlign } from '@tiptap/extension-text-align';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Palette,
  FileUp,
  Trash2,
  Quote,
  Table as TableIcon,
  Link2,
  Unlink,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  ImagePlus,
  Undo2,
  Redo2,
  Scale,
} from 'lucide-react';

const LEGAL_TEMPLATE_HTML = `
<h2>1. Căn cứ pháp lý</h2>
<ul>
  <li>Bộ luật / Luật ... số .../.../QH...;</li>
  <li>Nghị định số .../.../NĐ-CP quy định chi tiết ...;</li>
  <li>Thông tư số .../.../TT-... hướng dẫn thi hành ...</li>
</ul>
<h2>2. Nội dung phân tích &amp; Quy định chi tiết</h2>
<p>Trình bày quy định pháp luật hiện hành, điều kiện áp dụng và các trường hợp ngoại lệ cần lưu ý.</p>
<blockquote><strong>Trích dẫn điều luật:</strong> Ghi nhận nguyên văn điều, khoản liên quan để người đọc đối chiếu.</blockquote>
<h2>3. Hồ sơ &amp; Trình tự thực hiện</h2>
<ol>
  <li><strong>Bước 1:</strong> Chuẩn bị hồ sơ gồm ...</li>
  <li><strong>Bước 2:</strong> Nộp hồ sơ tại cơ quan có thẩm quyền ...</li>
  <li><strong>Bước 3:</strong> Nhận kết quả giải quyết trong thời hạn ... ngày làm việc.</li>
</ol>
<h2>4. Lưu ý thực tiễn từ Luật sư</h2>
<p>Tổng hợp các rủi ro thường gặp và khuyến nghị giải pháp bảo vệ quyền lợi hợp pháp.</p>
`.trim();

export default function TiptapEditor({ value, onChange }) {
  const docInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const lastEmittedHtmlRef = useRef(value || '');
  const [importing, setImporting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [editorNotice, setEditorNotice] = useState({ type: '', text: '' });

  const uploadAndInsertImage = async (currentEditor, file, pos = null) => {
    if (!currentEditor || !file) return;
    setUploadingImage(true);
    setEditorNotice({ type: '', text: '' });

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/admin/upload-image', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Không thể tải ảnh lên');
      }

      const chain = currentEditor.chain();
      if (typeof pos === 'number') {
        chain.insertContentAt(pos, { type: 'image', attrs: { src: data.url, alt: file.name || '' } });
      } else {
        chain.setImage({ src: data.url, alt: file.name || '' });
      }
      chain.focus().run();
    } catch (err) {
      setEditorNotice({ type: 'error', text: err.message || 'Lỗi xử lý ảnh' });
    } finally {
      setUploadingImage(false);
    }
  };

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: {
          keepMarks: true,
          keepAttributes: false,
        },
        orderedList: {
          keepMarks: true,
          keepAttributes: false,
        },
      }),
      Underline,
      TextStyle,
      Color,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      TiptapLink.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: 'noopener noreferrer',
          target: '_blank',
        },
      }),
      TableKit.configure({
        table: {
          resizable: true,
        },
      }),
      Image.configure({
        allowBase64: true,
        HTMLAttributes: {
          style: 'max-width: 100%; height: auto; border-radius: 6px; margin: 14px 0; display: block;',
        },
      }),
      FileHandler.configure({
        allowedMimeTypes: ['image/png', 'image/jpeg', 'image/gif', 'image/webp'],
        onDrop: (currentEditor, files, pos) => {
          files.forEach((file) => {
            uploadAndInsertImage(currentEditor, file, pos);
          });
        },
        onPaste: (currentEditor, files) => {
          files.forEach((file) => {
            uploadAndInsertImage(currentEditor, file);
          });
        },
      }),
    ],
    content: value || '',
    onUpdate: ({ editor: ed }) => {
      const html = ed.getHTML();
      lastEmittedHtmlRef.current = html;
      onChange(html);
    },
    immediatelyRender: false,
  });

  useEffect(() => {
    if (!editor) return;
    const incoming = value || '';
    if (incoming !== lastEmittedHtmlRef.current && incoming !== editor.getHTML()) {
      lastEmittedHtmlRef.current = incoming;
      editor.commands.setContent(incoming);
    }
  }, [value, editor]);

  if (!editor) {
    return (
      <div style={{ padding: '20px', border: '1px solid #e2e8f0', borderRadius: '4px', textAlign: 'center', color: '#64748b' }}>
        Đang tải trình soạn thảo...
      </div>
    );
  }

  const handleImportDocument = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setEditorNotice({ type: '', text: '' });

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/admin/import-document', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Không thể nhập nội dung từ tệp này');
      }

      lastEmittedHtmlRef.current = data.html;
      editor.commands.setContent(data.html);
      onChange(data.html);
      setEditorNotice({
        type: 'success',
        text: `Đã nhập và định dạng nội dung từ "${data.filename}" thành công.`,
      });
    } catch (err) {
      setEditorNotice({ type: 'error', text: err.message || 'Lỗi đọc tệp tài liệu' });
    } finally {
      setImporting(false);
      if (docInputRef.current) docInputRef.current.value = '';
    }
  };

  const handleImagePick = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadAndInsertImage(editor, file);
    }
    if (imageInputRef.current) imageInputRef.current.value = '';
  };

  const handleSetLink = () => {
    const prevUrl = editor.getAttributes('link').href || '';
    const url = window.prompt('Nhập đường dẫn liên kết (URL văn bản luật hoặc tham khảo):', prevUrl);
    if (url === null) return;
    if (url.trim() === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url.trim() }).run();
  };

  const handleInsertTemplate = () => {
    const currentText = editor.getText().trim();
    if (currentText && !window.confirm('Chèn khung bài viết pháp luật vào vị trí hiện tại?')) {
      return;
    }
    if (!currentText) {
      lastEmittedHtmlRef.current = LEGAL_TEMPLATE_HTML;
      editor.commands.setContent(LEGAL_TEMPLATE_HTML);
      onChange(LEGAL_TEMPLATE_HTML);
    } else {
      editor.chain().focus().insertContent(LEGAL_TEMPLATE_HTML).run();
    }
  };

  const btnStyle = (active = false) => ({
    padding: '6px',
    background: active ? '#e2e8f0' : 'none',
    border: '1px solid #cbd5e1',
    borderRadius: '4px',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--primary)',
  });

  return (
    <div style={{ border: '1px solid var(--border-color)', borderRadius: '4px', overflow: 'hidden', backgroundColor: '#fff' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', padding: '10px 14px', borderBottom: '1px solid var(--border-color)', backgroundColor: '#f8fafc', alignItems: 'center' }}>
        <button type="button" onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} style={btnStyle()} title="Hoàn tác (Undo)">
          <Undo2 size={15} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} style={btnStyle()} title="Làm lại (Redo)">
          <Redo2 size={15} />
        </button>

        <span style={{ width: '1px', height: '22px', backgroundColor: '#cbd5e1', margin: '0 2px' }} />

        {/* Headings */}
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} style={btnStyle(editor.isActive('heading', { level: 1 }))} title="Tiêu đề 1 (H1)">
          <Heading1 size={15} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} style={btnStyle(editor.isActive('heading', { level: 2 }))} title="Tiêu đề 2 (Chương/Phần - hiện trong Mục lục)">
          <Heading2 size={15} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} style={btnStyle(editor.isActive('heading', { level: 3 }))} title="Tiêu đề 3 (Điều/Mục - hiện trong Mục lục)">
          <Heading3 size={15} />
        </button>

        <span style={{ width: '1px', height: '22px', backgroundColor: '#cbd5e1', margin: '0 2px' }} />

        {/* Basic formatting */}
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} style={btnStyle(editor.isActive('bold'))} title="Chữ đậm">
          <Bold size={15} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} style={btnStyle(editor.isActive('italic'))} title="Chữ nghiêng">
          <Italic size={15} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} style={btnStyle(editor.isActive('underline'))} title="Gạch chân">
          <UnderlineIcon size={15} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} style={btnStyle(editor.isActive('blockquote'))} title="Trích dẫn điều luật">
          <Quote size={15} />
        </button>

        <span style={{ width: '1px', height: '22px', backgroundColor: '#cbd5e1', margin: '0 2px' }} />

        {/* Alignment */}
        <button type="button" onClick={() => editor.chain().focus().setTextAlign('left').run()} style={btnStyle(editor.isActive({ textAlign: 'left' }))} title="Căn trái">
          <AlignLeft size={15} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign('center').run()} style={btnStyle(editor.isActive({ textAlign: 'center' }))} title="Căn giữa">
          <AlignCenter size={15} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign('right').run()} style={btnStyle(editor.isActive({ textAlign: 'right' }))} title="Căn phải">
          <AlignRight size={15} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign('justify').run()} style={btnStyle(editor.isActive({ textAlign: 'justify' }))} title="Căn đều văn bản">
          <AlignJustify size={15} />
        </button>

        <span style={{ width: '1px', height: '22px', backgroundColor: '#cbd5e1', margin: '0 2px' }} />

        {/* Lists & Links */}
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} style={btnStyle(editor.isActive('bulletList'))} title="Danh sách dấu chấm">
          <List size={15} />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} style={btnStyle(editor.isActive('orderedList'))} title="Danh sách số">
          <ListOrdered size={15} />
        </button>
        <button type="button" onClick={handleSetLink} style={btnStyle(editor.isActive('link'))} title="Chèn/Sửa liên kết">
          <Link2 size={15} />
        </button>
        {editor.isActive('link') && (
          <button type="button" onClick={() => editor.chain().focus().unsetLink().run()} style={btnStyle()} title="Gỡ liên kết">
            <Unlink size={15} />
          </button>
        )}

        <span style={{ width: '1px', height: '22px', backgroundColor: '#cbd5e1', margin: '0 2px' }} />

        {/* Table & Image */}
        <button
          type="button"
          onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
          style={btnStyle(editor.isActive('table'))}
          title="Chèn bảng biểu (3x3)"
        >
          <TableIcon size={15} />
        </button>
        {editor.isActive('table') && (
          <>
            <button type="button" onClick={() => editor.chain().focus().addRowAfter().run()} style={{ ...btnStyle(), fontSize: '0.75rem', padding: '4px 7px' }} title="Thêm hàng">
              +Hàng
            </button>
            <button type="button" onClick={() => editor.chain().focus().addColumnAfter().run()} style={{ ...btnStyle(), fontSize: '0.75rem', padding: '4px 7px' }} title="Thêm cột">
              +Cột
            </button>
            <button type="button" onClick={() => editor.chain().focus().deleteTable().run()} style={{ ...btnStyle(), fontSize: '0.75rem', padding: '4px 7px', color: '#dc2626' }} title="Xóa bảng">
              Xóa bảng
            </button>
          </>
        )}

        <label
          htmlFor="tiptap-image-upload"
          style={{ ...btnStyle(), gap: '4px', padding: '5px 8px', fontSize: '0.8rem' }}
          title="Chèn ảnh minh họa (tự động nén WebP)"
        >
          <ImagePlus size={15} />
          <span>{uploadingImage ? 'Đang nén...' : 'Ảnh'}</span>
          <input
            ref={imageInputRef}
            id="tiptap-image-upload"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleImagePick}
            style={{ display: 'none' }}
          />
        </label>

        {/* Color & Clear */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', border: '1px solid #cbd5e1', borderRadius: '4px', padding: '3px 6px', backgroundColor: '#fff' }}>
          <Palette size={14} color="var(--text-muted)" />
          <input
            type="color"
            onChange={(e) => editor.chain().focus().setColor(e.target.value).run()}
            style={{ width: '18px', height: '18px', border: 'none', padding: 0, cursor: 'pointer', background: 'none' }}
            title="Màu chữ"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            editor.chain().focus().unsetAllMarks().run();
            editor.chain().focus().clearNodes().run();
          }}
          style={btnStyle()}
          title="Xóa định dạng"
        >
          <Trash2 size={15} />
        </button>

        <span style={{ width: '1px', height: '22px', backgroundColor: '#cbd5e1', margin: '0 2px' }} />

        {/* Legal Template */}
        <button
          type="button"
          onClick={handleInsertTemplate}
          style={{ ...btnStyle(), padding: '5px 10px', fontSize: '0.8rem', gap: '5px', backgroundColor: '#fff' }}
          title="Chèn bố cục chuẩn bài viết pháp luật"
        >
          <Scale size={14} color="var(--accent)" />
          <span>Mẫu bài luật</span>
        </button>

        {/* Multi-format Import */}
        <label
          htmlFor="import-doc-input"
          style={{
            padding: '5px 10px',
            fontSize: '0.82rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            border: '1px solid var(--secondary)',
            cursor: importing ? 'wait' : 'pointer',
            backgroundColor: '#fff',
            color: 'var(--secondary)',
            fontWeight: 600,
            borderRadius: '4px',
          }}
          title="Nhập nội dung từ .docx, .doc, .pdf, .txt, .md, .html, .rtf"
        >
          <FileUp size={15} />
          <span>{importing ? 'Đang xử lý...' : 'Nhập file (.docx, .doc, .pdf, .txt, .md)'}</span>
          <input
            ref={docInputRef}
            type="file"
            id="import-doc-input"
            accept=".docx,.doc,.pdf,.txt,.md,.markdown,.html,.htm,.rtf"
            onChange={handleImportDocument}
            disabled={importing}
            style={{ display: 'none' }}
          />
        </label>
      </div>

      {editorNotice.text && (
        <div
          style={{
            padding: '8px 14px',
            fontSize: '0.85rem',
            borderBottom: '1px solid var(--border-color)',
            backgroundColor: editorNotice.type === 'error' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(34, 197, 94, 0.08)',
            color: editorNotice.type === 'error' ? '#991b1b' : '#166534',
          }}
        >
          {editorNotice.text}
        </div>
      )}

      {/* Editor Content Area */}
      <div style={{ padding: '20px', minHeight: '360px', outline: 'none' }} className="tiptap-editor-content">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
