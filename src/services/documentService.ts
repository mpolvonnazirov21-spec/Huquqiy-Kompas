import * as pdfjs from 'pdfjs-dist';
import * as mammoth from 'mammoth';

// Configure PDF.js worker
// In a standard Vite setup, we can import the worker as a URL
// But for simplicity in this environment, we'll try to use the CDN worker if needed
// or just hope the library handles it. Actually, for pdfjs-dist 4+, we need to set the workerSrc.
pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

export interface DocumentContent {
  text: string;
  metadata: {
    name: string;
    size: number;
    type: string;
    pageCount?: number;
  };
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB limit

/**
 * Loads and extracts text from PDF or DOCX files.
 */
export async function loadDocument(file: File): Promise<DocumentContent> {
  // 1. Basic validation
  if (!file) {
    throw new Error('Файл не выбран.');
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error(`Файл слишком велик. Максимальный размер: ${MAX_FILE_SIZE / (1024 * 1024)}МБ.`);
  }

  const extension = file.name.split('.').pop()?.toLowerCase();

  try {
    if (extension === 'pdf') {
      return await parsePDF(file);
    } else if (extension === 'docx') {
      return await parseDOCX(file);
    } else {
      throw new Error('Неподдерживаемый формат файла. Пожалуйста, используйте .pdf или .docx.');
    }
  } catch (error: any) {
    console.error(`Ошибка при обработке файла ${file.name}:`, error);
    throw new Error(`Не удалось прочитать файл: ${error.message}`);
  }
}

/**
 * Extracts text from a PDF file using PDF.js
 */
async function parsePDF(file: File): Promise<DocumentContent> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;
  
  let fullText = '';
  const numPages = pdf.numPages;

  for (let i = 1; i <= numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item: any) => item.str)
      .join(' ');
    
    if (pageText.trim()) {
      fullText += `--- Страница ${i} ---\n${pageText}\n\n`;
    }
  }

  if (!fullText.trim()) {
    throw new Error('Документ PDF пуст или не содержит извлекаемого текста (возможно, это отсканированное изображение без OCR).');
  }

  return {
    text: fullText.trim(),
    metadata: {
      name: file.name,
      size: file.size,
      type: 'application/pdf',
      pageCount: numPages
    }
  };
}

/**
 * Extracts text from a DOCX file using Mammoth.js
 */
async function parseDOCX(file: File): Promise<DocumentContent> {
  const arrayBuffer = await file.arrayBuffer();
  
  // Extract raw text from DOCX
  const result = await mammoth.extractRawText({ arrayBuffer });
  
  if (!result.value.trim()) {
    throw new Error('Документ DOCX пуст или не содержит извлекаемого текста.');
  }

  if (result.messages.length > 0) {
    result.messages.forEach(msg => console.warn('Mammoth warning:', msg.message));
  }

  return {
    text: result.value.trim(),
    metadata: {
      name: file.name,
      size: file.size,
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    }
  };
}
