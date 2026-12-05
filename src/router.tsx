import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { previewPathRewrite } from "@/lib/preview-path-prefix";
import { routeTree } from "./routeTree.gen";

/** Vite `base`, without the trailing slash. Empty when the app is served from `/`. */
export function routerBasepath(): string | undefined {
  const base = import.meta.env.BASE_URL ?? "/";
  const trimmed = base.replace(/^\/|\/$/g, "");
  return trimmed ? `/${trimmed}` : undefined;
}

export function getRouter() {
  return createRouter({
    routeTree,
    basepath: routerBasepath(),
    rewrite: previewPathRewrite(),
    defaultErrorComponent: AppErrorComponent,
  });
}
