'use client';

import { useState, useEffect, useContext } from 'react';
import { Auth, User, onAuthStateChanged } from 'firebase/auth';
import { FirebaseContext, useFirebase } from '@/firebase/provider';

// Return type for the useUser hook
export interface UserHookResult {
  user: User | null;      // The Firebase User object if authenticated, otherwise null
  isUserLoading: boolean; // True while the initial authentication state is being determined
  userError: Error | null;  // Any error that occurred during authentication state checking
}

/**
 * A React hook to get the current authenticated user's state from Firebase.
 *
 * This hook abstracts the onAuthStateChanged listener and provides a clean
 * way to access the user object, loading status, and any potential errors
 * within your components. It relies on the FirebaseContext, so it must be
 * used within a component tree wrapped by a FirebaseProvider.
 *
 * @returns {UserHookResult} An object containing the user, isUserLoading, and userError.
 */
export const useUser = (): UserHookResult => {
  const context = useContext(FirebaseContext);

  if (context === undefined) {
    throw new Error('useUser must be used within a FirebaseProvider.');
  }

  // The user state is now directly sourced from the context, which manages the onAuthStateChanged listener.
  // This simplifies the hook and centralizes the auth state logic in the provider.
  const { user, isUserLoading, userError } = context;

  return { user, isUserLoading, userError };
};
