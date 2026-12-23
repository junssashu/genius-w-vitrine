/**
 * True in the portfolio demo: sample contact details, a form that says it
 * sends nothing, no admin area, and no indexing. Fixed at build time by
 * NEXT_PUBLIC_DEMO=1 (vercel.json sets it for Vercel builds).
 */
export const isDemo = process.env.NEXT_PUBLIC_DEMO === "1";
