import { browserPathPrefix, combinePathPrefix } from "@/lib/preview-path-prefix";

export function fundUrl(kind: "give" | "spend", programId: string): string {
  return absolutePath(`/${kind}/${programId}`);
}

export function joinUrl(code: string, token: string): string {
  return absolutePath(`/join/${code}/${token}`);
}

function absolutePath(path: string): string {
  const prefix =
    typeof window === "undefined"
      ? combinePathPrefix(undefined, import.meta.env.BASE_URL ?? "/")
      : browserPathPrefix(window.location.hostname, window.location.pathname);
  if (typeof window === "undefined") return `${prefix}${path}`;
  return `${window.location.origin}${prefix}${path}`;
}
