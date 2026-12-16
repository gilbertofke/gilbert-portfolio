import type { Lens, Project } from "@/lib/types";

export const lensLabels: Record<Lens, string> = {
  ai: "AI systems and MLOps",
  infra: "AI infrastructure and integrations",
  backend: "Backend and data services",
  fullstack: "Web applications",
};

export const projects: Project[] = [
  {
    slug: "raeasy-core",
    title: "RaEasy Core",
    oneLiner:
      "An early open-source pipeline that masks structured identifiers before a local model reads a sales call, and records what each task takes.",
    lens: "ai",
    kind: "personal",
    role: "Designer and builder",
    stack: ["Python", "FastAPI", "Ollama", "PII masking", "Evaluation"],
    shows:
      "Masking before inference, field extraction with an open-weight model, per-task token and time logging, and an evaluation on held-out data.",
    problem:
      "Teams want AI on their sales calls without sending customer details to a public tool or paying for heavy infrastructure.",
    architecture:
      "Plain code masks structured identifiers first. A local open-weight model then extracts six sales fields from the masked text. Each task is logged with its tokens and seconds, and results go to a mock CRM file.",
    outcome:
      "On 200 held-out synthetic calls, no structured identifier survived masking and 161 calls had all six fields correct (80.5%).",
    limits:
      "Early build, measured on synthetic data only. Names are masked only after a cue phrase, and 29.8% of them survived.",
    links: { github: "https://github.com/gilbertofke/raeasy-core" },
    status: "building",
    featured: true,
  },
];
