import { useCallback, useEffect, useMemo, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  signOut,
  type User as FirebaseUser,
} from "firebase/auth";
import { auth, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
import { trpc } from "@/providers/trpc";

export function useAuth() {
  const utils = trpc.useUtils();
  const [fbUser, setFbUser] = useState<FirebaseUser | null>(() =>
    isFirebaseConfigured ? auth.currentUser : null
  );
  const [fbReady, setFbReady] = useState(!isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    const unsub = onAuthStateChanged(auth, u => {
      setFbUser(u);
      setFbReady(true);
      // Re-fetch the backend user whenever the Firebase session changes.
      utils.auth.me.invalidate();
    });
    return unsub;
  }, [utils]);

  // The backend user (with our role) — only fetched once Firebase has a user,
  // so the request carries a valid ID token.
  const meQuery = trpc.auth.me.useQuery(undefined, {
    enabled: fbReady && !!fbUser,
    staleTime: 1000 * 60 * 5,
    retry: false,
  });

  const user = fbUser ? (meQuery.data ?? null) : null;
  const isLoading = !fbReady || (!!fbUser && meQuery.isLoading);

  const loginWithEmail = useCallback(
    (email: string, password: string) =>
      signInWithEmailAndPassword(auth, email, password),
    []
  );

  const loginWithGoogle = useCallback(
    () => signInWithPopup(auth, googleProvider),
    []
  );

  const registerWithEmail = useCallback(
    async (email: string, password: string, displayName?: string) => {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (displayName) {
        await updateProfile(cred.user, { displayName });
      }
      return cred;
    },
    []
  );

  const logout = useCallback(async () => {
    await signOut(auth);
    await utils.invalidate();
  }, [utils]);

  return useMemo(
    () => ({
      user: user ?? null,
      isAuthenticated: !!user,
      isAdmin: user?.role === "admin",
      isRealtor: user?.role === "realtor" || user?.role === "admin",
      isLoading,
      error: meQuery.error ?? null,
      isConfigured: isFirebaseConfigured,
      loginWithEmail,
      loginWithGoogle,
      registerWithEmail,
      logout,
      refresh: meQuery.refetch,
    }),
    [
      user,
      isLoading,
      meQuery.error,
      meQuery.refetch,
      loginWithEmail,
      loginWithGoogle,
      registerWithEmail,
      logout,
    ]
  );
}
