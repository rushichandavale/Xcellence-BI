import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import BusinessProfile from "@/models/BusinessProfile";
import { auth } from "@/lib/auth";
import { z } from "zod";
import mongoose from "mongoose";

const CreateProfileSchema = z.object({
  url: z.string().url(),
  name: z.string().min(1),
  industry: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  services: z.array(z.string()).default([]),
  contactInfo: z.object({
    email: z.string().nullable().optional(),
    phone: z.string().nullable().optional(),
    address: z.string().nullable().optional(),
    socialLinks: z.array(z.string()).default([]),
  }).default({ socialLinks: [] }),
});

// GET all profiles for user
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  const profiles = await BusinessProfile.find({ userId: session.user.id }).sort({ createdAt: -1 });
  return NextResponse.json({ profiles });
}

// POST create a new profile
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = CreateProfileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  await dbConnect();
  const profile = await BusinessProfile.create({
    ...parsed.data,
    userId: new mongoose.Types.ObjectId(session.user.id),
  });

  return NextResponse.json({ profile }, { status: 201 });
}
