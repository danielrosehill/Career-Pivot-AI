
import { GoogleGenAI, Type } from "@google/genai";
import type { JobSuggestion } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const jobSuggestionSchema = {
  type: Type.OBJECT,
  properties: {
    jobTitle: { type: Type.STRING, description: "A potential job title for the user." },
    salaryRange: { type: Type.STRING, description: "Estimated salary range for this role, contextualized by location if possible." },
    demand: { type: Type.STRING, description: "A brief analysis of the job market demand for this role in the user's likely region." },
    whoHires: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Examples of companies or industries that hire for this role." },
    analysis: { type: Type.STRING, description: "A compelling paragraph explaining why this could be a great career move for the user based on their resume." },
    knowledgeGaps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific skills or knowledge areas the user might need to develop for this role." },
    keywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of keywords to use when searching for job postings for this role." },
    certifications: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Relevant certifications that would strengthen the user's profile for this role." },
  },
  required: ['jobTitle', 'salaryRange', 'demand', 'whoHires', 'analysis', 'knowledgeGaps', 'keywords', 'certifications']
};

export async function generateJobSuggestions(resumeText: string): Promise<JobSuggestion[]> {
  const prompt = `
    Based on the following resume, please generate 5 diverse and insightful job suggestions. 
    The suggestions should cover a range of possibilities:
    1. A direct application of the user's current skills.
    2. A "slight pivot" into a related field.
    3. A more ambitious "big pivot" into a new area that builds on their core strengths.
    4. An emerging or unconventional role they might not have considered.
    5. A role that aligns with a potential passion inferred from their experience (e.g., teaching, research, creative work).

    Infer the user's location from the resume if possible to contextualize salary and demand.
    For each suggestion, provide a detailed analysis following the specified JSON schema.
    Ensure the analysis is encouraging, insightful, and actionable.

    Resume:
    ---
    ${resumeText}
    ---
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: jobSuggestionSchema,
        },
        temperature: 0.8,
        topP: 0.95,
      },
    });

    const jsonText = response.text.trim();
    const suggestions = JSON.parse(jsonText);
    
    // Basic validation
    if (Array.isArray(suggestions) && suggestions.every(s => s.jobTitle)) {
        return suggestions as JobSuggestion[];
    } else {
        console.error("Parsed response is not a valid JobSuggestion array:", suggestions);
        return [];
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate job suggestions from Gemini API.");
  }
}
