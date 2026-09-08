import AgentMemoryDemo from "./AgentMemoryDemo";
import CodeReviewDemo from "./CodeReviewDemo";
import RagChatDemo from "./RagChatDemo";

export function ProjectDemo({ slug }: { slug: string }) {
  switch (slug) {
    case "ai-document-search":
      return <RagChatDemo />;
    case "ai-code-review-bot":
      return <CodeReviewDemo />;
    case "ai-agent-memory":
      return <AgentMemoryDemo />;
    default:
      return null;
  }
}