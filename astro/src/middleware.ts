import { defineMiddleware } from "astro:middleware";
import { auth } from "./auth/auth";

// Dev-server module requests (Vite deps, bare source files, virtual modules)
// and built static assets are not pages/endpoints and never read
// `context.locals.user`. Running the DB-backed session lookup for every one
// of them floods the DB connection pool and was causing multi-second
// per-request delays. Skip those paths entirely.
const SKIP_SESSION_LOOKUP = [
  /^\/@/, // Vite virtual/internal modules, e.g. /@id/, /@fs/, /@vite/
  /^\/node_modules\//,
  /^\/src\//,
  /^\/_astro\//, // built client assets
  /\.(?:js|mjs|cjs|ts|tsx|jsx|css|map|ico|svg|png|jpe?g|webp|woff2?|ttf)(?:\?.*)?$/,
];

export const onRequest = defineMiddleware(async (context, next) => {
  if (
    SKIP_SESSION_LOOKUP.some((pattern) => pattern.test(context.url.pathname))
  ) {
    context.locals.user ??= null;
    context.locals.session ??= null;
    return next();
  }

  const isAuthed = await auth.api.getSession({
    headers: context.request.headers,
  });
  if (isAuthed) {
    context.locals.user = isAuthed.user;
    context.locals.session = isAuthed.session;
  } else {
    context.locals.user = null;
    context.locals.session = null;
  }
  return next();
});
