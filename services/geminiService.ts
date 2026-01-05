
import { GoogleGenAI, Type } from "@google/genai";

// Initializing the Gemini API client with the required named parameter and environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeBulletPoint = async (bullet: string, context: string): Promise<string> => {
  // Using gemini-3-flash-preview for basic text transformation tasks.
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `As an expert resume writer, rewrite this bullet point to be more impact-oriented and professional for a ${context} role. Use strong action verbs and include metrics if possible: "${bullet}"`,
  });
  // Accessing text content via the .text property as per the latest SDK requirements.
  return response.text?.trim() || bullet;
};

export const analyzeATS = async (resumeData: any, jobDescription: string) => {
  // Using gemini-3-pro-preview for complex reasoning tasks like ATS matching and extracting structured JSON.
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Act as a top-tier Applicant Tracking System (ATS). Analyze the following resume against the job description.
    
    Resume Data: ${JSON.stringify(resumeData)}
    Job Description: ${jobDescription}
    
    Return a detailed JSON analysis.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.INTEGER, description: "A score from 0-100" },
          matchedKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific advice to improve the score" }
        },
        required: ["score", "matchedKeywords", "missingKeywords", "suggestions"]
      }
    }
  });

  try {
    // Accessing the generated text output via the .text property before parsing.
    const jsonStr = response.text || '{}';
    return JSON.parse(jsonStr);
  } catch {
    return null;
  }
};

export const universityTailoring = async (resumeData: any, universityName: string): Promise<string> => {
  // Using gemini-3-pro-preview for sophisticated analysis of academic rigor and institutional values.
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Analyze this resume data and suggest specific improvements to make it competitive for an application to ${universityName}. Focus on academic rigor, research potential, and institutional values. Resume Data: ${JSON.stringify(resumeData)}`,
  });
  // Returns the extracted string output from the .text property.
  return response.text || "No suggestions at this time.";
};
