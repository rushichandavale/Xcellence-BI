import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";
import { auth } from "@/lib/auth";

const LookupBodySchema = z.object({
  url: z.string().url("Please provide a valid URL"),
});

const BusinessDataSchema = z.object({
  name: z.string(),
  industry: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  services: z.array(z.string()).default([]),
  contactInfo: z
    .object({
      email: z.string().nullable().optional(),
      phone: z.string().nullable().optional(),
      address: z.string().nullable().optional(),
      socialLinks: z.array(z.string()).default([]),
    })
    .default({ socialLinks: [] }),
});

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = LookupBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  const { url } = parsed.data;

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Gemini API key not configured" }, { status: 500 });
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are a business intelligence assistant.
Research the business at this URL: ${url}

Return ONLY a JSON object with this exact shape:
{
  "name": string,
  "industry": string,
  "location": string,
  "description": string,
  "services": string[],
  "contactInfo": {
    "email": string | null,
    "phone": string | null,
    "address": string | null,
    "socialLinks": string[]
  }
}

If a field cannot be found, use null for strings and [] for arrays.
Do not include markdown, code fences, or any text outside the JSON.
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const clean = text.replace(/```json|```/g, "").trim();
    const rawData = JSON.parse(clean);

    const validated = BusinessDataSchema.safeParse(rawData);
    if (!validated.success) {
      return NextResponse.json({ error: "Unexpected data format from AI" }, { status: 422 });
    }

    return NextResponse.json({ data: validated.data, url });
  } catch (err: unknown) {
    console.error("Lookup Error:", err);
    if (err instanceof SyntaxError) {
      return NextResponse.json({ error: "AI returned unparseable response. Try again." }, { status: 422 });
    }
    return NextResponse.json({ error: "Failed to enrich business profile" }, { status: 500 });
  }
}
