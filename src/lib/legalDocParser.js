import sanitizeHtml from 'sanitize-html';
import mammoth from 'mammoth';
import { marked } from 'marked';
import WordExtractor from 'word-extractor';
import { extractText } from 'unpdf';
import { getFileExtension } from './attachmentUtils';

const SANITIZE_OPTIONS = {
  allowedTags: [
    'h1', 'h2', 'h3', 'h4', 'p', 'br', 'hr',
    'strong', 'b', 'em', 'i', 'u', 's', 'sub', 'sup',
    'ul', 'ol', 'li', 'blockquote', 'pre', 'code',
    'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
    'a', 'img', 'span', 'div',
  ],
  allowedAttributes: {
    a: ['href', 'target', 'rel', 'title'],
    img: ['src', 'alt', 'title', 'width', 'height', 'style'],
    th: ['colspan', 'rowspan', 'style'],
    td: ['colspan', 'rowspan', 'style'],
    p: ['style'],
    h1: ['id', 'style'],
    h2: ['id', 'style'],
    h3: ['id', 'style'],
    h4: ['id', 'style'],
    span: ['style'],
  },
  allowedStyles: {
    '*': {
      color: [/^#[0-9a-fA-F]{3,6}$/, /^rgb\(/],
      'background-color': [/^#[0-9a-fA-F]{3,6}$/, /^rgb\(/],
      'text-align': [/^left$/, /^right$/, /^center$/, /^justify$/],
      'max-width': [/^\d+%$/, /^\d+px$/],
      height: [/^auto$/, /^\d+px$/],
    },
  },
  allowedSchemes: ['http', 'https', 'mailto', 'tel', 'data'],
  allowedSchemesByTag: {
    img: ['http', 'https', 'data'],
    a: ['http', 'https', 'mailto', 'tel'],
  },
  transformTags: {
    a: (tagName, attribs) => {
      const href = attribs.href || '#';
      const isExternal = href.startsWith('http://') || href.startsWith('https://');
      return {
        tagName: 'a',
        attribs: {
          ...attribs,
          href,
          ...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
        },
      };
    },
  },
};

export function sanitizeLegalHtml(html) {
  return sanitizeHtml(html || '', SANITIZE_OPTIONS);
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stripRtf(rtfText) {
  return rtfText
    .replace(/\\par[d]?/g, '\n')
    .replace(/\\line/g, '\n')
    .replace(/\\tab/g, ' ')
    .replace(/\\'([0-9a-fA-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/\{\\[^{}]*\}/g, '')
    .replace(/\\[a-zA-Z]+-?\d*\s?/g, '')
    .replace(/[{}]/g, '')
    .trim();
}

export function formatLegalTextToHtml(rawText) {
  const normalized = (rawText || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\u00a0/g, ' ');

  const blocks = normalized
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const htmlParts = [];

  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    for (const line of lines) {
      const escaped = escapeHtml(line);
      if (/^(PHẦN|CHƯƠNG)\s+[IVXLC0-9]+/i.test(line)) {
        htmlParts.push(`<h2>${escaped}</h2>`);
      } else if (/^(MỤC|Điều)\s+\d+[\.:]?\s*/i.test(line)) {
        htmlParts.push(`<h3>${escaped}</h3>`);
      } else if (/^([IVXLC]+|\d+)\.\s+[^\n]{3,90}$/.test(line) && !line.endsWith(';')) {
        htmlParts.push(`<h3>${escaped}</h3>`);
      } else if (/^[-•*]\s+/.test(line)) {
        htmlParts.push(`<p>• ${escapeHtml(line.replace(/^[-•*]\s+/, ''))}</p>`);
      } else {
        htmlParts.push(`<p>${escaped}</p>`);
      }
    }
  }

  return sanitizeLegalHtml(htmlParts.join('\n'));
}

export async function parseDocumentToHtml(buffer, filename) {
  const ext = getFileExtension(filename);

  if (ext === '.docx') {
    const result = await mammoth.convertToHtml(
      { buffer },
      {
        styleMap: [
          "p[style-name='Title'] => h1:fresh",
          "p[style-name='Subtitle'] => h2:fresh",
          "p[style-name='Heading 1'] => h1:fresh",
          "p[style-name='Heading 2'] => h2:fresh",
          "p[style-name='Heading 3'] => h3:fresh",
          "p[style-name='Quote'] => blockquote:fresh",
        ],
      }
    );
    return sanitizeLegalHtml(result.value);
  }

  if (ext === '.doc') {
    const extractor = new WordExtractor();
    const doc = await extractor.extract(buffer);
    const bodyText = doc.getBody() || '';
    if (!bodyText.trim()) {
      throw new Error('Không trích xuất được nội dung từ tệp .doc này.');
    }
    return formatLegalTextToHtml(bodyText);
  }

  if (ext === '.pdf') {
    const { text } = await extractText(new Uint8Array(buffer), { mergePages: true });
    if (!text || !text.trim()) {
      throw new Error(
        'Tệp PDF này là bản scan/hình ảnh không có lớp văn bản. Bạn vẫn có thể đính kèm trực tiếp file PDF này ở mục "Văn bản đính kèm" để người xem đọc và tải về.'
      );
    }
    return formatLegalTextToHtml(text);
  }

  if (ext === '.md' || ext === '.markdown') {
    const md = buffer.toString('utf8');
    const html = await marked.parse(md);
    return sanitizeLegalHtml(html);
  }

  if (ext === '.html' || ext === '.htm') {
    const html = buffer.toString('utf8');
    return sanitizeLegalHtml(html);
  }

  if (ext === '.rtf') {
    const raw = buffer.toString('utf8');
    return formatLegalTextToHtml(stripRtf(raw));
  }

  if (ext === '.txt') {
    const raw = buffer.toString('utf8');
    return formatLegalTextToHtml(raw);
  }

  throw new Error(
    `Định dạng ${ext || '(không rõ)'} chưa được hỗ trợ nhập vào trình soạn thảo. Hỗ trợ: .docx, .doc, .pdf, .txt, .md, .html, .rtf`
  );
}

function slugifyHeading(text, index) {
  const base = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/[^0-9a-z-\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return base ? `${base}-${index}` : `muc-${index}`;
}

export function prepareArticleContent(rawHtml) {
  const cleanHtml = sanitizeLegalHtml(rawHtml);
  const headings = [];
  let idx = 0;

  const htmlWithAnchors = cleanHtml.replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
    (fullMatch, tag, attrs, innerHtml) => {
      const plainText = innerHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (!plainText) return fullMatch;

      idx += 1;
      const id = slugifyHeading(plainText, idx);
      headings.push({
        id,
        text: plainText,
        level: tag.toLowerCase() === 'h2' ? 2 : 3,
      });

      const attrsWithoutId = attrs.replace(/\s+id=(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
      return `<${tag}${attrsWithoutId} id="${id}">${innerHtml}</${tag}>`;
    }
  );

  return { htmlWithAnchors, headings };
}
