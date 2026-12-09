export type UserRole = "CUSTOMER" | "SUPER_ADMIN";
export type OtpPurpose = "REGISTRATION" | "LOGIN";
export type BusinessStatus = "DRAFT" | "PUBLISHED" | "SUSPENDED";
export type TemplateId =
  | "classic-directory"
  | "modern-showcase"
  | "studio-minimal"
  | "executive-luxe";

export interface BusinessServiceItem {
  title: string;
  description: string;
  price?: string;
}

export interface BusinessGalleryItem {
  url: string;
  caption?: string;
}

export interface BusinessTestimonialItem {
  author: string;
  role?: string;
  quote: string;
  rating: number;
}

export interface PlanDTO {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tierLevel: number;
  priceMonthly: number;
  priceYearly: number;
  currency: string;
  maxListings: number;
  allowContactDisplay: boolean;
  allowFloatingButtons: boolean;
  allowPremiumTemplates: boolean;
  allowGallery: boolean;
  allowTestimonials: boolean;
  allowedTemplates: TemplateId[];
  features: string[];
  isActive: boolean;
}

export interface SessionUser {
  id: string;
  email: string;
  username: string;
  profileName: string;
  phone: string;
  profilePhoto: string | null;
  bio: string | null;
  city: string | null;
  companyRole: string | null;
  role: UserRole;
  emailVerified: boolean;
  isActive: boolean;
  plan: PlanDTO | null;
}

export interface BusinessDTO {
  id: string;
  ownerId: string;
  slug: string;
  businessName: string;
  tagline: string | null;
  category: string;
  description: string;
  logoUrl: string | null;
  coverImageUrl: string | null;
  city: string;
  state: string | null;
  country: string;
  address: string | null;
  postalCode: string | null;
  businessHours: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  whatsappNumber: string | null;
  websiteUrl: string | null;
  templateId: TemplateId;
  accentColor: string;
  showContactDetails: boolean;
  enableFloatingCall: boolean;
  enableFloatingWhatsapp: boolean;
  services: BusinessServiceItem[];
  gallery: BusinessGalleryItem[];
  testimonials: BusinessTestimonialItem[];
  seoTitle: string | null;
  seoDescription: string | null;
  seoKeywords: string | null;
  status: BusinessStatus;
  isFeatured: boolean;
  isVerified: boolean;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}
