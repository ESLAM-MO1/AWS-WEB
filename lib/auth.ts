import { createHmac, timingSafeEqual } from "crypto";

export const sessionCookie = "aws_session";

function adminPassword() {
  return process.env.ADMIN_PASSWORD ?? "aws-admin";
}

function adminSecret() {
  return process.env.ADMIN_SECRET ?? "aws-local-secret";
}

export function sessionToken() {
  return createHmac("sha256", adminSecret()).update(adminPassword()).digest("hex");
}

export function checkPassword(password: string) {
  const expected = Buffer.from(adminPassword());
  const received = Buffer.from(password ?? "");
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export function checkSession(token: string | undefined) {
  if (!token) return false;
  const expected = Buffer.from(sessionToken());
  const received = Buffer.from(token);
  return expected.length === received.length && timingSafeEqual(expected, received);
}
