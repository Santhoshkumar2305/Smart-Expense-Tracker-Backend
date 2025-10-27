const { GoogleGenAI } = require('@google/genai');

if (!process.env.GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is not set in environment variables.");
    process.exit(1);
}

const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

const getGeminiInsight = async (prompt) => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [{ role: "user", parts: [{ text: prompt }] }],
        });

        return response.text.trim();
    } catch (error) {
        console.error('Gemini API Error:', error);
        return 'AI Insight unavailable due to an API error.';
    }
};

module.exports = { getGeminiInsight };