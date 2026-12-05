/**
 * Applies supabase/migrations/0001_ledger.sql to a local Postgres database and
 * checks two users, a join request, parent hiding, and self-approval.
 *
 *   createdb tresurely_rls
 *   node scripts/rls-check.mjs
 */
import { readFileSync } from "node:fs";
import pg from "pg";

const LEADER = "11111111-1111-4111-8111-111111111111";
const MEMBER = "22222222-2222-4222-8222-222222222222";
const GUEST = "33333333-3333-4333-8333-333333333333";

const client = new pg.Client({
  host: process.env.PGHOST ?? "/var/run/postgresql",
  database: process.env.PGDATABASE ?? "tresurely_rls",
  user: process.env.PGUSER,
});

function fail(message) {
  console.error("FAIL", message);
  process.exitCode = 1;
}

async function asUser(authId, email, fn) {
  await client.query("begin");
  await client.query("select set_config('request.jwt.claim.sub', $1, true)", [authId]);
  await client.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: authId, email })]);
  await client.query("set local role authenticated");
  try {
    await fn();
    await client.query("commit");
  } catch (error) {
    await client.query("rollback");
    throw error;
  }
}

await client.connect();
await client.query("drop schema if exists public cascade");
await client.query("create schema public");
await client.query("grant all on schema public to public");
const sql = readFileSync(new URL("../supabase/migrations/0001_ledger.sql", import.meta.url), "utf8");
await client.query(sql);

await client.query(`
  insert into public.units (id, name, kind, parent_id, code, city) values
    ('can', 'Canada', 'national', null, 'CAN-2401', 'Ottawa'),
    ('stb', 'St. Brigid', 'church', 'can', 'STB-4821', 'Toronto');
  insert into public.people (id, auth_user_id, name, email, role, unit_id, invite_accepted) values
    ('leader', '${LEADER}', 'Naomi', 'leader@parish.ca', 'treasurer', 'can', true),
    ('member', '${MEMBER}', 'Jonah', 'jonah@parish.ca', 'member', 'stb', true);
  insert into public.funds (id, name, purpose, unit_id, member_ids, primary_approver_id, primary_backup_id) values
    ('national-fund', 'National', 'Whole church', 'can', '{}', 'leader', ''),
    ('youth', 'Youth', 'Parish youth', 'stb', '{member}', 'leader', '');
  insert into public.entries (id, kind, amount, program_id, entry_date, status, person_id, note) values
    ('claim1', 'expense', 500, 'youth', '2026-12-01', 'pending', 'member', 'Pots');
`);

await asUser(LEADER, "leader@parish.ca", async () => {
  const funds = await client.query("select id from public.funds order by id");
  const ids = funds.rows.map((row) => row.id).join(",");
  if (ids !== "national-fund,youth") fail(`leader should see both funds, saw ${ids}`);
  else console.log("ok leader sees the church under them");
});

await asUser(MEMBER, "jonah@parish.ca", async () => {
  const parents = await client.query("select id from public.units where id = 'can'");
  if (parents.rowCount !== 0) fail("member can see the parent unit");
  else console.log("ok member cannot see the parent unit");
  const funds = await client.query("select id from public.funds order by id");
  const ids = funds.rows.map((row) => row.id).join(",");
  if (ids !== "youth") fail(`member should see only youth, saw ${ids}`);
  else console.log("ok member sees only their fund");
  let blocked = false;
  await client.query("savepoint own_claim");
  try {
    await client.query("update public.entries set status = 'approved' where id = 'claim1'");
  } catch (error) {
    blocked = /row-level security|new row violates/i.test(String(error.message ?? error));
    await client.query("rollback to savepoint own_claim");
  }
  const status = await client.query("select status from public.entries where id = 'claim1'");
  if (!blocked || status.rows[0]?.status === "approved") fail("member approved their own claim");
  else console.log("ok self-approval is blocked");
});

await asUser(GUEST, "ada@parish.ca", async () => {
  await client.query(
    "insert into public.join_requests (id, code, unit_id, name, email) values ('req1', 'STB-4821', 'stb', 'Ada', 'ada@parish.ca')",
  );
  const mine = await client.query("select id from public.join_requests");
  if (mine.rowCount !== 1) fail("guest cannot see their own join request");
  else console.log("ok guest filed a join request");
});

await asUser(LEADER, "leader@parish.ca", async () => {
  const requests = await client.query("select id from public.join_requests where id = 'req1'");
  if (requests.rowCount !== 1) fail("leader cannot see the join request");
  else console.log("ok leader sees the same join request");
  await client.query("update public.entries set status = 'approved' where id = 'claim1'");
  const status = await client.query("select status from public.entries where id = 'claim1'");
  if (status.rows[0]?.status !== "approved") fail("leader could not approve someone else's claim");
  else console.log("ok leader approved the other person's claim");
});

await asUser(MEMBER, "jonah@parish.ca", async () => {
  const requests = await client.query("select id from public.join_requests where id = 'req1'");
  if (requests.rowCount !== 0) fail("member can see someone else's join request");
  else console.log("ok member cannot see the other person's request");
});

await client.end();
if (process.exitCode) process.exit(process.exitCode);
console.log("rls checks passed");
