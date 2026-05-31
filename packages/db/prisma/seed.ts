import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create super admin
  const passwordHash = await bcrypt.hash("Admin@123456", 12);
  const admin = await db.user.upsert({
    where: { email: "admin@structurepro.com" },
    update: {},
    create: {
      email: "admin@structurepro.com",
      name: "Super Admin",
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
      emailVerified: new Date(),
    },
  });
  console.log("✅ Admin user created:", admin.email);

  // Create editor
  const editorHash = await bcrypt.hash("Editor@123456", 12);
  const editor = await db.user.upsert({
    where: { email: "editor@structurepro.com" },
    update: {},
    create: {
      email: "editor@structurepro.com",
      name: "Content Editor",
      passwordHash: editorHash,
      role: "EDITOR",
      isActive: true,
      emailVerified: new Date(),
    },
  });
  console.log("✅ Editor user created:", editor.email);

  // Create tags
  const tags = ["Infrastructure", "Sustainable", "Urban", "Highway", "Water Management", "Innovation"];
  for (const name of tags) {
    await db.tag.upsert({
      where: { slug: name.toLowerCase().replace(/\s+/g, "-") },
      update: {},
      create: {
        name,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
      },
    });
  }
  console.log("✅ Tags created");

  // Create sample projects
  const projects = [
    {
      title: "Golden Gate Bridge Renovation",
      slug: "golden-gate-bridge-renovation",
      excerpt: "Comprehensive seismic retrofit and structural reinforcement of the iconic Golden Gate Bridge.",
      description: "This landmark project involved extensive seismic retrofitting and structural reinforcement work on one of the world's most iconic bridges. Our team conducted detailed structural assessments, designed innovative retrofit solutions, and managed the complex logistics of working on an active transportation corridor. The project included installation of seismic isolation bearings, replacement of aging steel components, and implementation of advanced monitoring systems.",
      category: "BRIDGE" as const,
      status: "PUBLISHED" as const,
      featured: true,
      clientName: "Golden Gate Bridge District",
      location: "San Francisco, CA",
      startDate: new Date("2023-01-15"),
      endDate: new Date("2024-06-30"),
      budget: 45000000,
      value: 52000000,
      createdById: admin.id,
      publishedAt: new Date(),
      metaTitle: "Golden Gate Bridge Renovation | StructurePro",
      metaDesc: "Comprehensive seismic retrofit and structural reinforcement project on the iconic Golden Gate Bridge.",
    },
    {
      title: "Metro City Highway Expansion",
      slug: "metro-city-highway-expansion",
      excerpt: "Expanding the I-95 corridor with 3 additional lanes and advanced traffic management systems.",
      description: "A major infrastructure upgrade project expanding the I-95 corridor to accommodate growing traffic demands. This project involved comprehensive planning, environmental impact assessments, and innovative construction techniques to minimize disruption. Key features include smart traffic management integration, sustainable drainage systems, and noise barrier installations along residential corridors.",
      category: "HIGHWAY" as const,
      status: "PUBLISHED" as const,
      featured: false,
      clientName: "State Department of Transportation",
      location: "Baltimore, MD",
      startDate: new Date("2022-06-01"),
      endDate: new Date("2024-12-31"),
      budget: 120000000,
      value: 135000000,
      createdById: admin.id,
      publishedAt: new Date(),
      metaTitle: "Metro City Highway Expansion | StructurePro",
      metaDesc: "Major I-95 corridor expansion with smart traffic management integration.",
    },
    {
      title: "Riverside Water Treatment Plant",
      slug: "riverside-water-treatment-plant",
      excerpt: "State-of-the-art water treatment facility serving 500,000 residents with advanced purification technology.",
      description: "Design and construction of a cutting-edge water treatment facility capable of processing 50 million gallons per day. This project incorporates the latest membrane bioreactor technology, automated SCADA control systems, and renewable energy integration. The facility serves as a model for sustainable water infrastructure and has received multiple engineering excellence awards.",
      category: "WATER" as const,
      status: "PUBLISHED" as const,
      featured: true,
      clientName: "Riverside Municipal Water Authority",
      location: "Riverside, CA",
      startDate: new Date("2021-09-01"),
      endDate: new Date("2023-08-31"),
      budget: 85000000,
      value: 92000000,
      createdById: admin.id,
      publishedAt: new Date(),
      metaTitle: "Riverside Water Treatment Plant | StructurePro",
      metaDesc: "State-of-the-art water treatment facility using advanced purification technology.",
    },
    {
      title: "Downtown Commercial Tower",
      slug: "downtown-commercial-tower",
      excerpt: "45-story mixed-use commercial tower featuring sustainable design and seismic isolation technology.",
      description: "Structural engineering services for a landmark 45-story mixed-use tower in the heart of downtown. Our team developed innovative foundation solutions for the challenging urban site and implemented advanced seismic isolation technology. The building features a distinctive diagrid structural system that reduces steel usage by 20% while providing exceptional lateral stiffness.",
      category: "BUILDING" as const,
      status: "PUBLISHED" as const,
      featured: false,
      clientName: "Apex Development Corp",
      location: "Seattle, WA",
      startDate: new Date("2020-03-01"),
      endDate: new Date("2023-01-15"),
      budget: 380000000,
      value: 420000000,
      createdById: admin.id,
      publishedAt: new Date(),
    },
    {
      title: "Alpine Railway Tunnel",
      slug: "alpine-railway-tunnel",
      excerpt: "15km twin-bore tunnel through challenging alpine terrain connecting two major metropolitan regions.",
      description: "An ambitious tunneling project through complex alpine geology, connecting two major urban centers and cutting travel time by 45 minutes. The project utilized state-of-the-art tunnel boring machines and required innovative geotechnical solutions for varying rock conditions. Comprehensive environmental protection measures were implemented throughout construction.",
      category: "TUNNEL" as const,
      status: "PUBLISHED" as const,
      featured: true,
      clientName: "National Rail Authority",
      location: "Swiss Alps",
      startDate: new Date("2019-01-01"),
      endDate: new Date("2023-12-31"),
      budget: 2800000000,
      value: 3100000000,
      createdById: admin.id,
      publishedAt: new Date(),
    },
  ];

  for (const project of projects) {
    await db.project.upsert({
      where: { slug: project.slug },
      update: {},
      create: {
        ...project,
        budget: project.budget ? project.budget : undefined,
        value: project.value ? project.value : undefined,
        features: {
          create: [
            { label: "Project Duration", value: "18 months" },
            { label: "Team Size", value: "45 engineers" },
            { label: "Safety Record", value: "Zero incidents" },
          ],
        },
      },
    });
  }
  console.log("✅ Sample projects created");

  // Create sample blog posts
  const posts = [
    {
      title: "The Future of Sustainable Bridge Engineering",
      slug: "future-sustainable-bridge-engineering",
      excerpt: "Exploring innovative materials and design approaches that are reshaping how we build bridges for the next century.",
      content: `# The Future of Sustainable Bridge Engineering\n\nBridge engineering is at an inflection point. As climate change reshapes our understanding of structural loads and environmental impact becomes a central concern, engineers are developing revolutionary approaches to bridge design and construction.\n\n## New Materials Changing the Game\n\nCarbon fiber reinforced polymers (CFRP) are increasingly replacing traditional steel in many structural applications. These materials offer superior strength-to-weight ratios and extraordinary corrosion resistance, dramatically extending service life while reducing maintenance costs.\n\n## Digital Twin Technology\n\nModern bridge projects increasingly incorporate digital twin technology from the earliest design phases. These sophisticated virtual models enable real-time performance monitoring, predictive maintenance, and rapid response to structural changes.\n\n## Looking Forward\n\nThe bridges we build today will serve communities for the next 100 years. By embracing sustainable materials, digital tools, and thoughtful design, we can create infrastructure that serves both people and the planet.`,
      status: "PUBLISHED" as const,
      featured: true,
      authorId: admin.id,
      publishedAt: new Date(),
      readingTime: 7,
    },
    {
      title: "Understanding Seismic Retrofitting: A Complete Guide",
      slug: "understanding-seismic-retrofitting-complete-guide",
      excerpt: "A comprehensive overview of modern seismic retrofitting techniques for existing structures in earthquake-prone regions.",
      content: `# Understanding Seismic Retrofitting\n\nMillions of buildings and bridges were constructed before modern seismic design codes. Retrofitting these structures represents one of the most challenging and important areas of structural engineering today.\n\n## Why Retrofitting Matters\n\nEarthquakes remain one of the most destructive natural hazards. The 1994 Northridge earthquake caused over $20 billion in damages, largely to structures built under older codes. Modern retrofitting techniques can dramatically reduce this vulnerability.\n\n## Key Techniques\n\n**Base Isolation**: Installing isolators between the structure and its foundation allows the ground to move while the building remains relatively stationary.\n\n**Moment Frames**: Adding steel moment-resisting frames provides additional lateral load resistance.\n\n**Shear Walls**: Reinforced concrete or steel shear walls added to existing structures significantly improve seismic performance.\n\n## Conclusion\n\nSeismic retrofitting represents a crucial investment in community resilience. With proper assessment and modern techniques, even older structures can achieve excellent seismic performance.`,
      status: "PUBLISHED" as const,
      featured: false,
      authorId: editor.id,
      publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      readingTime: 12,
    },
    {
      title: "Water Infrastructure Crisis: Engineering Solutions for the 21st Century",
      slug: "water-infrastructure-crisis-engineering-solutions",
      excerpt: "Examining the global water infrastructure challenge and the engineering innovations being deployed to address it.",
      content: `# Water Infrastructure Crisis\n\nThe world faces a growing water infrastructure crisis. Aging pipes, treatment plants built decades ago, and increasing demand from growing populations are straining systems designed for a different era.\n\n## The Scale of the Problem\n\nIn the United States alone, the EPA estimates that water infrastructure investment needs exceed $600 billion over the next 20 years. Globally, the number is staggering.\n\n## Engineering Innovations\n\nAdvanced pipe lining technologies allow rehabilitation of deteriorated pipes without excavation. Smart monitoring systems detect leaks in real time. New membrane technologies dramatically improve treatment efficiency.\n\n## Sustainable Solutions\n\nWater reuse, aquifer storage and recovery, and integrated watershed management are becoming mainstream. The engineering profession is rising to meet this critical challenge.`,
      status: "PUBLISHED" as const,
      featured: true,
      authorId: admin.id,
      publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      readingTime: 9,
    },
  ];

  for (const post of posts) {
    await db.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    });
  }
  console.log("✅ Sample blog posts created");

  // Create job postings
  const jobs = [
    {
      title: "Senior Structural Engineer",
      slug: "senior-structural-engineer",
      department: "Structural Engineering",
      location: "San Francisco, CA",
      type: "full-time",
      remote: false,
      description: "We are seeking an experienced Senior Structural Engineer to lead complex infrastructure projects...",
      requirements: "PE License required. 8+ years of experience in structural engineering. Proficiency in SAP2000, ETABS, and AutoCAD. Strong knowledge of ASCE 7 and ACI 318.",
      salaryMin: 120000,
      salaryMax: 160000,
      isActive: true,
    },
    {
      title: "Geotechnical Engineer",
      slug: "geotechnical-engineer",
      department: "Geotechnical Division",
      location: "New York, NY",
      type: "full-time",
      remote: false,
      description: "Join our geotechnical team working on foundation design and ground improvement projects...",
      requirements: "MS in Geotechnical Engineering preferred. 5+ years experience. Experience with slope stability analysis and foundation design.",
      salaryMin: 95000,
      salaryMax: 130000,
      isActive: true,
    },
    {
      title: "Project Manager - Infrastructure",
      slug: "project-manager-infrastructure",
      department: "Project Management",
      location: "Remote",
      type: "full-time",
      remote: true,
      description: "Lead multi-disciplinary infrastructure projects from inception to completion...",
      requirements: "PMP certification preferred. 10+ years in civil engineering project management. Experience managing projects >$50M.",
      salaryMin: 140000,
      salaryMax: 180000,
      isActive: true,
    },
  ];

  for (const job of jobs) {
    await db.jobPosting.upsert({
      where: { slug: job.slug },
      update: {},
      create: job,
    });
  }
  console.log("✅ Job postings created");

  // Create site settings
  const settings = [
    { key: "site_name", value: "StructurePro Engineering", group: "general" },
    { key: "site_tagline", value: "Building Tomorrow's Infrastructure Today", group: "general" },
    { key: "contact_email", value: "info@structurepro.com", group: "contact" },
    { key: "contact_phone", value: "+1 (415) 555-0100", group: "contact" },
    { key: "contact_address", value: "123 Engineering Plaza, San Francisco, CA 94102", group: "contact" },
    { key: "linkedin_url", value: "https://linkedin.com/company/structurepro", group: "social" },
    { key: "twitter_url", value: "https://twitter.com/structurepro", group: "social" },
    { key: "footer_text", value: "© 2026 StructurePro Engineering. All rights reserved.", group: "general" },
  ];

  for (const setting of settings) {
    await db.siteSetting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }
  console.log("✅ Site settings created");

  // Create sample leads
  const leads = [
    {
      name: "James Wilson",
      email: "james.wilson@techcorp.com",
      phone: "+1-555-0234",
      company: "TechCorp Industries",
      message: "We need structural engineering services for a new 20-story office building in downtown Austin.",
      projectType: "Commercial Building",
      budget: "$5M - $10M",
      status: "QUALIFIED" as const,
      priority: "HIGH" as const,
      source: "linkedin",
      assignedToId: admin.id,
    },
    {
      name: "Maria Garcia",
      email: "m.garcia@cityworks.gov",
      phone: "+1-555-0345",
      company: "City of Austin",
      message: "Requesting proposals for bridge inspection and rehabilitation services for 15 municipal bridges.",
      projectType: "Bridge Inspection",
      budget: "$2M - $5M",
      status: "PROPOSAL_SENT" as const,
      priority: "URGENT" as const,
      source: "website",
      assignedToId: admin.id,
    },
    {
      name: "Robert Chen",
      email: "r.chen@devgroup.com",
      company: "Premier Development Group",
      message: "Looking for geotechnical and foundation engineering for a residential development project.",
      projectType: "Residential Development",
      budget: "$500K - $1M",
      status: "NEW" as const,
      priority: "MEDIUM" as const,
      source: "referral",
    },
  ];

  for (const lead of leads) {
    await db.lead.create({ data: lead }).catch(() => {});
  }
  console.log("✅ Sample leads created");

  console.log("\n🎉 Database seeded successfully!");
  console.log("\n📋 Login credentials:");
  console.log("   Super Admin: admin@structurepro.com / Admin@123456");
  console.log("   Editor: editor@structurepro.com / Editor@123456");
}

main()
  .catch(console.error)
  .finally(() => db.$disconnect());
