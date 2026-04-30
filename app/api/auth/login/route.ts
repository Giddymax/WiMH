import { NextResponse } from "next/server";
import { createAdminSession, getAdminPassword, getAdminUsername } from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json()) as { username?: string; password?: string };

  if (
    body.username?.trim().toLowerCase() !== getAdminUsername().toLowerCase() ||
    body.password !== getAdminPassword()
  ) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  createAdminSession();
  return NextResponse.json({ ok: true });
}
