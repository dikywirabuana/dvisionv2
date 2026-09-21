import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { r as getSql } from "./db-7oo6csmM.mjs";
import { i as authMiddleware, s as isOwnerEmail } from "./access-B3xN1fNj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-api-BKqmv_ba.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function toAccess(row) {
	return {
		userId: row.user_id,
		email: row.email,
		name: row.name,
		status: row.status,
		isOwner: isOwnerEmail(row.email),
		createdAt: row.created_at
	};
}
async function loadProfile(userId) {
	const rows = await (await getSql())`
    select email, name from "user" where id = ${userId} limit 1
  `;
	return {
		email: (rows[0]?.email ?? "").trim().toLowerCase(),
		name: rows[0]?.name ?? ""
	};
}
async function requireOwner(userId) {
	const profile = await loadProfile(userId);
	if (!isOwnerEmail(profile.email)) throw new Error("Hanya pengelola yang dapat meninjau akun.");
	return profile;
}
var ensureAccount_createServerFn_handler = createServerRpc({
	id: "2dbbc52620c596af23f82a6903bf79b7d8445e666aabff096a08b0cdbf6601ae",
	name: "ensureAccount",
	filename: "src/lib/vision/account-api.ts"
}, (opts) => ensureAccount.__executeServer(opts));
var ensureAccount = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(ensureAccount_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	const profile = await loadProfile(context.userId);
	const status = isOwnerEmail(profile.email) ? "active" : "pending";
	await sql`
      insert into account_access (user_id, email, name, status, decided_at)
      values (
        ${context.userId},
        ${profile.email},
        ${profile.name},
        ${status},
        ${status === "active" ? (/* @__PURE__ */ new Date()).toISOString() : null}
      )
      on conflict (user_id) do update set
        email = excluded.email,
        name = excluded.name,
        status = case
          when account_access.email = ${profile.email}
            and ${isOwnerEmail(profile.email)} then 'active'
          else account_access.status
        end
    `;
	const row = (await sql`
      select user_id, email, name, status, created_at::text as created_at
      from account_access
      where user_id = ${context.userId}
      limit 1
    `)[0];
	if (!row) return {
		userId: context.userId,
		email: profile.email,
		name: profile.name,
		status,
		isOwner: isOwnerEmail(profile.email),
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	return toAccess(row);
});
var listAccounts_createServerFn_handler = createServerRpc({
	id: "920434c85ca66baf234077bd22ffbb93d5f318dc063823279604ebe5ea77e15a",
	name: "listAccounts",
	filename: "src/lib/vision/account-api.ts"
}, (opts) => listAccounts.__executeServer(opts));
var listAccounts = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listAccounts_createServerFn_handler, async ({ context }) => {
	await requireOwner(context.userId);
	return (await (await getSql())`
      select user_id, email, name, status, created_at::text as created_at
      from account_access
      order by created_at desc
    `).map(toAccess);
});
var setAccountStatus_createServerFn_handler = createServerRpc({
	id: "b069a6190de325f4192dee76c68e99c9bf38b249b9a29f69ec5f6e2020619d0b",
	name: "setAccountStatus",
	filename: "src/lib/vision/account-api.ts"
}, (opts) => setAccountStatus.__executeServer(opts));
var setAccountStatus = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(setAccountStatus_createServerFn_handler, async ({ context, data }) => {
	await requireOwner(context.userId);
	if (data.status !== "active" && data.status !== "rejected" && data.status !== "pending") throw new Error("Status tidak valid.");
	const sql = await getSql();
	await sql`
      update account_access
      set status = ${data.status}, decided_at = ${(/* @__PURE__ */ new Date()).toISOString()}
      where user_id = ${data.userId}
    `;
	return (await sql`
      select user_id, email, name, status, created_at::text as created_at
      from account_access
      order by created_at desc
    `).map(toAccess);
});
//#endregion
export { ensureAccount_createServerFn_handler, listAccounts_createServerFn_handler, setAccountStatus_createServerFn_handler };
