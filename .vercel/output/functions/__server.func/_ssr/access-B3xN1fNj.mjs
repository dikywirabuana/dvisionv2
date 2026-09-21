import { n as createMiddleware } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/access-B3xN1fNj.js
/**
* Auth middleware for server functions — the standard way to get the caller's
* verified user id. When deployed the session cookie is same-origin and rides
* along automatically. In the live preview the client also forwards the bearer
* token (partitioned cookies) via the `.client` hook below — call sites do not
* thread it themselves.
*
*   import { createServerFn } from "@tanstack/react-start";
*   import { getSql } from "@/lib/db";
*   import { authMiddleware } from "@/lib/auth/middleware";
*
*   export const listTodos = createServerFn({ method: "GET" })
*     .middleware([authMiddleware])
*     .handler(async ({ context }) => {
*       const sql = await getSql();
*       return sql`select * from todos where user_id = ${context.userId}`;
*     });
*
* Signed out with auth on (live preview included) -> throws `UnauthorizedError`
* (see `verify.server.ts`). With auth disabled (`VITE_AUTH_ENABLED=false`, the
* shipped default) it resolves the shared dev user — but throws instead when a
* `DATABASE_URL` is also set, so an app without sign-in must not use this at
* all. On the auth-on path, use it on every server function that touches
* per-user data and scope every query by `context.userId`.
*/
var authMiddleware = createMiddleware({ type: "function" }).client(async ({ next }) => {
	const { getBearerToken } = await import("./client-B40BzJxt.mjs").then((n) => n.n).then((n) => n.n);
	return next({ sendContext: { bearerToken: getBearerToken() ?? void 0 } });
}).server(async ({ next, context }) => {
	const { assertSameSiteRequest } = await import("./isolation.server-CGNg1r0B.mjs");
	const { requireUserId } = await import("./verify.server-3RbMHprH.mjs");
	assertSameSiteRequest();
	return next({ context: { userId: await requireUserId(context.bearerToken) } });
});
var OWNER_EMAIL = "diqwae@gmail.com";
var OWNER_WHATSAPP = "087809128841";
var OWNER_WHATSAPP_E164 = "6287809128841";
var TRIAL_MS = 18e5;
var TRIAL_KEY = "dvision-trial-started";
function isOwnerEmail(email) {
	return (email ?? "").trim().toLowerCase() === OWNER_EMAIL;
}
function ownerWhatsAppHref(text) {
	const base = `https://wa.me/${OWNER_WHATSAPP_E164}`;
	if (!text) return base;
	return `${base}?text=${encodeURIComponent(text)}`;
}
function readTrialStarted() {
	if (typeof window === "undefined") return Date.now();
	try {
		const raw = localStorage.getItem(TRIAL_KEY);
		const parsed = raw ? Number(raw) : NaN;
		if (Number.isFinite(parsed) && parsed > 0) return parsed;
		const now = Date.now();
		localStorage.setItem(TRIAL_KEY, String(now));
		return now;
	} catch {
		return Date.now();
	}
}
function trialRemainingMs(started = readTrialStarted(), now = Date.now()) {
	return Math.max(0, started + TRIAL_MS - now);
}
function formatCountdown(ms) {
	const total = Math.max(0, Math.ceil(ms / 1e3));
	const m = Math.floor(total / 60);
	const s = total % 60;
	return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
function hasAppAccess(opts) {
	if (opts.trialLeft > 0) return true;
	if (isOwnerEmail(opts.email) || opts.access?.isOwner) return true;
	return opts.access?.status === "active";
}
//#endregion
export { formatCountdown as a, ownerWhatsAppHref as c, authMiddleware as i, trialRemainingMs as l, OWNER_WHATSAPP as n, hasAppAccess as o, TRIAL_MS as r, isOwnerEmail as s, OWNER_EMAIL as t };
