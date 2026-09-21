import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";
import { isOwnerEmail, type AccessStatus, type AccountAccess } from "./access";

type AccessRow = {
  user_id: string;
  email: string;
  name: string;
  status: AccessStatus;
  created_at: string;
};

function toAccess(row: AccessRow): AccountAccess {
  return {
    userId: row.user_id,
    email: row.email,
    name: row.name,
    status: row.status,
    isOwner: isOwnerEmail(row.email),
    createdAt: row.created_at,
  };
}

async function loadProfile(userId: string) {
  const sql = await getSql();
  const rows = await sql<{ email: string; name: string }>`
    select email, name from "user" where id = ${userId} limit 1
  `;
  const email = (rows[0]?.email ?? "").trim().toLowerCase();
  const name = rows[0]?.name ?? "";
  return { email, name };
}

async function requireOwner(userId: string) {
  const profile = await loadProfile(userId);
  if (!isOwnerEmail(profile.email)) {
    throw new Error("Hanya pengelola yang dapat meninjau akun.");
  }
  return profile;
}

export const ensureAccount = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<AccountAccess> => {
    const sql = await getSql();
    const profile = await loadProfile(context.userId);
    const status: AccessStatus = isOwnerEmail(profile.email)
      ? "active"
      : "pending";
    await sql`
      insert into account_access (user_id, email, name, status, decided_at)
      values (
        ${context.userId},
        ${profile.email},
        ${profile.name},
        ${status},
        ${status === "active" ? new Date().toISOString() : null}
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
    const rows = await sql<AccessRow>`
      select user_id, email, name, status, created_at::text as created_at
      from account_access
      where user_id = ${context.userId}
      limit 1
    `;
    const row = rows[0];
    if (!row) {
      return {
        userId: context.userId,
        email: profile.email,
        name: profile.name,
        status,
        isOwner: isOwnerEmail(profile.email),
        createdAt: new Date().toISOString(),
      };
    }
    return toAccess(row);
  });

export const listAccounts = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<AccountAccess[]> => {
    await requireOwner(context.userId);
    const sql = await getSql();
    const rows = await sql<AccessRow>`
      select user_id, email, name, status, created_at::text as created_at
      from account_access
      order by created_at desc
    `;
    return rows.map(toAccess);
  });

export const setAccountStatus = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { userId: string; status: AccessStatus }) => input)
  .handler(async ({ context, data }): Promise<AccountAccess[]> => {
    await requireOwner(context.userId);
    if (data.status !== "active" && data.status !== "rejected" && data.status !== "pending") {
      throw new Error("Status tidak valid.");
    }
    const sql = await getSql();
    await sql`
      update account_access
      set status = ${data.status}, decided_at = ${new Date().toISOString()}
      where user_id = ${data.userId}
    `;
    const rows = await sql<AccessRow>`
      select user_id, email, name, status, created_at::text as created_at
      from account_access
      order by created_at desc
    `;
    return rows.map(toAccess);
  });
