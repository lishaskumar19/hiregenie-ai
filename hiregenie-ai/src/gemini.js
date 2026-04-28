import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("YOUR_API_KEY");

export async function analyzeResume() {
  const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });

  const prompt =
    "Analyze this resume for ATS score and suggest improvements for a frontend developer role.";

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}