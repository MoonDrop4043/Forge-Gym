import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // AI Coach API
  app.post("/api/coach", async (req, res) => {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ role: 'user', parts: [{ text: message }] }],
        config: {
          systemInstruction: "Você é o Coach da Forge CT, o maior centro de treinamento de musculação do Brasil. Você é motivador, direto, focado em alta performance e 'hardcore'. Ajude o usuário com dicas de treino, dieta e motivação, sempre mantendo o espírito da Forge. Responda em Português do Brasil.",
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failed to generate response" });
    }
  });

  // Nutrition AI Preview API (Exclusive Preview for Gigante Plan)
  app.post("/api/nutrition", async (req, res) => {
    const { goal, weight, height, age, trainingTime } = req.body;
    
    if (!goal || !weight || !height) {
      return res.status(400).json({ error: "Goal, weight and height are required" });
    }

    try {
      const prompt = `Gere uma PRÉVIA EXCLUSIVA de planejamento nutricional para o seguinte perfil:\n` +
        `- Objetivo: ${goal}\n` +
        `- Peso: ${weight} kg\n` +
        `- Altura: ${height} cm\n` +
        `- Idade estimada: ${age || "Não informada"} anos\n` +
        `- Tempo de treino: ${trainingTime || "Não informado"}\n\n` +
        `Formate a resposta em estilo 'HARDCORE' Forge. Divida rigorosamente em:\n` +
        `1. DIAGNÓSTICO METABÓLICO ESTIMADO (Calorias diárias recomendadas e divisão macro: Proteínas, Carboidratos, Gorduras em gramas).\n` +
        `2. EXEMPLO DE REFEIÇÃO INSANA (especifique quantidades exatas para Café da Manhã, Almoço, Pré-Treino, e Pós-Treino com fontes de alta qualidade como arroz, frango, ovos, whey).\n` +
        `3. PROTOCOLO DE SUPLEMENTAÇÃO GIGANTE (Whey, Creatina, Pré-treino, Beta-Alanina de forma estratégica).\n` +
        `4. CONSELHO DE OURO DO NUTRI (Frase estimulante curta e impactante para focar no resultado).\n\n` +
        `Mantenha o tom extremamente profissional, mas focado em musculação de alto nível (estilo Forge). Responda em Português do Brasil com formatação limpa (use tópicos claros e evite markdown muito complexo para renderização limpa).`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: {
          systemInstruction: "Você é o Nutricionista-Chefe do CT Forge. Você prescreve dietas eficientes e implacáveis para atletas de elite e praticantes hardcore. Seu tom é técnico, inspirador, disciplinado e focado em resultados reais. Não perca tempo com desculpas.",
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini Nutrition API Error:", error);
      res.status(500).json({ error: "Failed to generate nutrition preview" });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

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
