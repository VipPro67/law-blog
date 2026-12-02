'use client';

import { useState } from 'react';
import { Download, Eye, EyeOff, FileText } from 'lucide-react';
import { formatFileSize, getAttachmentBadge } from '@/lib/attachmentUtils';

export default function PostAttachmentsViewer({ attachments = [] }) {
  const [previewId, setPreviewId] = useState(null);

  if (!attachments || attachments.length === 0) {
    return null;
  }

  return (
    <section className="attachments-box no-print" aria-label="Văn bản và biểu mẫu đính kèm">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <FileText size={20} color="var(--accent)" />
        <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--primary)' }}>
          Văn Bản Pháp Luật &amp; Biểu Mẫu Đính Kèm ({attachments.length})
        </h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {attachments.map((att) => {
          const badge = getAttachmentBadge(att.filename);
          const isPdf = att.mimeType === 'application/pdf' || att.filename.toLowerCase().endsWith('.pdf');
          const isPreviewing = previewId === att.id;

          return (
            <div key={att.id} className="attachment-item-wrap">
              <div className="attachment-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <span
                    style={{
                      backgroundColor: badge.bg,
                      color: badge.color,
                      fontWeight: 700,
                      fontSize: '0.72rem',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      flexShrink: 0,
                    }}
                  >
                    {badge.label}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.93rem', color: 'var(--primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {att.filename}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Dung lượng: {formatFileSize(att.size)}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0, flexWrap: 'wrap' }}>
                  {isPdf && (
                    <button
                      type="button"
                      className="btn-share-link"
                      onClick={() => setPreviewId(isPreviewing ? null : att.id)}
                    >
                      {isPreviewing ? <EyeOff size={14} /> : <Eye size={14} />}
                      <span>{isPreviewing ? 'Đóng xem trước' : 'Xem trực tiếp'}</span>
                    </button>
                  )}
                  <a
                    href={`/api/attachments/${att.id}?download=1`}
                    className="btn btn-primary"
                    style={{ padding: '7px 14px', fontSize: '0.84rem' }}
                  >
                    <Download size={14} /> Tải về
                  </a>
                </div>
              </div>

              {isPdf && isPreviewing && (
                <div className="pdf-preview-frame">
                  <iframe
                    src={`/api/attachments/${att.id}`}
                    title={`Xem trước ${att.filename}`}
                    style={{ width: '100%', height: '560px', border: 'none', display: 'block' }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
