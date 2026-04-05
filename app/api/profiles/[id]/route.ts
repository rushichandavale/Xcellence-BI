import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import BusinessProfile from "@/models/BusinessProfile";
import { auth } from "@/lib/auth";
import { z } from "zod";
import mongoose from "mongoose";

const UpdateProfileSchema = z.object({
  name: z.string().min(1).optional(),
  industry: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  services: z.array(z.string()).optional(),
  contactInfo: z.object({
    email: z.string().nullable().optional(),
    phone: z.string().nullable().optional(),
    address: z.string().nullable().optional(),
    socialLinks: z.array(z.string()).optional(),
  }).optional(),
});

async function getProfileOrFail(id: string, userId: string) {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  return BusinessProfile.findOne({ _id: id, userId });
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  const profile = await getProfileOrFail(id, session.user.id);
  if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  return NextResponse.json({ profile });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await req.json();
  const parsed = UpdateProfileSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  await dbConnect();
  const profile = await getProfileOrFail(id, session.user.id);
  if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  Object.assign(profile, parsed.data);
  await profile.save();
  return NextResponse.json({ profile });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  const profile = await getProfileOrFail(id, session.user.id);
  if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  await profile.deleteOne();
  return NextResponse.json({ success: true });
}
