"use server";

import {
  waterFinderQuiz,
  type WaterFinderQuizInput,
  type WaterFinderQuizOutput,
} from "@/ai/flows/water-finder-quiz";
import { UserCredential, createUserWithEmailAndPassword } from "firebase/auth";
import { doc } from "firebase/firestore";
import { getSdks, setDocumentNonBlocking } from "@/firebase";
import { initializeApp } from "firebase/app";
import { firebaseConfig } from "@/firebase/config";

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

export async function signup(
  prevState: { message: string },
  formData: FormData
): Promise<{ message: string }> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const { auth, firestore } = getSdks(initializeApp(firebaseConfig, 'server-auth-temp'));

  let userCredential: UserCredential;
  try {
    userCredential = await createUserWithEmailAndPassword(auth, email, password);
  } catch (e: any) {
    return { message: e.message };
  }

  try {
    const userRef = doc(firestore, `users/${userCredential.user.uid}`);
    setDocumentNonBlocking(userRef, {
      email: userCredential.user.email,
      id: userCredential.user.uid
    }, { merge: true });
  } catch (e: any) {
    // This part of the function may fail if the firestore rules are not set up correctly.
    // In the event of failure, we'll proceed without creating a user document.
    return { message: e.message };
  }

  return { message: "success" };
}
