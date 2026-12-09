import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding BizFolio database...");

  // 1. Upsert the 3 Tiers of Plans (Basic Free + 2 Paid Plans)
  const basicPlan = await prisma.plan.upsert({
    where: { slug: "basic" },
    update: {
      name: "Basic",
      tagline: "Essential Directory & Starter Portfolio",
      description:
        "Get discovered in the BizFolio directory with a clean starter portfolio page and search-engine indexing.",
      tierLevel: 0,
      priceMonthly: 0,
      priceYearly: 0,
      currency: "INR",
      maxListings: 1,
      allowContactDisplay: false,
      allowFloatingButtons: false,
      allowPremiumTemplates: false,
      allowGallery: false,
      allowTestimonials: false,
      allowedTemplates: JSON.stringify(["classic-directory"]),
      featuresJson: JSON.stringify([
        "1 Business Portfolio Listing",
        "Classic Directory Template",
        "SEO Meta & Schema.org Indexing",
        "Preview Premium Templates & Features (Publish Requires Upgrade)",
      ]),
      isActive: true,
    },
    create: {
      slug: "basic",
      name: "Basic",
      tagline: "Essential Directory & Starter Portfolio",
      description:
        "Get discovered in the BizFolio directory with a clean starter portfolio page and search-engine indexing.",
      tierLevel: 0,
      priceMonthly: 0,
      priceYearly: 0,
      currency: "INR",
      maxListings: 1,
      allowContactDisplay: false,
      allowFloatingButtons: false,
      allowPremiumTemplates: false,
      allowGallery: false,
      allowTestimonials: false,
      allowedTemplates: JSON.stringify(["classic-directory"]),
      featuresJson: JSON.stringify([
        "1 Business Portfolio Listing",
        "Classic Directory Template",
        "SEO Meta & Schema.org Indexing",
        "Preview Premium Templates & Features (Publish Requires Upgrade)",
      ]),
      isActive: true,
    },
  });

  const growthPlan = await prisma.plan.upsert({
    where: { slug: "growth-pro" },
    update: {
      name: "Growth Pro",
      tagline: "Full Contact Visibility & Modern Templates",
      description:
        "Unlock public contact details, modern portfolio website templates, photo galleries, and customer testimonials.",
      tierLevel: 1,
      priceMonthly: 499,
      priceYearly: 4990,
      currency: "INR",
      maxListings: 3,
      allowContactDisplay: true,
      allowFloatingButtons: false,
      allowPremiumTemplates: true,
      allowGallery: true,
      allowTestimonials: true,
      allowedTemplates: JSON.stringify([
        "classic-directory",
        "modern-showcase",
        "studio-minimal",
      ]),
      featuresJson: JSON.stringify([
        "Up to 3 Business Portfolio Listings",
        "Display Phone, Email, Address & Business Hours",
        "Modern Showcase & Studio Minimal Templates",
        "Project Gallery & Client Testimonials",
        "Enhanced Local SEO Schema",
      ]),
      isActive: true,
    },
    create: {
      slug: "growth-pro",
      name: "Growth Pro",
      tagline: "Full Contact Visibility & Modern Templates",
      description:
        "Unlock public contact details, modern portfolio website templates, photo galleries, and customer testimonials.",
      tierLevel: 1,
      priceMonthly: 499,
      priceYearly: 4990,
      currency: "INR",
      maxListings: 3,
      allowContactDisplay: true,
      allowFloatingButtons: false,
      allowPremiumTemplates: true,
      allowGallery: true,
      allowTestimonials: true,
      allowedTemplates: JSON.stringify([
        "classic-directory",
        "modern-showcase",
        "studio-minimal",
      ]),
      featuresJson: JSON.stringify([
        "Up to 3 Business Portfolio Listings",
        "Display Phone, Email, Address & Business Hours",
        "Modern Showcase & Studio Minimal Templates",
        "Project Gallery & Client Testimonials",
        "Enhanced Local SEO Schema",
      ]),
      isActive: true,
    },
  });

  const elitePlan = await prisma.plan.upsert({
    where: { slug: "enterprise-elite" },
    update: {
      name: "Enterprise Elite",
      tagline: "Executive Luxe Theme & Floating Call/WhatsApp",
      description:
        "Complete agency-grade business website with Executive Luxe template, floating Call & WhatsApp buttons, and featured placement.",
      tierLevel: 2,
      priceMonthly: 1499,
      priceYearly: 14990,
      currency: "INR",
      maxListings: 10,
      allowContactDisplay: true,
      allowFloatingButtons: true,
      allowPremiumTemplates: true,
      allowGallery: true,
      allowTestimonials: true,
      allowedTemplates: JSON.stringify([
        "classic-directory",
        "modern-showcase",
        "studio-minimal",
        "executive-luxe",
      ]),
      featuresJson: JSON.stringify([
        "Up to 10 Business Portfolio Listings",
        "All Templates Including Executive Luxe",
        "Floating Fixed Call & WhatsApp Action Buttons",
        "Full Public Contact Details & Map Coordinates",
        "Featured Badge & Priority Directory Ranking",
      ]),
      isActive: true,
    },
    create: {
      slug: "enterprise-elite",
      name: "Enterprise Elite",
      tagline: "Executive Luxe Theme & Floating Call/WhatsApp",
      description:
        "Complete agency-grade business website with Executive Luxe template, floating Call & WhatsApp buttons, and featured placement.",
      tierLevel: 2,
      priceMonthly: 1499,
      priceYearly: 14990,
      currency: "INR",
      maxListings: 10,
      allowContactDisplay: true,
      allowFloatingButtons: true,
      allowPremiumTemplates: true,
      allowGallery: true,
      allowTestimonials: true,
      allowedTemplates: JSON.stringify([
        "classic-directory",
        "modern-showcase",
        "studio-minimal",
        "executive-luxe",
      ]),
      featuresJson: JSON.stringify([
        "Up to 10 Business Portfolio Listings",
        "All Templates Including Executive Luxe",
        "Floating Fixed Call & WhatsApp Action Buttons",
        "Full Public Contact Details & Map Coordinates",
        "Featured Badge & Priority Directory Ranking",
      ]),
      isActive: true,
    },
  });

  // 2. Sync Super Admin from .env
  const adminEmail = (process.env.SUPER_ADMIN_EMAIL || "superadmin@bizfolio.com").toLowerCase();
  const adminPassword = process.env.SUPER_ADMIN_PASSWORD || "SuperAdmin@2026!";
  const adminName = process.env.SUPER_ADMIN_NAME || "Platform Super Admin";
  const adminPhone = process.env.SUPER_ADMIN_PHONE || "+91 9876543210";
  const adminHash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      profileName: adminName,
      phone: adminPhone,
      passwordHash: adminHash,
      role: "SUPER_ADMIN",
      emailVerified: true,
      isActive: true,
      planId: elitePlan.id,
    },
    create: {
      email: adminEmail,
      username: "superadmin",
      profileName: adminName,
      phone: adminPhone,
      passwordHash: adminHash,
      role: "SUPER_ADMIN",
      emailVerified: true,
      isActive: true,
      planId: elitePlan.id,
      bio: "Platform Super Administrator",
      city: "Kochi",
    },
  });

  // 3. Seed Sample Customer Accounts & Published Business Portfolios for immediate directory showcase
  const demoPasswordHash = await bcrypt.hash("Demo@1234", 10);

  const demoOwner1 = await prisma.user.upsert({
    where: { email: "arjun.menon@malabarinteriors.in" },
    update: {},
    create: {
      email: "arjun.menon@malabarinteriors.in",
      username: "arjunmenon",
      profileName: "Arjun Menon",
      phone: "+91 9847011223",
      profilePhoto:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
      bio: "Principal Architect & Interior Design Consultant based in Kochi.",
      city: "Kochi",
      companyRole: "Founder & Principal Designer",
      passwordHash: demoPasswordHash,
      role: "CUSTOMER",
      emailVerified: true,
      isActive: true,
      planId: elitePlan.id,
    },
  });

  const demoOwner2 = await prisma.user.upsert({
    where: { email: "priya.nair@keralaspicecraft.com" },
    update: {},
    create: {
      email: "priya.nair@keralaspicecraft.com",
      username: "priyanair",
      profileName: "Priya Nair",
      phone: "+91 9895044556",
      profilePhoto:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      bio: "Artisanal spice exporter and culinary brand curator.",
      city: "Thiruvananthapuram",
      companyRole: "Managing Director",
      passwordHash: demoPasswordHash,
      role: "CUSTOMER",
      emailVerified: true,
      isActive: true,
      planId: growthPlan.id,
    },
  });

  const demoOwner3 = await prisma.user.upsert({
    where: { email: "rahul.verma@vermadigital.in" },
    update: {},
    create: {
      email: "rahul.verma@vermadigital.in",
      username: "rahulverma",
      profileName: "Rahul Verma",
      phone: "+91 9820077889",
      bio: "Independent IT & Cloud Consultant.",
      city: "Bengaluru",
      companyRole: "Lead Consultant",
      passwordHash: demoPasswordHash,
      role: "CUSTOMER",
      emailVerified: true,
      isActive: true,
      planId: basicPlan.id,
    },
  });

  await prisma.business.upsert({
    where: { slug: "malabar-bespoke-interiors" },
    update: {},
    create: {
      ownerId: demoOwner1.id,
      slug: "malabar-bespoke-interiors",
      businessName: "Malabar Bespoke Interiors",
      tagline: "Architectural Space Planning & Luxury Commercial Design",
      category: "Architecture & Interiors",
      description:
        "Malabar Bespoke Interiors crafts timeless residential villas, boutique hotels, and executive workspaces across South India. From 3D spatial visualization to turnkey execution, our studio delivers precision craftsmanship.",
      logoUrl:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=300&q=80",
      coverImageUrl:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
      city: "Kochi",
      state: "Kerala",
      country: "India",
      address: "42 Marine Drive Avenue, Ernakulam",
      postalCode: "682031",
      businessHours: "Mon - Sat: 9:30 AM - 6:30 PM",
      contactEmail: "studio@malabarinteriors.in",
      contactPhone: "+91 9847011223",
      whatsappNumber: "+919847011223",
      websiteUrl: "https://malabarinteriors.example.com",
      templateId: "executive-luxe",
      accentColor: "#122048",
      showContactDetails: true,
      enableFloatingCall: true,
      enableFloatingWhatsapp: true,
      servicesJson: JSON.stringify([
        {
          title: "Turnkey Villa Interiors",
          description: "End-to-end architectural detailing, custom millwork, and curated lighting.",
          price: "From ₹1,800 / sq.ft",
        },
        {
          title: "Executive Office Suites",
          description: "Acoustic-engineered corporate headquarters and boardrooms.",
          price: "Custom Quote",
        },
        {
          title: "Hospitality & Boutique Resorts",
          description: "Heritage-inspired luxury resort interiors tailored for coastal climates.",
          price: "Project Based",
        },
      ]),
      galleryJson: JSON.stringify([
        {
          url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
          caption: "Backwater Residence Living Pavilion",
        },
        {
          url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
          caption: "Marine Drive Executive Lounge",
        },
      ]),
      testimonialsJson: JSON.stringify([
        {
          author: "Vikramaditya Kurup",
          role: "Managing Partner, Kurup Holdings",
          quote:
            "Their attention to natural light and teak joinery transformed our Kochi headquarters.",
          rating: 5,
        },
      ]),
      seoTitle: "Malabar Bespoke Interiors | Luxury Interior Designers in Kochi, Kerala",
      seoDescription:
        "Award-winning architecture and turnkey interior design studio in Kochi, Kerala. Residential villas, corporate offices, and hospitality spaces.",
      seoKeywords: "interior designers Kochi, luxury architecture Kerala, turnkey interiors",
      status: "PUBLISHED",
      isFeatured: true,
      isVerified: true,
      viewCount: 342,
    },
  });

  await prisma.business.upsert({
    where: { slug: "kerala-spice-craft-exports" },
    update: {},
    create: {
      ownerId: demoOwner2.id,
      slug: "kerala-spice-craft-exports",
      businessName: "Kerala SpiceCraft Exports",
      tagline: "Single-Origin Malabar Pepper, Cardamom & Organic Botanicals",
      category: "Food & Agriculture",
      description:
        "Partnering directly with 140+ regenerative farms in Idukki and Wayanad, Kerala SpiceCraft supplies export-grade Tellicherry black pepper, green cardamom, and cold-pressed essential oils to gourmet brands worldwide.",
      logoUrl:
        "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=300&q=80",
      coverImageUrl:
        "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=1400&q=80",
      city: "Thiruvananthapuram",
      state: "Kerala",
      country: "India",
      address: "18 Spice Trade Enclave, Kowdiar",
      postalCode: "695003",
      businessHours: "Mon - Fri: 9:00 AM - 6:00 PM",
      contactEmail: "trade@keralaspicecraft.com",
      contactPhone: "+91 9895044556",
      whatsappNumber: "+919895044556",
      templateId: "modern-showcase",
      accentColor: "#122048",
      showContactDetails: true,
      enableFloatingCall: false,
      enableFloatingWhatsapp: false,
      servicesJson: JSON.stringify([
        {
          title: "Bulk Export Lots (FOB / CIF)",
          description: "ISO-certified, lab-tested spice consignments for international wholesalers.",
          price: "MOQ 250 kg",
        },
        {
          title: "Private Label Packaging",
          description: "Custom retail jars and pouches for gourmet supermarkets.",
          price: "MOQ 1,000 units",
        },
      ]),
      galleryJson: JSON.stringify([
        {
          url: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=900&q=80",
          caption: "Sun-dried Idukki Cardamom & Peppercorns",
        },
      ]),
      testimonialsJson: JSON.stringify([
        {
          author: "Elena Rostova",
          role: "Head Buyer, EuroGourmet",
          quote: "Consistent aroma and moisture grading across every container shipment.",
          rating: 5,
        },
      ]),
      seoTitle: "Kerala SpiceCraft Exports | Organic Spice Suppliers in Kerala",
      seoDescription:
        "Direct-from-farm organic spices, Tellicherry black pepper, and green cardamom exporters in Thiruvananthapuram, Kerala.",
      seoKeywords: "Kerala spice exporter, Tellicherry pepper wholesale, Idukki cardamom",
      status: "PUBLISHED",
      isFeatured: true,
      isVerified: true,
      viewCount: 189,
    },
  });

  await prisma.business.upsert({
    where: { slug: "verma-cloud-advisory" },
    update: {},
    create: {
      ownerId: demoOwner3.id,
      slug: "verma-cloud-advisory",
      businessName: "Verma Cloud Advisory",
      tagline: "Pragmatic Cloud Migration & DevOps Engineering",
      category: "IT & Software Services",
      description:
        "Helping mid-sized SaaS teams modernize legacy infrastructure, reduce cloud spend by 30%, and automate CI/CD pipelines.",
      city: "Bengaluru",
      state: "Karnataka",
      country: "India",
      templateId: "classic-directory",
      accentColor: "#122048",
      showContactDetails: false,
      enableFloatingCall: false,
      enableFloatingWhatsapp: false,
      servicesJson: JSON.stringify([
        {
          title: "Cloud Cost Audit",
          description: "Comprehensive 10-day infrastructure audit with actionable savings roadmap.",
          price: "₹35,000 flat",
        },
        {
          title: "Kubernetes & CI/CD Setup",
          description: "Production-hardened deployments with zero-downtime rollbacks.",
          price: "Retainer",
        },
      ]),
      seoTitle: "Verma Cloud Advisory | DevOps & Cloud Consultants in Bengaluru",
      seoDescription:
        "Cloud migration, DevOps automation, and infrastructure cost optimization consulting in Bengaluru.",
      seoKeywords: "DevOps consultant Bengaluru, cloud audit India",
      status: "PUBLISHED",
      isFeatured: false,
      isVerified: true,
      viewCount: 74,
    },
  });

  console.log("Seed completed successfully.");
  console.log("Plans seeded:", basicPlan.slug, growthPlan.slug, elitePlan.slug);
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
