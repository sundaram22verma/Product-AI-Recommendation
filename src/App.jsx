import { useState } from "react";
import { products } from "./data/products";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import ErrorBox from "./components/ErrorBox";

import { extractBudget } from "./utils/budgetUtils";
import { parseAIResponse } from "./utils/aiParser";
import { fallbackFilter } from "./utils/fallbackFilter";
import { getAIRecommendations } from "./services/aiService";

import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  const buildPrompt = () => `
    You are a product recommendation engine.

    User query: "${input}"

    Below is the product list:
    ${JSON.stringify(products)}

    Your job:
    - Understand user preference (brand, category, use-case, performance, budget).
    - Respect budget constraints like "under $500", "below 400", "< 300".
    - Match products by category, brand keywords, and use-case.
    - Return ONLY product IDs in a pure JSON array format.
    - Maximum 3 product IDs.
    - NO explanations. Example output:
      [1,2,3,4,5,6,7,8,9,10]
  `;

  const fetchRecommendations = async () => {
    if (!input.trim()) return;

    setError(null);
    setLoading(true);

    const budget = extractBudget(input);

    try {
      // 1. Build prompt
      const prompt = buildPrompt();

      // 2. Call Groq/OpenAI service
      const aiText = await getAIRecommendations(prompt);

      // 3. Convert AI response into ID array
      const ids = parseAIResponse(aiText);

      // 4. Filter actual products
      let filtered = products.filter((p) => ids.includes(p.id));

      // 5. Validate & fallback if AI is wrong
      const tooMany = filtered.length > 3;
      const noData = filtered.length === 0;

      if (noData || tooMany) {
        filtered = fallbackFilter(products, input, budget);
      }

      if (filtered.length === 0) {
        setRecommended([]);
        setError("No recommendations found for your query.");
      } else {
        setRecommended(filtered);
      }
    } catch (err) {
      // 100% fallback even if API fails
      const fallback = fallbackFilter(products, input, budget);

      if (fallback.length > 0) {
        setRecommended(fallback);
        setError(null);
      } else {
        setRecommended([]);
        setError("No recommendations found for your query.");
      }
    }

    setLoading(false);
  };

  return (
    <div className="app-container">
      <Header />

      <SearchBar
        value={input}
        loading={loading}
        onChange={(e) => setInput(e.target.value)}
        onSubmit={fetchRecommendations}
      />

      <ErrorBox message={error} />

      <div className="products-grid">
        <ProductList
          title="Recommended Products"
          products={recommended}
          highlight={recommended.length > 0}
        />

        <ProductList
          title="All Products"
          products={products}
          className="all-products"
        />
      </div>
    </div>
  );
}

export default App;
