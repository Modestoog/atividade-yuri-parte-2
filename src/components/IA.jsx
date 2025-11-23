import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyBlXBZqtqYV8oeO_1uphg456NWd5d2EXA0");

export default function IA() {
  const [input, setInput] = useState("");
  const [resposta, setResposta] = useState("");

  async function enviar() {
    try {
      const model = genAI.getGenerativeModel({
        model: "models/gemini-2.5-pro-preview-03-25",
      });

      const result = await model.generateContent(input);
      setResposta(result.response.text());
    } catch (error) {
      console.error("Erro IA:", error);
      setResposta("Erro ao processar IA.");
    }
  }

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Digite algo para a IA"
      />
      <button onClick={enviar}>Enviar</button>
      <p>{resposta}</p>
    </div>
  );
}
