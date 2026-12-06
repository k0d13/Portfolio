import type { APIRoute } from "astro";
import { isRude } from "../../../utils/initials";

export const prerender = false;

export type Entry = { initials: string; score: number };

// Lights out is a reaction time in ms, lower wins. Getaway is metres, higher wins
const games: Record<string, { lower: boolean; min: number; max: number }> = {
  "lights-out": { lower: true, min: 100, max: 5000 },
  getaway: { lower: false, min: 1, max: 1_000_000 },
};

const size = 10;

type KV = {
  get(key: string, type: "json"): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
};

function context(params: Record<string, string | undefined>, locals: App.Locals) {
  const game = games[params.game ?? ""];
  const kv = (locals as { runtime?: { env?: { LEADERBOARD?: KV } } }).runtime?.env?.LEADERBOARD;
  return game && kv ? { game, kv, key: `board:${params.game}` } : undefined;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export const GET: APIRoute = async ({ params, locals }) => {
  const ctx = context(params, locals);
  if (!ctx) return json({ error: "Unknown game" }, 404);
  return json(((await ctx.kv.get(ctx.key, "json")) as Entry[] | null) ?? []);
};

// Read, insert, write back. Two posts at the same instant could drop one, which
// is fine for a toy board
export const POST: APIRoute = async ({ params, locals, request }) => {
  const ctx = context(params, locals);
  if (!ctx) return json({ error: "Unknown game" }, 404);

  const body = (await request.json().catch(() => ({}))) as Partial<Entry>;
  const initials = String(body.initials ?? "").toUpperCase();
  const score = Number(body.score);
  if (!/^[A-Z]{3}$/.test(initials)) return json({ error: "Initials must be three letters" }, 400);
  if (isRude(initials)) return json({ error: "Pick different initials" }, 400);
  if (!Number.isInteger(score) || score < ctx.game.min || score > ctx.game.max)
    return json({ error: "Score out of range" }, 400);

  const board = ((await ctx.kv.get(ctx.key, "json")) as Entry[] | null) ?? [];
  board.push({ initials, score });
  board.sort((a, b) => (ctx.game.lower ? a.score - b.score : b.score - a.score));
  const top = board.slice(0, size);
  await ctx.kv.put(ctx.key, JSON.stringify(top));
  return json(top);
};
