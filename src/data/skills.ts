import type { SkillGroup } from "@/lib/types";

// Tool names match the Tech stack table in the GitHub profile README.
// Held back until true: "Multi-GPU tensor parallelism" and
// "Open-source contributions" (add after the first upstream fix, Day 27).
export const skillGroups: SkillGroup[] = [
  {
    id: "serving",
    title: "Serving and adapting models",
    summary:
      "Running open and hosted models efficiently, and knowing what each request costs.",
    core: ["Ollama", "vLLM", "LiteLLM"],
  },
  {
    id: "agents",
    title: "Agents and retrieval",
    summary:
      "Agent runtimes and retrieval that stay grounded in real documents.",
    core: ["LangGraph", "LangChain"],
    secondary: ["RAG and vector search"],
  },
  {
    id: "delivery",
    title: "Containers, cloud and delivery",
    summary:
      "Services a team can run on its own infrastructure or in the cloud.",
    core: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Linux", "Git", "Vercel"],
  },
  {
    id: "evidence",
    title: "Cost, quality and evidence",
    summary:
      "Monitoring, cost tracking and evaluation, so every claim has a number behind it.",
    core: ["Prometheus", "Grafana", "Pytest"],
    secondary: ["Held-out evaluation"],
  },
  {
    id: "services",
    title: "Services and data",
    summary:
      "Reliable services, from ingest to storage, with documentation a team can take over.",
    core: ["Python", "TypeScript", "JavaScript", "Bash", "FastAPI", "Django", "Node.js", "Next.js", "React", "Tailwind CSS", "PostgreSQL", "MongoDB", "MySQL", "Redis", "Kafka"],
    secondary: ["REST APIs and webhooks", "Technical documentation"],
  },
  {
    id: "business",
    title: "Business systems and industry",
    summary: "Where I have applied this work, in local and global settings.",
    core: ["Zoho", "n8n"],
    secondary: ["CRM and business automation", "Conversational commerce"],
  },
];
