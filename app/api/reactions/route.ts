import { NextRequest, NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ReactionKey = "insightful" | "very_true" | "funny";
type Counts = Record<ReactionKey, number>;
const validReactionKeys = ["insightful", "very_true", "funny"] as const;
const zeroCounts: Counts = { insightful: 0, very_true: 0, funny: 0 };
const articleIds = new Set(["article-01", "article-02", "article-03", "article-04", "article-05", "article-06", "article-07"]);

function getSql() {
  const url = process.env.REACTIONS_DATABASE_URL;
  if (!url) throw new Error("Reaction database not configured.");
  return neon(url);
}

function normalize(row?: Record<string, unknown>): Counts {
  if (!row) return { ...zeroCounts };
  return { insightful: Number(row.insightful ?? 0), very_true: Number(row.very_true ?? 0), funny: Number(row.funny ?? 0) };
}

export async function GET(request: NextRequest) {
  const articleId = request.nextUrl.searchParams.get("articleId");
  if (!articleId || !articleIds.has(articleId)) {
    return NextResponse.json({ error: "Invalid articleId." }, { status: 400 });
  }
  try {
    const sql = getSql();
    const rows = await sql`SELECT insightful_count + legacy_insightful_count AS insightful,
      very_true_count + legacy_very_true_count AS very_true,
      funny_count + legacy_funny_count AS funny
      FROM public.article_reactions WHERE article_id = ${articleId}`;
    return NextResponse.json({ counts: normalize(rows[0]) }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("GET /api/reactions: database read failed.");
    return NextResponse.json({ error: "Could not load reactions." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const { articleId, reactionKey } = body as { articleId?: unknown; reactionKey?: unknown };
  if (typeof articleId !== "string" || !articleIds.has(articleId) ||
      typeof reactionKey !== "string" || !validReactionKeys.includes(reactionKey as ReactionKey)) {
    return NextResponse.json({ error: "Invalid articleId or reactionKey." }, { status: 400 });
  }
  try {
    const sql = getSql();
    const rows = await sql`INSERT INTO public.article_reactions AS r
      (article_id, insightful_count, very_true_count, funny_count)
      VALUES (${articleId}, ${Number(reactionKey === "insightful")}, ${Number(reactionKey === "very_true")}, ${Number(reactionKey === "funny")})
      ON CONFLICT (article_id) DO UPDATE SET
        insightful_count = r.insightful_count + EXCLUDED.insightful_count,
        very_true_count = r.very_true_count + EXCLUDED.very_true_count,
        funny_count = r.funny_count + EXCLUDED.funny_count
      RETURNING insightful_count + legacy_insightful_count AS insightful,
        very_true_count + legacy_very_true_count AS very_true,
        funny_count + legacy_funny_count AS funny`;
    if (!rows[0]) throw new Error("No reaction row returned.");
    return NextResponse.json({ counts: normalize(rows[0]) }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("POST /api/reactions: database write failed.");
    return NextResponse.json({ error: "Could not save reaction." }, { status: 503 });
  }
}
