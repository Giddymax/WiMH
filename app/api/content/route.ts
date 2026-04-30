import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminRequest } from "@/lib/auth";
import { getSiteContent, saveSiteContent } from "@/lib/content-store";
import { siteContentSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json({ content });
}

export async function PUT(request: Request) {
  if (!isAdminRequest()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = siteContentSchema.safeParse(body.content);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid content", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const result = await saveSiteContent(parsed.data);
    revalidatePath("/");
    revalidatePath("/articles/[slug]", "page");
    revalidatePath("/programmes/[slug]", "page");
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not save content" },
      { status: 500 }
    );
  }
}
