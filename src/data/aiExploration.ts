import type { AiExplorationConfig } from "../types/portfolio";

export const AI_EXPLORATION: AiExplorationConfig = {
  framingNote:
    "An ongoing personal learning and experimentation track alongside B.Tech CSE (AI & ML) coursework—focused on understanding model behaviour, prompting patterns, and coding-agent workflows rather than claiming affiliation, certification, or professional mastery.",
  dimensions: [
    {
      id: "models",
      label: "AI Models",
      roleDescription:
        "Studying foundation model reasoning, multimodal understanding, and hosted vs. open inference tradeoffs.",
    },
    {
      id: "agents",
      label: "Coding Agents",
      roleDescription:
        "Testing how AI coding companions plan edits, invoke repository tools, and rely on human verification.",
    },
    {
      id: "workflows",
      label: "Prompting & Workflows",
      roleDescription:
        "Designing structured prompts and iterative experimentation pipelines that connect models to practical interfaces.",
    },
  ],
  areas: [
    {
      id: "openai-gpt",
      title: "OpenAI / GPT & ChatGPT",
      dimension: "models",
      focusTag: "Model Exploration",
      question:
        "How do prompt structure and explicit constraints shape reasoning clarity and code generation quality?",
      summary:
        "Exploring structured prompting, reasoning workflows, and practical text and code generation patterns using ChatGPT and GPT-family models.",
      ecosystems: ["OpenAI / GPT", "ChatGPT"],
      relatedContext: ["Prompt design", "API integration patterns"],
    },
    {
      id: "anthropic-claude",
      title: "Anthropic Claude",
      dimension: "agents",
      focusTag: "Reasoning & Coding Workflows",
      question:
        "How can long-context synthesis support multi-step technical planning while keeping system structure clear?",
      summary:
        "Experimenting with long-context reasoning, careful task decomposition, and guided coding assistance across complex builds.",
      ecosystems: ["Anthropic Claude"],
      relatedContext: ["Long-context reasoning", "Developer workflows"],
    },
    {
      id: "google-gemini",
      title: "Google Gemini",
      dimension: "models",
      focusTag: "Multimodal & Developer Ecosystem",
      question:
        "Where do multimodal inputs and tool calling fit naturally into interactive web and student prototyping workflows?",
      summary:
        "Testing multimodal understanding, tool use, and rapid prototyping workflows within Google's Gemini ecosystem.",
      ecosystems: ["Google Gemini"],
      relatedContext: ["Multimodal prompts", "Tool use"],
    },
    {
      id: "agents-tooling",
      title: "AI Agents & Coding Companions",
      dimension: "agents",
      focusTag: "Active Exploration",
      question:
        "Where do coding agents accelerate iteration—and where is human architectural judgement and verification essential?",
      summary:
        "Investigating how agentic tools plan tasks, coordinate file edits, invoke checks, and fit into human-directed software development.",
      ecosystems: ["Google Antigravity", "Codex"],
      relatedContext: ["Tool orchestration", "Autonomous coding workflows"],
    },
    {
      id: "llm-apps",
      title: "Prompt Engineering & Application Workflows",
      dimension: "workflows",
      focusTag: "Application Patterns",
      question:
        "How do structured outputs and iterative prompt workflows turn exploratory concepts into usable interfaces?",
      summary:
        "Exploring conversational interfaces, domain assistants, structured output pipelines, and visual experimentation tools connected to web workflows.",
      ecosystems: ["Prompt engineering", "Google Flow", "FreeLLMAPI"],
      relatedContext: ["Structured outputs", "Assistant UX"],
    },
    {
      id: "local-hosted",
      title: "Local, Open & Hosted Models",
      dimension: "models",
      focusTag: "Inference Tradeoffs",
      question:
        "How do locally run transformer pipelines compare with hosted and open-weight endpoints across latency and control?",
      summary:
        "Comparing locally executed models and transformer pipelines against hosted API models and open endpoints across latency, privacy, and task fit.",
      ecosystems: ["DistilBERT / PyTorch", "NVIDIA Nemotron", "FreeLLMAPI"],
      relatedContext: ["Hosted vs. local inference", "NLP pipelines"],
    },
  ],
};
