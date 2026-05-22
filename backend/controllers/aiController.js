import Groq from "groq-sdk";
import { extractPDFText, cleanText } from "../utils/pdfParser.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const parseQuestionJSON = (text) => {
  const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  const start = cleaned.indexOf("[");
  const end = cleaned.lastIndexOf("]");
  const jsonText = start >= 0 && end > start ? cleaned.slice(start, end + 1) : cleaned;
  return JSON.parse(jsonText);
};

const normalizeQuestions = (questions) => {
  if (!Array.isArray(questions)) return [];

  return questions
    .map((question) => {
      const q = question?.q || question?.question || question?.text || "";
      const options = Array.isArray(question?.options) ? question.options.slice(0, 4) : [];
      const answer = Number.isInteger(question?.answer)
        ? question.answer
        : options.findIndex((option) => option === question?.answer || option === question?.correctAnswer);

      if (!q.trim() || options.length !== 4 || answer < 0 || answer > 3) return null;

      return {
        q,
        options,
        answer,
        explanation: question?.explanation || "Review the correct answer and revisit the concept.",
        difficulty: question?.difficulty || "medium",
      };
    })
    .filter(Boolean);
};

/**
 * Generate questions from topic
 */
export const generateQuestionsFromTopic = async (req, res) => {
  try {
    const { topic, numQuestions = 5 } = req.body;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Please provide a topic",
      });
    }

    const prompt = `Generate exactly ${numQuestions} multiple choice questions about "${topic}". 
Return ONLY valid JSON in this exact format (no markdown, no code blocks):
[{"q":"question text","options":["option A","option B","option C","option D"],"answer":0,"explanation":"explanation text"}]

Each question must have exactly 4 options. The answer field is the 0-based index of the correct option.
Make sure the JSON is valid and parseable.`;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: "You are an expert teacher. Generate high-quality multiple choice questions. Return ONLY valid JSON." },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const text = response.choices[0].message.content.trim();

    let parsed = [];
    try {
      parsed = normalizeQuestions(parseQuestionJSON(text));
    } catch {
      console.error("Failed to parse JSON response:", text);
      return res.status(500).json({
        success: false,
        message: "Failed to generate questions. Please try again.",
      });
    }

    // Validate parsed data
    if (parsed.length === 0) {
      return res.status(500).json({
        success: false,
        message: "Invalid response format",
      });
    }

    res.status(200).json({
      success: true,
      questions: parsed,
    });
  } catch (error) {
    console.error("Error generating questions:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Generate questions from PDF upload
 */
export const generateQuestionsFromPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file",
      });
    }

    // Check file type
    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({
        success: false,
        message: "Please upload a valid PDF file",
      });
    }

    // Check file size (10MB max)
    if (req.file.size > 10 * 1024 * 1024) {
      return res.status(400).json({
        success: false,
        message: "File size must be less than 10MB",
      });
    }

    // Extract text from PDF
    let extractedText;
    try {
      extractedText = await extractPDFText(req.file.buffer);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Failed to extract text from PDF",
      });
    }

    if (!extractedText || extractedText.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "No text found in PDF",
      });
    }

    // Clean and chunk text
    const cleanedText = cleanText(extractedText);
    const numQuestions = req.body.numQuestions || 5;

    const prompt = `Based on the following study material, generate exactly ${numQuestions} multiple choice questions.

Study Material:
${cleanedText}

Return ONLY valid JSON in this exact format (no markdown, no code blocks):
[{"q":"question text","options":["option A","option B","option C","option D"],"answer":0,"explanation":"explanation text"}]

Each question must have exactly 4 options. The answer field is the 0-based index of the correct option.
Make questions that test understanding of the key concepts in the material.
Make sure the JSON is valid and parseable.`;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: "You are an expert teacher. Generate high-quality multiple choice questions based on study material. Return ONLY valid JSON." },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const text = response.choices[0].message.content.trim();

    let parsed = [];
    try {
      parsed = normalizeQuestions(parseQuestionJSON(text));
    } catch {
      console.error("Failed to parse JSON response:", text);
      return res.status(500).json({
        success: false,
        message: "Failed to generate questions from PDF. Please try again.",
      });
    }

    // Validate parsed data
    if (parsed.length === 0) {
      return res.status(500).json({
        success: false,
        message: "Invalid response format",
      });
    }

    res.status(200).json({
      success: true,
      questions: parsed,
      source: "pdf",
    });
  } catch (error) {
    console.error("Error generating questions from PDF:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
