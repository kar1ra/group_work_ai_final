import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { cn } from "@/lib/utils";

export function MathContent({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("math-content text-sm", className)}>
      <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: false }]]}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
