import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  /** Optional if you're using the same domain */
  baseURL: "http://localhost:3000",
});

export const { signIn, signUp, signOut, useSession } = authClient;