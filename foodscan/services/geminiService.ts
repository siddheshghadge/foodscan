import { AnalysisResult, HealthySwap, RatingCategory } from "../types";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
// We use the environment variable defined in vite.config.ts
const apiKey = process.env.API_KEY || '';

console.log('[FoodScan] API key loaded:', apiKey ? `${apiKey.substring(0, 12)}...` : 'MISSING!');

async function fetchFromOpenRouter(prompt: string, imageBase64?: string, mimeType?: string, requireJson: boolean = true) {
  const messages: any[] = [
    {
      role: "user",
      content: []
    }
  ];

  if (imageBase64 && mimeType) {
    messages[0].content.push({
      type: "image_url",
      image_url: {
        url: `data:${mimeType};base64,${imageBase64}`
      }
    });
  }

  messages[0].content.push({
    type: "text",
    text: prompt
  });

  const requestBody: any = {
    // Use gemini-2.0-flash which is well supported on OpenRouter for multimodal
    model: "google/gemini-2.0-flash-001",
    messages: messages,
  };

  if (requireJson) {
    requestBody.response_format = { type: "json_object" };
  }

  const response = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost:3000",
      "X-Title": "FoodScan"
    },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("OpenRouter error details:", errorText);
    console.error("OpenRouter request body:", JSON.stringify(requestBody).substring(0, 500));
    throw new Error(`OpenRouter API Error: ${response.status} ${response.statusText} - ${errorText}`);
  }

  const data = await response.json();
  let content = data.choices?.[0]?.message?.content || "";

  // Clean up potential markdown formatting code blocks if they somehow sneaked through
  if (requireJson) {
    content = content.replace(/```json/g, '').replace(/```/g, '').trim();
  }

  return content;
}

export async function analyzeIngredients(ingredients: string, productName?: string): Promise<AnalysisResult> {
  const prompt = `
    Analyze the following food product ingredients and provide a health rating based on these specific rules:
    
    Product Name: ${productName || "Unknown Product"}
    Ingredients: ${ingredients}

    SCORING RULES:
    Base score: 10
    
    DEDUCTIONS:
    - Added sugar: -2
    - Artificial preservatives: -1
    - Artificial colors: -1
    - Hydrogenated oil: -2
    - High sodium: -2

    BONUSES:
    - Whole grains: +1
    - High fiber: +1
    - No added sugar: +2

    FINAL SCORE: Must be between 0 and 10.
    
    RATING CATEGORIES:
    - 8–10: Excellent
    - 6–7: Good
    - 4–5: Average
    - 0–3: Poor

    If the score is 5 or below (Poor or Average), provide 2-3 healthier generic alternatives.
    Return the result strictly in valid JSON format matching this schema:
    {
      "productName": "string",
      "finalScore": 10,
      "ratingCategory": "Excellent" | "Good" | "Average" | "Poor",
      "explanation": "string",
      "deductions": [{ "name": "string", "impact": 0, "reason": "string" }],
      "bonuses": [{ "name": "string", "impact": 0, "reason": "string" }],
      "suggestedAlternatives": ["string", "string"]
    }
  `;

  const text = await fetchFromOpenRouter(prompt, undefined, undefined, true);
  return JSON.parse(text) as AnalysisResult;
}

export async function getHealthySwaps(query: string): Promise<HealthySwap> {
  const prompt = `
    Suggest healthy alternatives for the following product or food category: "${query}".
    Identify the typical problems with the standard version and provide 3 high-quality nutritional swaps.
    Return the result strictly in valid JSON format matching this schema:
    {
      "originalProduct": "string",
      "commonIssues": ["string", "string"],
      "alternatives": [
        {
          "name": "string",
          "why": "string",
          "ratingBoost": "string"
        }
      ]
    }
  `;

  const text = await fetchFromOpenRouter(prompt, undefined, undefined, true);
  return JSON.parse(text) as HealthySwap;
}

export async function extractIngredientsFromImage(base64Image: string, mimeType: string): Promise<string> {
  const prompt = `
    Extract the ingredients list from this product label or packaging.
    ONLY return the raw text of the ingredients as a comma separated string.
    Do not include any other information like "Ingredients: " or introductory text or markdown formatting.
    If you cannot clearly read the ingredients, or no ingredients are present, return an empty string.
  `;

  const text = await fetchFromOpenRouter(prompt, base64Image, mimeType, false);
  return text.trim();
}
