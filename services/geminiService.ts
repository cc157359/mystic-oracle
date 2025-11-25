import { GoogleGenAI } from "@google/genai";
import { DrawnCard, Spread } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

export const getTarotReading = async (
  question: string,
  spread: Spread,
  cards: DrawnCard[]
): Promise<string> => {
  // Safe check for API Key that won't crash in browsers where process is undefined
  const apiKey = typeof process !== 'undefined' && process.env ? process.env.API_KEY : undefined;

  if (!apiKey) {
    // Return a friendly error instead of crashing if the key is missing
    throw new Error("灵视之眼未开启。如果您是在公开领域凝视此页面，星界连接可能已被封印。");
  }

  const ai = new GoogleGenAI({ apiKey });

  const cardDescriptions = cards.map((card, index) => {
    const position = spread.positions[index];
    return `- 位置 ${index + 1} (${position.name} - ${position.description}): ${card.name} (${card.isReversed ? '逆位' : '正位'})`;
  }).join('\n');

  const prompt = `
    用户问题: "${question || "综合运势"}"
    
    牌阵类型: ${spread.name}
    
    抽出的牌:
    ${cardDescriptions}
    
    请根据这些牌为用户进行解读。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, 
      }
    });

    return response.text || "迷雾太重，暂时无法看清未来。请稍后再试。";
  } catch (error) {
    console.error("Oracle Connection Error:", error);
    throw new Error("群星保持了沉默。请检查您的灵性连接（网络）是否通畅。");
  }
};