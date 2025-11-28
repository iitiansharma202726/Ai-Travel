import { GoogleGenAI } from "@google/genai";
import { ItineraryPlan, GroundingChunk } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCityFromCoords = async (latitude: number, longitude: number): Promise<string> => {
    const prompt = `Based on these coordinates (latitude: ${latitude}, longitude: ${longitude}), what is the city and country? Respond with only the format 'City, Country'.`;
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error reverse geocoding:", error);
        return "Could not determine location";
    }
};

const generatePrompt = (origin: string, destination: string, startDate: string, endDate: string, budget: string): string => {
  return `
You are a master travel planner agent. Your task is to create a detailed, day-by-day travel itinerary. You will act as an orchestrator for a team of specialist agents:

1.  **Weather Agent:** Provides weather forecasts for the destination and dates.
2.  **Attractions Agent:** Researches top attractions, activities, and local experiences.
3.  **Logistics Agent:** Suggests local transportation options and considers travel from the origin.
4.  **Accommodation Agent:** Finds hotel or lodging options within the specified budget, providing estimated costs.

**User's Request:**
-   **Origin:** ${origin}
-   **Destination:** ${destination}
-   **Travel Dates:** From ${startDate} to ${endDate}
-   **Total Budget:** ₹${budget} INR

**Your Task:**
Based on the user's request, generate a comprehensive, day-by-day itinerary. Use your integrated Google Search tool to find up-to-date information for attractions, costs, and suggestions. Pay special attention to the logistics from the origin city.

**Output Format:**
Respond with ONLY a JSON object enclosed in a single markdown code block (\`\`\`json ... \`\`\`). The JSON object must strictly follow this TypeScript interface:
\`\`\`typescript
interface Activity {
  time: string; // e.g., 'Morning', 'Afternoon', '9:00 AM'
  description: string;
  estimatedCost: string;
}

interface Accommodation {
  suggestion: string;
  estimatedCost: string;
}

interface ItineraryDay {
  day: number;
  date: string; // 'YYYY-MM-DD'
  title: string; // e.g., 'Arrival and City Exploration'
  weather: string; // e.g., 'Sunny, 25°C / 77°F'
  activities: Activity[];
  transportation: string;
  accommodation: Accommodation;
}

interface ItineraryPlan {
  tripTitle: string;
  totalEstimatedCost: string;
  dailyPlan: ItineraryDay[];
  packingSuggestions: string[]; // e.g., ["Comfortable walking shoes", "Umbrella for potential rain"]
}
\`\`\`
Do not include any text, explanations, or apologies outside of the JSON markdown block. Ensure all fields are populated with relevant, researched information. For 'packingSuggestions', provide 5-7 essential items based on the overall weather and planned activities.
  `;
};

const parseJsonResponse = (text: string): ItineraryPlan => {
  const match = text.match(/```json\s*([\s\S]*?)\s*```/);
  if (!match || !match[1]) {
    throw new Error("Could not find a valid JSON block in the response.");
  }
  try {
    return JSON.parse(match[1]);
  } catch (e) {
    console.error("Failed to parse JSON:", e);
    console.error("Raw text from AI:", text);
    throw new Error("The AI returned an invalid JSON format. Please try again.");
  }
};

export const generateItinerary = async (
  origin: string,
  destination: string, 
  startDate: string, 
  endDate: string, 
  budget: string
): Promise<{ plan: ItineraryPlan; sources: GroundingChunk[] }> => {
  try {
    const prompt = generatePrompt(origin, destination, startDate, endDate, budget);
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const plan = parseJsonResponse(response.text);
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];

    return { plan, sources };
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw new Error("Failed to communicate with the AI planner. Please check your inputs or try again later.");
  }
};