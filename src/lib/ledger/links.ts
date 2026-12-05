import { previewPathPrefix } from "@/lib/preview-path-prefix";

export function fundUrl(kind: "give" | "spend", programId: string): string {
  return absolutePath(`/${kind}/${programId}`);
}

export function joinUrl(code: string, token: string): string {
  return absolutePath(`/join/${code}/${token}`);
}

function absolutePath(path: string): string {
  if (typeof window === "undefined") return path;
  const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
  return `${window.location.origin}${prefix}${path}`;
}
