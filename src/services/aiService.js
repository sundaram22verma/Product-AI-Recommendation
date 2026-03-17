import axios from "axios";

export const getAIRecommendations = async (prompt) => {
  const API_URL = "https://api.groq.com/openai/v1/chat/completions";
  const API_KEY = process.env.REACT_APP_GROQ_API_KEY;

  if (!API_KEY) {
    throw new Error("Missing GROQ API Key");
  }

  try {
    const response = await axios.post(
      API_URL,
      {
        model: "llama-3.1-8b-instant",
        messages: [{ role: "user", content: prompt }]
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response?.data?.choices?.[0]?.message?.content || "";
  } catch (err) {
    throw new Error(err?.response?.data?.error?.message || "AI API Error");
  }
};
