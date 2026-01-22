
import { GoogleGenAI, Type } from "@google/genai";
import { Severity, SeverityAnalysis } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeSymptoms(symptoms: string): Promise<SeverityAnalysis> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `กรุณาวิเคราะห์อาการเจ็บป่วยต่อไปนี้: "${symptoms}" และระบุระดับความรุนแรง (MILD, MODERATE, EMERGENCY) พร้อมเหตุผลสั้นๆ`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            severity: {
              type: Type.STRING,
              enum: [Severity.MILD, Severity.MODERATE, Severity.EMERGENCY],
              description: "The calculated severity level.",
            },
            reason: {
              type: Type.STRING,
              description: "Short reason for the severity level in Thai.",
            },
          },
          required: ["severity", "reason"],
        },
      },
    });

    return JSON.parse(response.text.trim()) as SeverityAnalysis;
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return {
      severity: Severity.MILD,
      reason: "ไม่สามารถวิเคราะห์ได้อัตโนมัติ (ระบบขัดข้อง)",
    };
  }
}
