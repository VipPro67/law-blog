'use client';

import { useEffect, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Underline } from '@tiptap/extension-underline';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import { Image } from '@tiptap/extension-image';
import { FileHandler } from '@tiptap/extension-file-handler';
import mammoth from 'mammoth';
import { Bold, Italic, Underline as UnderlineIcon, Heading1, Heading2, Heading3, List, ListOrdered, Palette, FileUp, Trash2 } from 'lucide-react';

export default function TiptapEditor({ value, onChange }) {
  const fileInputRef = useRef(null);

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
      Image.configure({
        allowBase64: true,
        HTMLAttributes: {
          style: 'max-width: 100%; height: auto; border-radius: 4px; margin: 10px 0; display: block;',
        },
      }),
      FileHandler.configure({
        allowedMimeTypes: ['image/png', 'image/jpeg', 'image/gif', 'image/webp'],
        onDrop: (currentEditor, files, pos) => {
          files.forEach((file) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
              currentEditor
                .chain()
                .insertContentAt(pos, {
                  type: 'image',
                  attrs: { src: reader.result },
                })
                .focus()
                .run();
            };
          });
        },
        onPaste: (currentEditor, files) => {
          files.forEach((file) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
              currentEditor
                .chain()
                .insertContentAt(currentEditor.state.selection.anchor, {
                  type: 'image',
                  attrs: { src: reader.result },
                })
                .focus()
                .run();
            };
          });
        },
      }),
    ],
    content: value || '',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    immediatelyRender: false,
  });

  // Sync content when value updates externally (e.g., loaded dynamically)
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || '');
    }
  }, [value, editor]);

  if (!editor) {
    return <div style={{ padding: '20px', border: '1px solid #e2e8f0', borderRadius: '4px', textAlign: 'center', color: '#64748b' }}>Đang tải trình soạn thảo...</div>;
  }

  const handleImportDocx = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const arrayBuffer = event.target?.result;
        if (!arrayBuffer) return;

        // Parse docx to HTML using Mammoth
        const result = await mammoth.convertToHtml({ arrayBuffer });
        const html = result.value;

        // Load content into editor
        editor.commands.setContent(html);
        onChange(html);
        
        // Reset file input
        if (fileInputRef.current) fileInputRef.current.value = '';
      } catch (err) {
        alert('Lỗi khi đọc file Word: ' + err.message);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div style={{ border: '1px solid var(--border-color)', borderRadius: '4px', overflow: 'hidden', backgroundColor: '#fff' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '10px 15px', borderBottom: '1px solid var(--border-color)', backgroundColor: '#f8fafc', alignItems: 'center' }}>
        
        {/* Headings */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          style={{ padding: '6px', background: editor.isActive('heading', { level: 1 }) ? '#e2e8f0' : 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Tiêu đề 1"
        >
          <Heading1 size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          style={{ padding: '6px', background: editor.isActive('heading', { level: 2 }) ? '#e2e8f0' : 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Tiêu đề 2"
        >
          <Heading2 size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          style={{ padding: '6px', background: editor.isActive('heading', { level: 3 }) ? '#e2e8f0' : 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Tiêu đề 3"
        >
          <Heading3 size={16} />
        </button>

        <span style={{ width: '1px', height: '24px', backgroundColor: '#cbd5e1', margin: '0 4px' }} />

        {/* Basic formatting */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          style={{ padding: '6px', background: editor.isActive('bold') ? '#e2e8f0' : 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Chữ đậm"
        >
          <Bold size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          style={{ padding: '6px', background: editor.isActive('italic') ? '#e2e8f0' : 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Chữ nghiêng"
        >
          <Italic size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          style={{ padding: '6px', background: editor.isActive('underline') ? '#e2e8f0' : 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Gạch chân"
        >
          <UnderlineIcon size={16} />
        </button>

        <span style={{ width: '1px', height: '24px', backgroundColor: '#cbd5e1', margin: '0 4px' }} />

        {/* Lists */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          style={{ padding: '6px', background: editor.isActive('bulletList') ? '#e2e8f0' : 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Danh sách dấu chấm"
        >
          <List size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          style={{ padding: '6px', background: editor.isActive('orderedList') ? '#e2e8f0' : 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Danh sách số"
        >
          <ListOrdered size={16} />
        </button>

        <span style={{ width: '1px', height: '24px', backgroundColor: '#cbd5e1', margin: '0 4px' }} />

        {/* Colors */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', border: '1px solid #cbd5e1', borderRadius: '4px', padding: '3px 6px', backgroundColor: '#fff' }}>
          <Palette size={14} color="var(--text-muted)" />
          <input
            type="color"
            onChange={(e) => editor.chain().focus().setColor(e.target.value).run()}
            style={{ width: '20px', height: '20px', border: 'none', padding: 0, cursor: 'pointer', background: 'none' }}
            title="Màu chữ"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            editor.chain().focus().unsetAllMarks().run();
            editor.chain().focus().clearNodes().run();
          }}
          style={{ padding: '6px', background: 'none', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          title="Xóa định dạng"
        >
          <Trash2 size={16} />
        </button>

        <span style={{ width: '1px', height: '24px', backgroundColor: '#cbd5e1', margin: '0 4px' }} />

        {/* Word Import */}
        <label 
          htmlFor="import-word-input" 
          className="btn btn-outline" 
          style={{ padding: '6px 12px', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '6px', border: '1px solid #cbd5e1', cursor: 'pointer', backgroundColor: '#fff', borderRadius: '4px' }}
          title="Nhập tài liệu Word (.docx)"
        >
          <FileUp size={16} color="var(--secondary)" />
          <span>Nhập từ Word (.docx)</span>
          <input
            ref={fileInputRef}
            type="file"
            id="import-word-input"
            accept=".docx"
            onChange={handleImportDocx}
            style={{ display: 'none' }}
          />
        </label>
      </div>

      {/* Editor Content Area */}
      <div style={{ padding: '20px', minHeight: '350px', outline: 'none' }} className="tiptap-editor-content">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
