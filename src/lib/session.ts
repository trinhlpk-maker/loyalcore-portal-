import { redirect } from "next/navigation";
import { auth } from "@/auth";

export async function requireUser() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return session.user;
}

/** Chỉ LoyalCore Platform Admin được vào SaaS Control Plane. */
export async function requirePlatformAdmin() {
  const user = await requireUser();
  if (user.role !== "PLATFORM_ADMIN") redirect("/forbidden");
  return user;
}
