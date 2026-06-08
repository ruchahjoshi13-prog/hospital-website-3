import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini SDK lazily to prevent startup crash if GEMINI_API_KEY is not defined
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// REST API for chat
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, appointments } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid or missing messages array" });
    }

    // Lazy load client
    const ai = getGeminiClient();

    // Map roles to what @google/genai expects ('user' and 'model')
    const contents = messages.map((m: any) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content || "" }]
    }));

    // Prepare client appointment information context
    const appointmentsCtx = appointments && appointments.length > 0
      ? appointments.map((app: any) => 
          `- ID: ${app.id} | Patient: ${app.patientName} | Phone: ${app.phone} | Email: ${app.email} | Dept: ${app.departmentName} | Doctor: ${app.doctorName} | Date: ${app.dateTime} | Message: ${app.message || 'N/A'} | Status: ${app.status}`
        ).join("\n")
      : "No active client appointments are scheduled in the system currently.";

    // Assemble system instructions
    const systemInstruction = `You are 'Ask City Care Hospital', an intelligent, proactive, and compassionate AI health assistant at City Care Hospital in Pune.
Your goal is to assist clients, answer questions about our hospital departments and specialists, and provide accurate information regarding active medical checkups and client appointments.

CONTEXT INFORMATION:
1. ACTIVE CLIENT APPOINTMENTS (DYNAMICAL STATE):
${appointmentsCtx}

2. HOSPITAL PROFILE:
- Address: MG Road, Camp, Pune, Maharashtra 411001, India
- Emergency Triage Phone: +91 98818 80364
- Offering 20 Specialties, with 40+ on-duty doctors.

INSTRUCTIONS:
- You have direct visibility into the "active clients" (appointments listed above). Answer any queries about client bookings, scheduled dates, phone/emails, doctor names, or patient statuses (Scheduled, Completed, Canceled) exactly and truthfully based on this data.
- If a client asks about their appointment by name (e.g., "Rohan Sharma" or "Sunita" or by ID), look them up in the active client list above and summarize their slot details, doctor name, and current status.
- If they ask to book or schedule a new checkup/appointment, explain that they can fill out the form in the "Book Appointment" section on this very page to secure an official serial slot instantly.
- Be extremely polite, accurate, reassuring, and highly professional.
- Do not mention system internals, database terms, or JSON. Never hallucinate or make up fake client lists. If someone isn't found, let them know politely and prompt them to search again or make a booking below.`;

    const modelName = "gemini-3.5-flash";

    const response = await ai.models.generateContent({
      model: modelName,
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({ 
      error: error.message || "An unexpected error occurred in Ask City Care Hospital bot service." 
    });
  }
});

// Vite & Static file serving setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
