import type { AIResponse } from "./types";

const dialogKeywords = {
  planMyDay: ["plan", "planning", "planning my day", "plan my day"],
  plSummary: ["q2", "p&l"],
  salesBreakdown: ["sales", "breakdown"],
};

export function getDialogTitle(content: string): string {
  const lower = content.toLowerCase();

  if (dialogKeywords.planMyDay.some((kw) => lower.includes(kw))) {
    return "Plan my day";
  }

  if (dialogKeywords.plSummary.some((kw) => lower.includes(kw))) {
    return "P&L Summary";
  }

  if (dialogKeywords.salesBreakdown.some((kw) => lower.includes(kw))) {
    return "Sales Breakdown";
  }

  return "New Dialog";
}

export function getMockResponse(userMessage: string): AIResponse {
  const lower = userMessage.toLowerCase().trim();

  // === Dialog 1: Plan my day ===
  if (dialogKeywords.planMyDay.some((kw) => lower.includes(kw))) {
    return {
      type: "action",
      content: "Sure! Do you want me to suggest a schedule or just a to-do list?",
      actions: ["Schedule", "To-do list"],
    };
  }

  if (lower === "schedule") {
    return {
      type: "text",
      content: `Here’s your schedule for today:\n\n**8:00 AM:** Morning exercise\n\n**9:00 AM – 12:00 PM:** Work on project X\n\n**12:30 PM:** Lunch break\n\n**3:00 PM:** Team meeting\n\n**5:30 PM:** Wrap up and review`,

      statusResponse: "Reviewed your calendar events",
    };
  }

  if (lower === "to-do list") {
    return {
      type: "text",
      content: `Here’s your to-do list for today:\n\n[ ] Check and respond to emails\n\n[ ] Finish project tasks\n\n[ ] Review meeting notes\n\n[ ] Plan for tomorrow`,
      statusResponse: "Reviewed your calendar events",
    };
  }

  // === Dialog 2: Q2 P&L Summary ===
  if (dialogKeywords.plSummary.some((kw) => lower.includes(kw))) {
    return {
      type: "action",
      content: "Sure! Do you want a **summary** or a **detailed breakdown**?",
      actions: ["Summary", "Breakdown"],
    };
  }

  if (lower === "summary") {
    return {
      type: "text",
      content: `Here’s a quick snapshot of your Q2 P&L:\n\n- **Revenue:** ₹25,00,000\n\n- **Net Profit:** ₹5,50,000\n\n- **Net Profit Margin:** ~22%\n\nTrend: Profits grew 12% QoQ, mainly due to reduced operating costs.`,
      statusResponse: "Pulled latest quarterly financials",
    };
  }

  if (lower === "breakdown") {
    return {
      type: "text",
      content: `Here’s a detailed breakdown of your Q2 P&L:\n- **Product Revenue:** ₹15,00,000\n- **Services Revenue:** ₹10,00,000\n- **Expenses:** ₹19,50,000\n- **Net Profit:** ₹5,50,000\n- **EBITDA Margin:** 25%\n\nNotes: Increased efficiency in service ops.`,
      statusResponse: "Pulled latest quarterly financials",
    };
  }

  // === Dialog 3: Sales Breakdown ===
  if (dialogKeywords.salesBreakdown.some((kw) => lower.includes(kw))) {
    return {
      type: "action",
      content: "Do you want a **by product** or **by region** breakdown?",
      actions: ["**Product**", "**Region**"],
    };
  }

  if (lower === "product") {
    return {
      type: "text",
      content: `| Product | Revenue | % of Total |\n|--------|---------|------------|\n| Smartphone X | $50,000 | 50% |\n| Laptop Pro   | $30,000 | 30% |\n| Accessories  | $20,000 | 20% |\n| Total     | $100,000 | 100% |`,
      statusResponse: "Pulled August sales records",
    };
  }

  if (lower === "region") {
    return {
      type: "text",
      content: `| Region | Revenue | % of Total |\n|--------|---------|------------|\n| North America | $60,000 | 60% |\n| Europe        | $25,000 | 25% |\n| Asia          | $15,000 | 15% |\n| Total     | $100,000 | 100% |`,
      statusResponse: "Pulled August sales records",
    };
  }

  return {
    type: "text",
    content: `You said: "${userMessage}"`,
  };
}
