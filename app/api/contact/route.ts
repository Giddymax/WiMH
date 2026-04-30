import { NextResponse } from "next/server";
import { z } from "zod";
import { createSubmission } from "@/lib/submissions-store";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(2),
  message: z.string().min(10)
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please complete all fields correctly." },
      { status: 400 }
    );
  }

  await createSubmission({
    type: "contact",
    name: parsed.data.name,
    email: parsed.data.email,
    phone: "",
    message: `${parsed.data.subject}\n\n${parsed.data.message}`
  });

  return NextResponse.json({
    ok: true,
    message: "Thank you. Who Is My Helper will respond as soon as possible."
  });
}
