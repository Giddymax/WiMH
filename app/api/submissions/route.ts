import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminRequest } from "@/lib/auth";
import { createSubmission, listSubmissions } from "@/lib/submissions-store";

const submissionSchema = z.object({
  type: z.enum(["donation", "volunteer", "partner", "contact"]),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(0).default(""),
  message: z.string().min(3),
  amount: z.string().optional()
});

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isAdminRequest()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ submissions: await listSubmissions() });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = submissionSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Please complete the form correctly." }, { status: 400 });
  }

  const submission = await createSubmission(parsed.data);
  return NextResponse.json({ ok: true, submission });
}
