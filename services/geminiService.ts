
import { GoogleGenAI } from "@google/genai";

// getTravelAssistantResponse handles AI chat interactions using the gemini-3-flash-preview model.
export const getTravelAssistantResponse = async (userPrompt: string, ebookContext: string) => {
  // Initialize the GoogleGenAI client right before the API call using process.env.API_KEY directly.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Context from Japan Travel Ebook 2026: ${ebookContext}\n\nUser Question: ${userPrompt}`,
      config: {
        systemInstruction: "Bạn là chuyên gia tư vấn du lịch cao cấp của SigFlex Japan. Hãy trả lời câu hỏi của khách hàng một cách lịch sự, chuyên nghiệp và dựa trên thông tin trong cẩm nang 2026. Nếu không có trong cẩm nang, hãy dùng kiến thức chuyên môn về Nhật Bản để trả lời.",
        temperature: 0.7,
      },
    });

    // Access the .text property directly as per the latest GenAI SDK documentation.
    return response.text || "Xin lỗi, tôi không thể xử lý yêu cầu lúc này.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Đã có lỗi xảy ra khi kết nối với chuyên gia AI.";
  }
};
