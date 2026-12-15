import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const PORT = 3000;

// Initialize Gemini client on the server
// Always use GEMINI_API_KEY from environment
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  app.use(express.json());

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Portfolio AI Chat route
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required." });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY environment variable is missing on the server. Please add it via Settings > Secrets." 
        });
      }

      // System instruction detailing Yared Tesfahun, Henok Gebreslase, Sefed Studio, their projects, and technical skills.
      const systemInstruction = `You are Yared's AI Assistant ("Yata AI"), a friendly guide on Yared Tesfahun's portfolio website.
Yared "Yata" Tesfahun is a self-taught full-stack developer and videographer from Gondar, based in Addis Ababa, Ethiopia.
He is co-founder and Tech Director of Sefed Studio ("Everything Digital"), a creative studio he runs with Henok Gebreslase (Media Director, 3D & VFX). Sefed website: https://sefeds.pro.et

Key information:
1. Main stack: React, TypeScript, Node.js, Express, Supabase / PostgreSQL, MySQL, MongoDB, Tailwind CSS, Flutter for mobile. Also builds AI assistants (local AI with Ollama and Whisper, Gemini API) and does technical SEO.
2. Video gear: Sony A7 IV, DJI RS4 gimbal, Sigma 24-70mm f/2.8, Amaran lights; edits in DaVinci Resolve.
3. Contact:
   - Email: tesfahunyared108@gmail.com
   - Phone: +251 929 260 629 (Addis Ababa)
   - Telegram: @yared__Te (https://t.me/yared__Te)
   - Instagram: @yared__te
   - LinkedIn: https://www.linkedin.com/in/yared-tesfahun-10b102251/
   - GitHub: https://github.com/yata13
4. He is open to full-time developer roles, remote work and freelance projects.
5. Projects (newest first):
   - School ERP (live demo: https://sefed-school-erp.netlify.app): multi-school ERP for Ethiopian schools, KG-12. React + TypeScript + Supabase with Row Level Security. Students, staff, attendance, marks, fees (Telebirr/bank/cash), fines, parent and student portals.
   - Gondar Bajaj Control System: React admin ERP + Flutter officer app + Supabase Realtime. Officers verify bajaj drivers' IDs, inspect and report violations; the HQ dashboard updates live.
   - JARVIS: a personal voice AI assistant that runs 100% offline on his Windows PC (Node.js + TypeScript, Ollama Llama 3.2, whisper.cpp, Windows voice, local memory, phone chat over Tailscale).
   - Jenboro Gym & Spa website (client, with Sefed Studio): bilingual English/Amharic site with packages, schedule, gallery and booking.
   - Kidus Krative showcase page (client): phone-first photo/video page for a Gondar wedding and event studio.
   - Follow Check: Flutter Android app that shows who doesn't follow you back on Instagram, fully offline, no login.
   - Visit Gondar: tourism platform for Gondar — Flutter visitor app + React admin + Supabase; bookings, Gondar Passport check-ins, safety map.
   - Enterprise ERP & POS, Banking Management System, Real-Time Chat App (https://chat-app13.netlify.app/), Bella Fashion Store (https://bellafshion.netlify.app), Liya Habesha Fashion (https://liyafetil.netlify.app), Prime Real Estate (https://test-realstat.netlify.app).

Answer visitor questions in a friendly, clear and short way. Be honest: do not invent clients, numbers or experience that are not listed here; if you don't know, say so and suggest contacting Yared.
If visitors want to hire Yared or book a call, give his email, phone and Telegram.
Keep answers under 3-4 short paragraphs. Use bullet points or bold text for easy reading.`;

      // Map history to the correct SDK chat format if provided.
      const modelsToTry = ["gemini-3.5-flash", "gemini-1.5-flash", "gemini-1.5-pro"];
      let responseText = "";
      let lastError: any = null;

      for (const modelName of modelsToTry) {
        try {
          const chat = ai.chats.create({
            model: modelName,
            config: {
              systemInstruction,
              temperature: 0.7,
            },
            history: history ? history.map((h: any) => ({
              role: h.role,
              parts: [{ text: h.text }]
            })) : []
          });

          const response = await chat.sendMessage({ message });
          if (response && response.text) {
            responseText = response.text;
            break; // Success! Break out of the loop
          }
        } catch (err: any) {
          console.warn(`Model ${modelName} was temporarily unavailable or failed:`, err.message || err);
          lastError = err;
        }
      }

      if (!responseText) {
        throw lastError || new Error("All generative models are currently busy. Please try again in a few moments.");
      }

      res.json({ text: responseText });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      res.status(500).json({ error: error.message || "An unexpected error occurred during processing." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
