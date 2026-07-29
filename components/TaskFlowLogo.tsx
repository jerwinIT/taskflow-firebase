import Link from "next/link";

interface TaskFlowLogoProps {
  showText?: boolean;
  href?: string;
  className?: string;
}

export default function TaskFlowLogo({
  showText = true,
  href = "/",
  className = "",
}: TaskFlowLogoProps) {
  const logo = (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-flow text-paper shadow-sm">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h4l3 3 7-7" />
        </svg>
      </div>

      {showText && (
        <div className="leading-none">
          <p className="text-xl font-semibold tracking-tight text-ink">
            Task<span className="text-flow">Flow</span>
          </p>

          <p className="text-xs uppercase tracking-[0.18em] text-ink/50">
            Personal Task Manager
          </p>
        </div>
      )}
    </div>
  );

  return href ? <Link href={href}>{logo}</Link> : logo;
}