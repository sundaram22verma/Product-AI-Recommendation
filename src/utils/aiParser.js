export const parseAIResponse = (content) => {
    if (!content) return [];
  
    try {
      const parsed = JSON.parse(content.trim());
  
      // If model returns objects [{id:1}]
      if (Array.isArray(parsed) && typeof parsed[0] === "object" && parsed[0].id) {
        return parsed.map((p) => p.id);
      }
  
      // If model returns IDs [1,2]
      if (Array.isArray(parsed) && typeof parsed[0] === "number") {
        return parsed;
      }
    } catch (err) {
      const matches = content.match(/\b(\d+)\b/g);
      return matches ? matches.map(Number) : [];
    }
  
    return [];
  };
  