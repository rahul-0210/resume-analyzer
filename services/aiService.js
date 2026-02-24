import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const analyzeResume = async (resumeText) => {
  const prompt = `
You are a professional ATS resume evaluator.

Analyze the resume below and return JSON with:
- score (0-100)
- strengths (array)
- weaknesses (array)
- missing_skills (array)
- suggestions (array)

Resume:
${resumeText}
`;

  // const openai = new OpenAI({
  //   apiKey: process.env.OPENAI_API_KEY,
  // });
  // const response = await openai.chat.completions.create({
  //     model: "gpt-4o-mini",
  //     messages: [
  //         { role: "system", content: "You are an expert resume reviewer." },
  //         { role: "user", content: prompt },
  //     ],
  //     temperature: 0.3,
  // });

  // const content = response.choices[0].message.content;

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  const content = text.match(/\{[\s\S]*\}/)[0];

  return JSON.parse(content);
};

export default analyzeResume;
