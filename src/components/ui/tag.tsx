import { SiteLink } from "@/components/ui/site-link";

type TagProps = {
  label: string;
};

const tagClassName =
  "inline-flex items-center rounded-full border-normal border-rule bg-panel px-3 py-1 text-size-sm text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rule";

export function Tag({ label }: TagProps) {
  return (
    <SiteLink className={tagClassName} href={`/tags/${encodeURIComponent(label)}`}>{label}</SiteLink>
  );
}
