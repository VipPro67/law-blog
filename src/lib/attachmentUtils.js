export const MAX_ATTACHMENT_SIZE = 10 * 1024 * 1024; // 10MB
export const MAX_ATTACHMENTS_PER_POST = 5;

export const ALLOWED_ATTACHMENT_EXTENSIONS = [
  '.pdf',
  '.docx',
  '.doc',
  '.xlsx',
  '.xls',
  '.txt',
  '.rtf',
];

export const MIME_BY_EXTENSION = {
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.doc': 'application/msword',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.xls': 'application/vnd.ms-excel',
  '.txt': 'text/plain; charset=utf-8',
  '.rtf': 'application/rtf',
};

export function getFileExtension(filename = '') {
  const idx = filename.lastIndexOf('.');
  return idx >= 0 ? filename.slice(idx).toLowerCase() : '';
}

export function getAttachmentBadge(filename = '') {
  const ext = getFileExtension(filename);
  switch (ext) {
    case '.pdf':
      return { label: 'PDF', bg: '#fee2e2', color: '#991b1b' };
    case '.docx':
    case '.doc':
      return { label: ext.slice(1).toUpperCase(), bg: '#dbeafe', color: '#1e40af' };
    case '.xlsx':
    case '.xls':
      return { label: ext.slice(1).toUpperCase(), bg: '#dcfce7', color: '#166534' };
    default:
      return { label: ext ? ext.slice(1).toUpperCase() : 'FILE', bg: '#f1f5f9', color: '#334155' };
  }
}

export function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function sanitizeFilename(filename = 'van-ban-luat') {
  const cleaned = filename.replace(/[\\/:*?"<>|\r\n]+/g, '_').trim();
  return cleaned || 'van-ban-luat';
}

export function validateAttachmentFile(file) {
  if (!file || typeof file.name !== 'string') {
    throw new Error('Tệp đính kèm không hợp lệ.');
  }

  const ext = getFileExtension(file.name);
  if (!ALLOWED_ATTACHMENT_EXTENSIONS.includes(ext)) {
    throw new Error(
      `Định dạng ${ext || '(không rõ)'} chưa được hỗ trợ. Chỉ nhận: ${ALLOWED_ATTACHMENT_EXTENSIONS.join(', ')}`
    );
  }

  if (file.size <= 0) {
    throw new Error(`Tệp "${file.name}" bị rỗng.`);
  }

  if (file.size > MAX_ATTACHMENT_SIZE) {
    throw new Error(`Tệp "${file.name}" vượt quá giới hạn 10MB.`);
  }

  return ext;
}
