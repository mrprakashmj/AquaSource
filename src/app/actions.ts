
"use server";

import {
  waterFinderQuiz,
  type WaterFinderQuizInput,
  type WaterFinderQuizOutput,
} from "@/ai/flows/water-finder-quiz";
import { UserCredential, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, collection, addDoc, serverTimestamp, getFirestore } from "firebase/firestore";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { firebaseConfig } from "@/firebase/config";
import { products } from "@/lib/products";
import allPlaceholderImages from "@/lib/placeholder-images.json";
import { Order, OrderItem } from "@/lib/types";
const { placeholderImages } = allPlaceholderImages;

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

function getserverSideFirebaseApp() {
    if (getApps().some(app => app.name === 'server-auth-temp')) {
        return getApp('server-auth-temp');
    }
    return initializeApp(firebaseConfig, 'server-auth-temp');
}

export async function signup(
  prevState: { message: string },
  formData: FormData
): Promise<{ message: string }> {
  const email = formData.get("email") as string;
  const password =formData.get("password") as string;
  
  const serverApp = getserverSideFirebaseApp();
  const auth = getAuth(serverApp);
  const firestore = getFirestore(serverApp);

  let userCredential: UserCredential;
  try {
    userCredential = await createUserWithEmailAndPassword(auth, email, password);
  } catch (e: any) {
    return { message: e.message };
  }

  try {
    const userRef = doc(firestore, `users/${userCredential.user.uid}`);
    await setDoc(userRef, {
      email: userCredential.user.email,
      id: userCredential.user.uid
    }, { merge: true });
  } catch (e: any) {
    return { message: `User created, but failed to save to database: ${e.message}` };
  }

  return { message: "success" };
}

export async function createOrder(order: Omit<Order, 'id' | 'orderDate'>): Promise<{ success: boolean; message: string, orderId?: string }> {
  const serverApp = getserverSideFirebaseApp();
  const firestore = getFirestore(serverApp);

  try {
    const { items, ...orderData } = order;
    
    const newOrderRef = await addDoc(collection(firestore, 'users', order.userId, 'orders'), {
        ...orderData,
        orderDate: serverTimestamp(),
    });
    
    // Create order items as a subcollection
    for (const item of items) {
      await addDoc(collection(newOrderRef, 'order_items'), item);
    }
    
    return { success: true, message: 'Order placed successfully!', orderId: newOrderRef.id };
  } catch (error: any) {
    console.error('Error creating order:', error);
    return { success: false, message: error.message || 'Failed to place order.' };
  }
}
