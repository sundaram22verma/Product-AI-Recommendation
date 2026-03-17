const STOP_WORDS = new Set([
  "under",
  "below",
  "less",
  "than",
  "phone",
  "phones",
  "suggest",
  "recommend",
  "with",
  "budget",
  "for",
  "or",
  "and",
  "a",
  "an",
  "the"
]);

// Convert query text into searchable tokens
const tokenize = (text) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9+]+/)
    .filter((t) => t && t.length > 2 && !STOP_WORDS.has(t));

/**
 * Score a product based on keyword matches.
 * Works even if category or features are missing.
 */
const scoreProduct = (product, tokens) => {
  const fields = [
    product.name?.toLowerCase() || "",
    product.brand?.toLowerCase() || "",
    product.category?.toLowerCase() || "",  // safe default
    ...(product.features?.map((f) => f.toLowerCase()) || [])
  ];

  return tokens.reduce((score, token) => {
    const hit = fields.some((field) => field.includes(token));
    return score + (hit ? 1 : 0);
  }, 0);
};

/**
 * Main fallback logic used when AI fails.
 * Handles budget + keyword searching + scoring.
 */
export const fallbackFilter = (products, query, budget) => {
  const tokens = tokenize(query);

  // Budget filter first
  const withinBudget = budget
    ? products.filter((p) => p.price <= budget)
    : products;

  // Score products
  let scored = withinBudget.map((p) => ({
    product: p,
    score: tokens.length ? scoreProduct(p, tokens) : 0
  }));

  // Remove irrelevant items if query had keywords
  if (tokens.length) {
    scored = scored.filter((s) => s.score > 0);
  }

  // If tokens exist and no matches, signal no results
  if (tokens.length && scored.length === 0) {
    return [];
  }

  // If no tokens (unlikely) and still empty → fallback to budget pool or all
  if (!tokens.length && scored.length === 0) {
    const pool = withinBudget.length > 0 ? withinBudget : products;
    scored = pool.map((p) => ({ product: p, score: 0 }));
  }

  // Sort by:
  // 1. Highest score
  // 2 Lowest price
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.product.price - b.product.price;
  });

  // Return top 3 products
  return scored.slice(0, 3).map((s) => s.product);
};
