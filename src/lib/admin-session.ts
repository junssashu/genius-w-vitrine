/** Browser-side calls for the admin session. The server side is in `auth.ts`. */

const DEFAULT_SIGN_IN_ERROR = "Erreur d'authentification";

/** Resolves to null once signed in, or to the message to show when refused. */
export async function signIn(password: string): Promise<string | null> {
  const res = await fetch("/api/admin/auth", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  if (res.ok) return null;

  const data = (await res.json()) as { error?: string };
  return data.error ?? DEFAULT_SIGN_IN_ERROR;
}

export async function signOut(): Promise<void> {
  await fetch("/api/admin/logout", { method: "POST" });
}
