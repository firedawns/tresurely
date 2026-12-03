import { previewPathPrefix } from "@/lib/preview-path-prefix";

export function fundUrl(kind: "give" | "spend", programId: string): string {
  const path = `/${kind}/${programId}`;
  if (typeof window === "undefined") return path;
  const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
  return `${window.location.origin}${prefix}${path}`;
}
