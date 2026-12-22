import { mkdir, readFile, rename, writeFile } from "fs/promises";
import path from "path";
import { defaultSiteData } from "./defaults";
import type { ContactMessage, SiteData } from "./types";
import { normalizeSiteData } from "./validate";

const dataDir = path.join(process.cwd(), "data");
const siteFile = path.join(dataDir, "site.json");
const messagesFile = path.join(dataDir, "messages.json");

let seeding: Promise<void> | null = null;

async function ensureDir() {
  await mkdir(dataDir, { recursive: true });
}

async function writeJson(file: string, value: unknown) {
  await ensureDir();
  const temp = `${file}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2)}.tmp`;
  await writeFile(temp, JSON.stringify(value, null, 2), "utf8");
  await rename(temp, file);
}

async function readJson<T>(file: string): Promise<T | null> {
  try {
    return JSON.parse(await readFile(file, "utf8")) as T;
  } catch {
    return null;
  }
}

async function ensureSiteFile() {
  const existing = await readJson<SiteData>(siteFile);
  if (existing) return;
  seeding ??= writeJson(siteFile, defaultSiteData).finally(() => {
    seeding = null;
  });
  await seeding;
}

export async function getSiteData(): Promise<SiteData> {
  await ensureSiteFile();
  const stored = await readJson<SiteData>(siteFile);
  return stored ? normalizeSiteData(stored) : defaultSiteData;
}

export async function saveSiteData(input: unknown): Promise<SiteData> {
  const data = normalizeSiteData(input);
  await writeJson(siteFile, data);
  return data;
}

export async function getMessages(): Promise<ContactMessage[]> {
  return (await readJson<ContactMessage[]>(messagesFile)) ?? [];
}

export async function addMessage(message: ContactMessage): Promise<void> {
  const messages = await getMessages();
  await writeJson(messagesFile, [...messages, message]);
}

export async function deleteMessage(id: string): Promise<void> {
  const messages = await getMessages();
  await writeJson(messagesFile, messages.filter((message) => message.id !== id));
}
