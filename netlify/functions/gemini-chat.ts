// Netlify serverless function — powers the "Yata AI" chat on the LIVE (Netlify) site.
// It mirrors the /api/gemini/chat route in server.ts, so the frontend needs NO changes.
// The API key is read from the GEMINI_API_KEY environment variable, which you set in the
// Netlify dashboard (Site settings > Environment variables). It is NEVER hard-coded here.

import { GoogleGenAI } from "@google/genai";

export const handler = async (event: any) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed." }) };
  }

  try {
    const { message, history } = JSON.parse(event.body || "{}");

    if (!message) {
      return { statusCode: 400, body: JSON.stringify({ error: "Message is required." }) };
    }

    if (!process.env.GEMINI_API_KEY) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          error:
            "GEMINI_API_KEY is missing on Netlify. Add it in Site settings > Environment variables, then redeploy.",
        }),
      };
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    // Same persona/knowledge as server.ts so the live AI behaves identically.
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

    // Primary model first; valid current fallbacks if it is ever busy.
    const modelsToTry = ["gemini-3.5-flash", "gemini-2.5-flash", "gemini-2.5-flash-lite"];
    let responseText = "";
    let lastError: any = null;

    for (const modelName of modelsToTry) {
      try {
        const chat = ai.chats.create({
          model: modelName,
          config: { systemInstruction, temperature: 0.7 },
          history: history
            ? history.map((h: any) => ({ role: h.role, parts: [{ text: h.text }] }))
            : [],
        });

        const response = await chat.sendMessage({ message });
        if (response && response.text) {
          responseText = response.text;
          break;
        }
      } catch (err: any) {
        console.warn(`Model ${modelName} unavailable:`, err?.message || err);
        lastError = err;
      }
    }

    if (!responseText) {
      throw lastError || new Error("All generative models are currently busy. Please try again shortly.");
    }

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: responseText }),
    };
  } catch (error: any) {
    console.error("Gemini function error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error?.message || "An unexpected error occurred." }),
    };
  }
};
