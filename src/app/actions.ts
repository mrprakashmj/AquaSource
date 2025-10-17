"use server";

import {
  waterFinderQuiz,
  type WaterFinderQuizInput,
  type WaterFinderQuizOutput,
} from "@/ai/flows/water-finder-quiz";

export async function getQuizRecommendation(
  input: WaterFinderQuizInput
): Promise<WaterFinderQuizOutput> {
  try {
    const result = await waterFinderQuiz(input);
    return result;
  } catch (error) {
    console.error("Error getting quiz recommendation:", error);
    // In a real app, you'd want more robust error handling
    throw new Error("Failed to get recommendation from AI.");
  }
}
