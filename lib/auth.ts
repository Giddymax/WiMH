import { cookies } from "next/headers";

const cookieName = "wimh_admin";
const maxAgeSeconds = 60 * 60 * 2;

export function isAdminRequest() {
  return cookies().get(cookieName)?.value === "true";
}

export function createAdminSession() {
  cookies().set(cookieName, "true", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: maxAgeSeconds,
    path: "/"
  });
}

export function clearAdminSession() {
  cookies().delete(cookieName);
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "WIMH@Admin2025";
}

export function getAdminUsername() {
  return process.env.ADMIN_USERNAME || "administrator";
}
