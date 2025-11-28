
export interface Activity {
  time: string;
  description: string;
  estimatedCost: string;
}

export interface Accommodation {
  suggestion: string;
  estimatedCost: string;
}

export interface ItineraryDay {
  day: number;
  date: string;
  title: string;
  weather: string;
  activities: Activity[];
  transportation: string;
  accommodation: Accommodation;
}

export interface ItineraryPlan {
  tripTitle: string;
  totalEstimatedCost: string;
  dailyPlan: ItineraryDay[];
  packingSuggestions: string[];
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}