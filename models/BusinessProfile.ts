import mongoose, { Schema, Document } from "mongoose";

export interface IBusinessProfile extends Document {
  userId: mongoose.Types.ObjectId;
  url: string;
  name: string;
  industry?: string | null;
  location?: string | null;
  description?: string | null;
  services: string[];
  contactInfo: {
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    socialLinks: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

const BusinessProfileSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    url: { type: String, required: true },
    name: { type: String, required: true },
    industry: { type: String, default: null },
    location: { type: String, default: null },
    description: { type: String, default: null },
    services: { type: [String], default: [] },
    contactInfo: {
      email: { type: String, default: null },
      phone: { type: String, default: null },
      address: { type: String, default: null },
      socialLinks: { type: [String], default: [] },
    },
  },
  { timestamps: true }
);

export default mongoose.models.BusinessProfile ||
  mongoose.model<IBusinessProfile>("BusinessProfile", BusinessProfileSchema);
