import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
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
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// AI Draft reply endpoint
app.post("/api/ai-draft", async (req, res) => {
  const { ticketSubject, ticketDescription, thread } = req.body;

  try {
    const ai = getGeminiClient();
    
    // Construct chat history or formatted text context for the model
    const threadContext = (thread || [])
      .map((msg: any) => `${msg.sender} (${msg.timestamp}): ${msg.content}`)
      .join("\n\n");

    const prompt = `You are a professional, helpful, and highly competent customer support agent.
Generate a draft reply to the customer's request. Keep it concise, friendly, professional, and directly address the issues raised. Do not include placeholders like "[Your Name]". Sign off as "HelpDesk Team".

Ticket Details:
Subject: ${ticketSubject}
Description: ${ticketDescription}

Conversation History so far:
${threadContext || "No messages yet."}

Generate only the reply text itself. Do not put quotes around it or use markdown wrapper structures unless formatting is needed.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You write polished, helpful, clear customer support ticket responses.",
      }
    });

    res.json({ draft: response.text });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    // Provide a professional fallback if Gemini API is unavailable or misconfigured
    const fallbackDraft = `Hi,

Thank you for reaching out to Enterprise Support. I understand you are experiencing an issue regarding: "${ticketSubject}".

Our technical team has been notified and we are actively looking into this for you. We will provide an update as soon as possible.

Best regards,
HelpDesk Team`;
    res.json({ 
      draft: fallbackDraft,
      warning: "Generating with fallback draft. Please ensure your GEMINI_API_KEY is configured in Settings > Secrets." 
    });
  }
});

// App Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", time: new Date().toISOString() });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode serving static files...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
