# Article reactions

The personal website uses the separate `personal_site_reactions` database in the existing Neon project, with a dedicated non-admin role and server-only `REACTIONS_DATABASE_URL` in Vercel. Never use the Sports HQ application credentials.

The `article_reactions` table stores new votes separately from historical Supabase totals (`legacy_*` columns). The public totals are their sum. Historical imports should update only the legacy columns using an idempotent upsert. This allows a second import after cutover without losing or double-counting new votes. Keep the previous Supabase project intact until the import is verified.

When publishing a new article, add its ID to the API allowlist and the table's article ID check constraint. The client reaction widget and local storage keys remain unchanged.
