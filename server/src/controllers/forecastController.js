import { forecastSpend } from "../services/forecastService.js";

export const getForecast = async (_req, res) => {
  const result = await forecastSpend();
  res.json(result);
};
