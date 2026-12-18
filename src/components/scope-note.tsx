import { AlertTriangle } from "lucide-react";

interface ScopeNoteProps {
  title: string;
  body: string;
  emphasis?: "default" | "green";
}

export function ScopeNote({
  title,
  body,
  emphasis = "default",
}: ScopeNoteProps) {
  return (
    <aside
      aria-label={title}
      className={`rounded-[8px] bg-[#1a1a1a] p-6 ${
        emphasis === "green"
          ? "border-2 border-[#00d992]"
          : "border-[3px] border-[#3d3a39]"
      }`}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-[#00d992]"
        />
        <div>
          <p className="text-[14px] font-semibold uppercase leading-[20px] tracking-[2.52px] text-[#ffffff]">
            {title}
          </p>
          <p className="mt-2 text-[16px] leading-[26px] text-[#f2f2f2]">
            {body}
          </p>
        </div>
      </div>
    </aside>
  );
}
