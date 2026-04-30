import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { getSupabaseAdmin } from "@/lib/supabase";
import type { Submission } from "@/lib/types";

const localSubmissionsPath = path.join(process.cwd(), ".data", "submissions.json");

async function readLocalSubmissions(): Promise<Submission[]> {
  try {
    return JSON.parse(await readFile(localSubmissionsPath, "utf8")) as Submission[];
  } catch {
    return [];
  }
}

async function writeLocalSubmissions(submissions: Submission[]) {
  await mkdir(path.dirname(localSubmissionsPath), { recursive: true });
  await writeFile(localSubmissionsPath, JSON.stringify(submissions, null, 2), "utf8");
}

export async function listSubmissions(): Promise<Submission[]> {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return readLocalSubmissions();
  }

  const { data, error } = await supabase
    .from("submissions")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) {
    return [];
  }

  return data.map((item) => ({
    id: String(item.id),
    type: item.type,
    name: item.name,
    email: item.email,
    phone: item.phone || "",
    message: item.message,
    amount: item.amount || "",
    createdAt: item.created_at
  })) as Submission[];
}

export async function createSubmission(
  submission: Omit<Submission, "id" | "createdAt">
): Promise<Submission> {
  const record: Submission = {
    ...submission,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString()
  };
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    const submissions = await readLocalSubmissions();
    submissions.unshift(record);
    await writeLocalSubmissions(submissions);
    return record;
  }

  const { error } = await supabase.from("submissions").insert({
    id: record.id,
    type: record.type,
    name: record.name,
    email: record.email,
    phone: record.phone,
    message: record.message,
    amount: record.amount || null,
    created_at: record.createdAt
  });

  if (error) {
    throw new Error(error.message);
  }

  return record;
}
