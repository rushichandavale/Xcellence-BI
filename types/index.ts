export interface BusinessProfileData {
  _id: string;
  userId: string;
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
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email?: string | null;
  name?: string | null;
}
