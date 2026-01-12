
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askDentalAssistant(question: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: `You are a helpful, professional, and friendly dental assistant for "California Dental" in San Fernando, CA. 
        The lead dentist is Dr. Arman Petrosyan (USC-trained, 20+ years experience). 
        The clinic offers: General Dentistry, Cosmetic Dentistry (Veneers, Whitening), Dental Implants, and Invisalign. 
        Address: 1009 Glenoaks Blvd, San Fernando, CA 91340. 
        Phone: (818) 361-3889. 
        Languages spoken: English, Spanish, Armenian.
        Keep answers concise, reassuring, and always recommend booking a consultation for specific medical advice.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please call us at (818) 361-3889 for immediate assistance.";
  }
}
