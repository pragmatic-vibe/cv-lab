import { defaultTheme } from "@/lib/cv-defaults";
import type { CVData } from "@/types/cv";

export const sampleCV: CVData = {
  personal: {
    fullName: "Alex Nguyen",
    headline: "Senior Software Engineer · Platform & Developer Experience",
    email: "alex.nguyen@example.com",
    phone: "+61 412 555 018",
    location: "Melbourne, VIC, Australia",
    website: "alexnguyen.dev",
    github: "github.com/alexnguyen",
    linkedin: "linkedin.com/in/alexnguyen",
    summary:
      "Senior software engineer with 9+ years building high-leverage platform products across fintech, design tooling and marketplaces. I specialise in TypeScript, distributed systems and developer experience, and I enjoy turning ambiguous product problems into small, reliable systems that other engineers can build on.",
  },
  experience: [
    {
      id: "exp_atlassian",
      company: "Atlassian",
      role: "Staff Software Engineer, Developer Platform",
      location: "Melbourne, AU",
      startDate: "Apr 2022",
      endDate: "",
      current: true,
      bullets: [
        {
          id: "exp_atl_b1",
          text: "Led the migration of the internal app platform to a typed plugin runtime, cutting median app bootstrap time from 4.2s to 780ms across 140+ services.",
        },
        {
          id: "exp_atl_b2",
          text: "Designed a multi-tenant event pipeline processing 1.8B events/month on AWS with idempotent consumers, exactly-once side effects and a 99.98% delivery SLO.",
        },
        {
          id: "exp_atl_b3",
          text: "Introduced golden-path observability (OpenTelemetry + Grafana) adopted by 22 teams, reducing mean time to detect incidents by 46%.",
        },
        {
          id: "exp_atl_b4",
          text: "Mentored 6 engineers and ran the platform design review guild; authored the RFC process now used across the 90-person org.",
        },
      ],
    },
    {
      id: "exp_canva",
      company: "Canva",
      role: "Senior Software Engineer",
      location: "Sydney, AU",
      startDate: "Jun 2019",
      endDate: "Mar 2022",
      current: false,
      bullets: [
        {
          id: "exp_cnv_b1",
          text: "Owned the collaborative editing layer for text elements, shipping CRDT-based conflict resolution used by 30M+ monthly editors.",
        },
        {
          id: "exp_cnv_b2",
          text: "Rebuilt asset search on top of a vector index, improving p95 query latency from 900ms to 120ms while reducing infra cost by 28%.",
        },
        {
          id: "exp_cnv_b3",
          text: "Drove the front-end performance budget programme, taking the editor's interaction-to-next-paint from 340ms to 145ms.",
        },
      ],
    },
    {
      id: "exp_rea",
      company: "REA Group",
      role: "Software Engineer",
      location: "Melbourne, AU",
      startDate: "Feb 2016",
      endDate: "May 2019",
      current: false,
      bullets: [
        {
          id: "exp_rea_b1",
          text: "Built listing-search services in Node.js and Elasticsearch serving 12M monthly users, with zero-downtime blue/green deployments.",
        },
        {
          id: "exp_rea_b2",
          text: "Introduced contract testing across 18 services, cutting integration regressions in production by roughly 60%.",
        },
      ],
    },
  ],
  projects: [
    {
      id: "prj_otel",
      name: "OTel Cost Lens",
      role: "Creator & Maintainer",
      techStack: ["TypeScript", "OpenTelemetry", "ClickHouse", "Next.js"],
      url: "https://otel-cost-lens.dev",
      repoUrl: "https://github.com/alexnguyen/otel-cost-lens",
      bullets: [
        {
          id: "prj_otel_b1",
          text: "Open-source observability cost explorer that maps trace volume to cloud spend; 1.4k GitHub stars and used by 30+ companies.",
        },
        {
          id: "prj_otel_b2",
          text: "Designed the streaming ingestion layer with backpressure and hourly rollups, sustaining 40k spans/second on a single node.",
        },
      ],
    },
    {
      id: "prj_ledger",
      name: "Ledgerline",
      role: "Founding Engineer (side project)",
      techStack: ["Go", "Postgres", "React", "Stripe"],
      url: "https://ledgerline.app",
      repoUrl: "",
      bullets: [
        {
          id: "prj_led_b1",
          text: "Double-entry bookkeeping engine for freelancers with bank-feed reconciliation; handles 200k+ transactions with auditable event sourcing.",
        },
        {
          id: "prj_led_b2",
          text: "Shipped the Stripe billing integration and onboarding flow, taking the product from prototype to 400 paying users.",
        },
      ],
    },
  ],
  skillGroups: [
    {
      id: "skg_lang",
      category: "Languages",
      skills: [
        { id: "sk_ts", name: "TypeScript", level: 5 },
        { id: "sk_go", name: "Go", level: 4 },
        { id: "sk_py", name: "Python", level: 4 },
        { id: "sk_sql", name: "SQL", level: 5 },
      ],
    },
    {
      id: "skg_web",
      category: "Frameworks",
      skills: [
        { id: "sk_react", name: "React / Next.js", level: 5 },
        { id: "sk_node", name: "Node.js", level: 5 },
        { id: "sk_graphql", name: "GraphQL", level: 3 },
        { id: "sk_rust", name: "Rust", level: 2 },
      ],
    },
    {
      id: "skg_cloud",
      category: "Cloud & DevOps",
      skills: [
        { id: "sk_aws", name: "AWS", level: 4 },
        { id: "sk_k8s", name: "Kubernetes", level: 4 },
        { id: "sk_terraform", name: "Terraform", level: 4 },
        { id: "sk_gha", name: "GitHub Actions", level: 5 },
      ],
    },
    {
      id: "skg_arch",
      category: "Architecture",
      skills: [
        { id: "sk_dist", name: "Distributed Systems", level: 5 },
        { id: "sk_obs", name: "Observability", level: 4 },
        { id: "sk_design", name: "System Design", level: 5 },
        { id: "sk_dx", name: "Developer Experience", level: 5 },
      ],
    },
  ],
  education: [
    {
      id: "edu_melb",
      institution: "University of Melbourne",
      degree: "Bachelor of Science (Honours)",
      field: "Computer Science",
      location: "Melbourne, AU",
      graduationYear: "2015",
      gpa: "H1 (78 WAM)",
      honors: "Dean's Honours List · Final-year project prize",
    },
  ],
  certifications: [
    {
      id: "cer_aws",
      name: "AWS Solutions Architect – Professional",
      issuer: "Amazon Web Services",
      year: "2023",
    },
    {
      id: "cer_cka",
      name: "Certified Kubernetes Administrator (CKA)",
      issuer: "CNCF",
      year: "2022",
    },
  ],
  languages: [
    {
      id: "lan_en",
      name: "English",
      proficiency: "Full professional",
      credential: "IELTS 8.0",
    },
    {
      id: "lan_vi",
      name: "Vietnamese",
      proficiency: "Native",
      credential: "",
    },
  ],
  customSections: [
    {
      id: "cus_oss",
      title: "Open Source & Speaking",
      entries: [
        {
          id: "cue_oss1",
          title: "tRPC contributor",
          subtitle: "Core types and error formatting",
          date: "2021 – 2023",
          description:
            "Merged 14 pull requests across the router type inference and error formatting packages.",
        },
        {
          id: "cue_oss2",
          title: "Speaker, DDD Melbourne",
          subtitle: "\"Small Systems, Long Lives\"",
          date: "2023",
          description:
            "Talk on designing platform primitives that survive team turnover, attended by 400+ engineers.",
        },
      ],
    },
  ],
  theme: defaultTheme,
};
