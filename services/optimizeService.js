import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const optimizeResume = async (resumeText) => {
  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL,
  });

  const prompt = `
You are an expert ATS resume optimizer.

Improve the resume by:
- Fixing grammar mistakes
- Improving impact of bullet points
- Adding measurable outcomes if possible
- Improving technical keyword usage
- Fixing spacing and formatting
- Ensuring clean professional structure
- Removing unnecessary whitespace
- Fixing link formatting (no broken spaces)

Do NOT invent fake experience.
Return ONLY the improved resume in clean plain text format.
No explanation.
No markdown.
  
Resume:
${resumeText}
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

export default optimizeResume;
