export const extractBudget = (text) => {
    const match = text.match(/(?:under|below|less than|<<?=?)\s*\$?\s*(\d+)/i);
    return match ? Number(match[1]) : null;
  };
  