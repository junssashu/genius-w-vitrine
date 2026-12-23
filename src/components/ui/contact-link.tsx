import { isDemo } from "@/lib/demo";
import { cn } from "@/lib/cn";

type Props = { kind: "mailto" | "tel"; value: string; className?: string };

/** An email address or phone number: a link on the real site, plain text in the demo, where both are samples. */
export const ContactLink = ({ kind, value, className }: Props) =>
  isDemo ? (
    <span className={className}>{value}</span>
  ) : (
    <a href={`${kind}:${value.replace(/\s/g, "")}`} className={cn("link-underline", className)}>
      {value}
    </a>
  );
