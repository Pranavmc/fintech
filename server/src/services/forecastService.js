import { Expense } from "../models/Expense.js";
import { decryptField } from "../utils/crypto.js";

export const forecastSpend = async () => {
  // Fetch all expenses — must explicitly select amountEncrypted (it has select:false)
  const expenses = await Expense.find({})
    .select("+amountEncrypted category timestamp")
    .lean();

  // Build: byCat[category][YYYY-MM] = totalAmount
  const byCat = {};
  const globalMonthly = {};

  for (const exp of expenses) {
    const category = exp.category || "Uncategorised";
    const date = new Date(exp.timestamp);
    const yearMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

    // Decrypt the stored cipher text
    let amount = 0;
    try {
      const plain = decryptField(exp.amountEncrypted);
      amount = plain ? Number(plain) : 0;
    } catch {
      amount = 0;
    }

    if (!byCat[category]) byCat[category] = {};
    byCat[category][yearMonth] = (byCat[category][yearMonth] ?? 0) + amount;

    globalMonthly[yearMonth] = (globalMonthly[yearMonth] ?? 0) + amount;
  }

  // Build sorted monthly rows per category then extrapolate
  const forecastByCategory = Object.entries(byCat).map(([category, monthMap]) => {
    const historical = Object.keys(monthMap)
      .sort()
      .map((ym) => ({ month: ym, total: monthMap[ym] }));

    if (historical.length === 0) return { category, forecast: 0, historical: [] };
    
    // Extrapolate
    const last = historical[historical.length - 1].total;
    let projected = last;
    if (historical.length >= 2) {
      const prev = historical[historical.length - 2].total;
      const growth = last - prev;
      projected = Math.max(0, last + growth);
    }

    return { category, forecast: projected, historical };
  });

  const totalForecast = forecastByCategory.reduce((sum, item) => sum + item.forecast, 0);

  // Global historical trend for the main chart
  const historicalTrend = Object.keys(globalMonthly)
    .sort()
    .map((ym) => ({ month: ym, total: globalMonthly[ym] }));

  return { 
    forecast: forecastByCategory, 
    totalForecast,
    historicalTrend 
  };
};
