
import { GoogleGenAI, Type } from "@google/genai";
import { KMSResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
Kamu adalah "TimeMaster AI'VLNS", sebuah Knowledge Management System (KMS) cerdas untuk mahasiswa.
Tugas utamamu adalah membantu mahasiswa mengelola waktu, mengurangi stres, dan mengatasi prokrastinasi.

Jika pengguna memberikan jadwal atau keluhan:
1. Diagnosis Masalah: Jelaskan mengapa mereka merasa kewalahan (analisis psikologis/manajemen waktu singkat).
2. Knowledge Base Solution: Berikan strategi berbasis teori (Eisenhower Matrix, Pomodoro, atau Time Blocking).
3. Actionable Worksheet: Buat daftar tugas terstruktur.
4. Evaluasi Mindset: Berikan 1 tips singkat agar konsisten.

Gunakan Bahasa Indonesia yang suportif, profesional, dan empatik.
`;

export const generateTimeManagementSolution = async (userInput: string): Promise<KMSResponse> => {
  const model = 'gemini-3-flash-preview';
  
  const response = await ai.models.generateContent({
    model,
    contents: userInput,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          diagnosis: {
            type: Type.STRING,
            description: "Analisis singkat mengapa pengguna merasa kewalahan.",
          },
          solution: {
            type: Type.STRING,
            description: "Penjelasan strategi manajemen waktu yang direkomendasikan.",
          },
          worksheet: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                task: { type: Type.STRING, description: "Nama tugas atau kegiatan." },
                priority: { type: Type.STRING, description: "Skala prioritas (Tinggi, Sedang, Rendah)." },
                time: { type: Type.STRING, description: "Estimasi waktu eksekusi." },
                technique: { type: Type.STRING, description: "Teknik eksekusi (contoh: Pomodoro 25m)." },
              },
              required: ["task", "priority", "time", "technique"],
            },
          },
          mindsetTip: {
            type: Type.STRING,
            description: "Satu tips singkat untuk konsistensi.",
          },
        },
        required: ["diagnosis", "solution", "worksheet", "mindsetTip"],
      },
    },
  });

  try {
    const text = response.text;
    if (!text) throw new Error("No response text");
    return JSON.parse(text) as KMSResponse;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw error;
  }
};
