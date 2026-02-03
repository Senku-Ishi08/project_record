const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function analyzeBudget(project) {
  try {
    const prompt = `
Project Budget: ${project.budget}
Amount Spent: ${project.spent}

Classify the risk level STRICTLY as one of the following:
Green – Budget usage normal
Yellow – Potential risk
Red – High risk or anomaly

Respond with ONLY one word:
Green OR Yellow OR Red
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "user", content: prompt }
      ]
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('OpenAI API Error:', error.message);
    
    // Fallback logic if API fails
    if (error.status === 429) {
      console.warn('⚠️  OpenAI quota exceeded. Using fallback analysis.');
    }
    
    // Default analysis: use budget percentage
    const budgetUsed = (project.spent / project.budget) * 100;
    if (budgetUsed > 80) return 'Red';
    if (budgetUsed > 50) return 'Yellow';
    return 'Green';
  }
}

module.exports = { analyzeBudget };
