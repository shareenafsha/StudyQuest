import pdfParse from "pdf-parse";

/**
 * Extract text from PDF buffer
 * @param {Buffer} fileBuffer - PDF file buffer
 * @returns {Promise<string>} - Extracted text
 */
export const extractPDFText = async (fileBuffer) => {
  try {
    const data = await pdfParse(fileBuffer);
    return data.text;
  } catch (error) {
    throw new Error(`Failed to extract PDF text: ${error.message}`);
  }
};

/**
 * Chunk text into smaller parts for better processing
 * @param {string} text - Full text
 * @param {number} chunkSize - Size of each chunk
 * @returns {string[]} - Array of text chunks
 */
export const chunkText = (text, chunkSize = 2000) => {
  const chunks = [];
  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push(text.substring(i, i + chunkSize));
  }
  return chunks;
};

/**
 * Clean and prepare text for question generation
 * @param {string} text - Raw text
 * @returns {string} - Cleaned text
 */
export const cleanText = (text) => {
  return text
    .replace(/\s+/g, " ") // Remove extra whitespace
    .replace(/[^\w\s.!?,;:()-]/g, "") // Remove special characters
    .trim()
    .substring(0, 5000); // Limit to 5000 characters
};
