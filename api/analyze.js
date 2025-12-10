import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function handler(req, res) {
  // 1. Verificación de método
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { message, name } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const genAI = new GoogleGenerativeAI(
      process.env.GOOGLE_GENERATIVE_AI_API_KEY
    );

    // 🔧 ACTUALIZACIÓN 2025: Usamos el modelo que TÚ tienes disponible
    // Según tu lista: "models/gemini-2.5-flash"
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      Actúa como LAIA, asistente de Leo Galeano. Analiza este mensaje:
      
      Remitente: ${name || "Anónimo"}
      Mensaje: "${message}"

      Responde SOLAMENTE con un JSON válido (sin markdown, sin \`\`\`) con este formato:
      {
        "category": "Una de: [Oportunidad de Negocio, Soporte, Recruiter, Spam, Otro]",
        "urgency": "Alta, Media, o Baja",
        "sentiment": "Positivo, Neutro, o Negativo",
        "summary": "Resumen en 10 palabras",
        "suggested_action": "Acción sugerida"
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Limpieza de respuesta (Gemini a veces pone ```json ... ```)
    let cleanJson = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // Extracción segura del objeto JSON
    const firstBracket = cleanJson.indexOf("{");
    const lastBracket = cleanJson.lastIndexOf("}");
    if (firstBracket !== -1 && lastBracket !== -1) {
      cleanJson = cleanJson.substring(firstBracket, lastBracket + 1);
    }

    // Enviamos el análisis
    res.status(200).json(JSON.parse(cleanJson));
  } catch (error) {
    console.error("Error with Gemini 2.5:", error);
    res.status(500).json({
      error: "Failed to analyze message",
      details: error.message,
    });
  }
}
