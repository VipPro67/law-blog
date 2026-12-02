'use client';

import { Paperclip, Trash2, FileText } from 'lucide-react';
import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  MAX_ATTACHMENTS_PER_POST,
  formatFileSize,
  getAttachmentBadge,
  validateAttachmentFile,
} from '@/lib/attachmentUtils';

export default function PostAttachmentManager({
  existingAttachments = [],
  onRemoveExisting,
  newFiles = [],
  onAddFiles,
  onRemoveNew,
  onError,
}) {
  const totalCount = existingAttachments.length + newFiles.length;

  const handleFileSelect = (e) => {
    const selected = Array.from(e.target.files || []);
    e.target.value = '';
    if (selected.length === 0) return;

    if (totalCount + selected.length > MAX_ATTACHMENTS_PER_POST) {
      onError?.(`Mỗi bài viết chỉ đính kèm tối đa ${MAX_ATTACHMENTS_PER_POST} tệp văn bản.`);
      return;
    }

    const validFiles = [];
    for (const file of selected) {
      try {
        validateAttachmentFile(file);
        validFiles.push(file);
      } catch (err) {
        onError?.(err.message);
        return;
      }
    }

    onError?.('');
    onAddFiles(validFiles);
  };

  return (
    <div className="form-group">
      <label className="form-label">
        Văn bản / Biểu mẫu đính kèm (Không bắt buộc - tối đa {MAX_ATTACHMENTS_PER_POST} tệp, 10MB/tệp)
      </label>
      <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
        Hỗ trợ nhiều định dạng văn bản luật: PDF (xem trực tiếp &amp; tải về), Word (.docx, .doc), Excel (.xlsx, .xls), .txt, .rtf.
      </p>

      {(existingAttachments.length > 0 || newFiles.length > 0) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '12px' }}>
          {existingAttachments.map((att) => {
            const badge = getAttachmentBadge(att.filename);
            return (
              <div
                key={att.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  backgroundColor: '#f8fafc',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <span style={{ backgroundColor: badge.bg, color: badge.color, fontWeight: 700, fontSize: '0.72rem', padding: '3px 7px', borderRadius: '4px', flexShrink: 0 }}>
                    {badge.label}
                  </span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {att.filename}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', flexShrink: 0 }}>
                    ({formatFileSize(att.size)})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveExisting?.(att.id)}
                  style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', flexShrink: 0 }}
                  title="Gỡ tệp đính kèm"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })}

          {newFiles.map((file, idx) => {
            const badge = getAttachmentBadge(file.name);
            return (
              <div
                key={`${file.name}-${idx}`}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  border: '1px solid var(--accent)',
                  borderRadius: '6px',
                  backgroundColor: 'rgba(212, 175, 55, 0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <span style={{ backgroundColor: badge.bg, color: badge.color, fontWeight: 700, fontSize: '0.72rem', padding: '3px 7px', borderRadius: '4px', flexShrink: 0 }}>
                    {badge.label}
                  </span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {file.name}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', flexShrink: 0 }}>
                    ({formatFileSize(file.size)} · mới)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveNew?.(idx)}
                  style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', flexShrink: 0 }}
                  title="Hủy chọn tệp này"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {totalCount < MAX_ATTACHMENTS_PER_POST && (
        <label
          htmlFor="post-attachments-input"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 16px',
            borderRadius: '4px',
            border: '1px dashed var(--secondary)',
            backgroundColor: 'rgba(var(--primary-rgb), 0.03)',
            color: 'var(--secondary)',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: 600,
          }}
        >
          <Paperclip size={16} />
          <FileText size={16} />
          <span>Chọn văn bản / biểu mẫu đính kèm ({totalCount}/{MAX_ATTACHMENTS_PER_POST})</span>
          <input
            id="post-attachments-input"
            type="file"
            multiple
            accept={ALLOWED_ATTACHMENT_EXTENSIONS.join(',')}
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />
        </label>
      )}
    </div>
  );
}
