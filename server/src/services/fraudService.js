import { env } from "../config/env.js";

export const scoreExpenseRisk = async (expense, accessToken) => {
  try {
    const response = await fetch(`${env.fraudServiceUrl}/score`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-internal-token": accessToken ?? "server-to-service"
      },
      body: JSON.stringify(expense)
    });

    if (!response.ok) {
      return { riskScore: 15, indicators: ["fraud_service_unavailable"] };
    }

    return response.json();
  } catch {
    return { riskScore: 15, indicators: ["fraud_service_unavailable"] };
  }
};
