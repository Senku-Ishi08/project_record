require("dotenv").config();
const { CohereClient } = require("cohere-ai");

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});

async function analyzeBudget(project) {
  try {
    const prompt = `Project Budget: ${project.budget}
Amount Spent: ${project.spent}
Project Title: ${project.title}
Country: ${project.country}

Analyze whether this project could be fraudulent. Consider:
- If the budget is unusually high or low for the project type
- If spending patterns are suspicious
- Any inconsistencies in project title, description, or budget

Classify strictly as one of:
- Low risk
- Suspicious / Might be Fraud
- High risk / Likely Fraud

Respond with ONLY one of these exact phrases.`;

    // 🔹 Use Chat API, not generate()
    const response = await cohere.chat({
      model: "command-a-03-2025",
      message: prompt,
      maxTokens: 50,
    });

    const text = response.text.trim();

    // Return exactly the AI output if it matches one of the 3 allowed phrases
    const match = text.match(
      /Low risk|Suspicious \/ Might be Fraud|High risk \/ Likely Fraud/i
    );

    if (match) return match[0];

    throw new Error("Unexpected model output");

  } catch (error) {
    console.error("Cohere API error:", error.message);

    // Fallback: smarter threshold logic
    if (project.budget > 1000000) return "Suspicious / Might be Fraud";
    const budgetUsed = (project.spent / project.budget) * 100;
    if (budgetUsed > 80) return "High risk / Likely Fraud";
    if (budgetUsed > 50) return "Suspicious / Might be Fraud";
    return "Low risk";
  }
}

module.exports = { analyzeBudget };
