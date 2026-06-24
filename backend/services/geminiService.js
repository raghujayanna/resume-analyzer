const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-1.0';
const GEMINI_HOST = process.env.GEMINI_HOST || 'https://generativelanguage.googleapis.com';

const analysisPrompt = (resumeText) => `Analyze the following resume text and return valid JSON only with the exact keys: score, strengths, weaknesses, improvements, recommendedRoles.

Evaluate:
- Skills
- Projects
- Education
- Experience
- ATS Friendliness

Resume text:
${resumeText}

Required JSON format only:
{
  "score": 0,
  "strengths": [],
  "weaknesses": [],
  "improvements": [],
  "recommendedRoles": []
}

Provide only valid JSON in the response.`;

exports.analyzeResumeText = async (resumeText) => {
  const prompt = analysisPrompt(resumeText);
  const url = `${GEMINI_HOST}/v1beta2/models/${encodeURIComponent(GEMINI_MODEL)}:generateText?key=${encodeURIComponent(GEMINI_API_KEY)}`;

  const payload = {
    prompt: {
      text: prompt,
    },
    temperature: 0.2,
    maxOutputTokens: 512,
  };

  const response = await axios.post(url, payload, {
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const rawText = response.data?.candidates?.[0]?.output || response.data?.content || '';
  let analysis = {
    score: 0,
    strengths: [],
    weaknesses: [],
    improvements: [],
    recommendedRoles: [],
  };

  try {
    const jsonText = rawText.trim().replace(/^[^\{]*\{/, '{').replace(/\}[^\}]*$/, '}');
    analysis = JSON.parse(jsonText);
  } catch (parseError) {
    console.warn('Gemini response parse warning:', parseError.message);
    analysis = { ...analysis, rawResponse: rawText };
  }

  return analysis;
};
