"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";

export async function login(_prev: unknown, formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/tenants",
    });
    return null;
  } catch (e) {
    if (e instanceof AuthError) return { error: "invalid", email: String(formData.get("email") ?? "") };
    throw e; // redirect của Next.js
  }
}
