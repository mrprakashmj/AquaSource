"use server";

import {
  waterFinderQuiz,
  type WaterFinderQuizInput,
  type WaterFinderQuizOutput,
} from "@/ai/flows/water-finder-quiz";
import { UserCredential, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { initializeApp, getApp, getApps } from "firebase/app";
import { firebaseConfig } from "@/firebase/config";
import { products } from "@/lib/products";
import allPlaceholderImages from "@/lib/placeholder-images.json";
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

export async function createOrder(
  { userId, productId }: { userId: string; productId: string }
): Promise<{ success: boolean, message: string }> {
  const product = products.find(p => p.id === productId);
  if (!product) {
    return { success: false, message: "Product not found." };
  }
  
  const serverApp = getserverSideFirebaseApp();
  const firestore = getFirestore(serverApp);

  try {
    // 1. Create the main order document
    const orderRef = await addDoc(collection(firestore, `users/${userId}/orders`), {
      userId: userId,
      orderDate: serverTimestamp(),
      deliverySlot: "Standard Shipping", // Placeholder
      totalAmount: product.price,
    });

    const productImage = placeholderImages.find(p => p.id === product.imageId);

    // 2. Create the order item in the subcollection
    await addDoc(collection(orderRef, 'order_items'), {
      mineralWaterId: product.id,
      productName: product.name,
      imageUrl: productImage?.imageUrl || '',
      quantity: 1, // Default to 1 for now
      price: product.price,
    });
    
    return { success: true, message: "Order created successfully!" };
  } catch (e: any) {
    console.error("Order creation failed:", e);
    return { success: false, message: e.message || "Failed to create order." };
  }
}
