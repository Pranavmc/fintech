import math
import os
from collections import Counter
from datetime import datetime, timezone

from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="Secure FinTech Fraud Service", version="1.0.0")

SERVICE_TOKEN = os.getenv("ML_SERVICE_TOKEN", "server-to-service")


class ExpensePayload(BaseModel):
    amount: float = Field(gt=0)
    category: str = Field(min_length=2, max_length=80)
    timestamp: datetime
    description: str = Field(min_length=4, max_length=500)
    frequency7d: int | None = Field(default=None, ge=0)
    peerAverage: float | None = Field(default=None, ge=0)


BASELINE_AMOUNTS = [120, 230, 450, 890, 1100, 1400, 1900, 2450, 3150, 5200]
BASELINE_CATEGORIES = Counter(
    ["Travel", "Travel", "Software", "Meals", "Travel", "Hardware", "Lodging", "Software", "Meals", "Training"]
)


def z_score(value: float, baseline: list[float]) -> float:
    mean = sum(baseline) / len(baseline)
    variance = sum((item - mean) ** 2 for item in baseline) / len(baseline)
    std = math.sqrt(variance) or 1.0
    return abs((value - mean) / std)


def score_category(category: str) -> float:
    total = sum(BASELINE_CATEGORIES.values())
    frequency = BASELINE_CATEGORIES.get(category, 0)
    rarity = 1 - (frequency / total if total else 0)
    return rarity * 25


def score_time_burst(timestamp: datetime) -> float:
    timestamp = timestamp.astimezone(timezone.utc)
    off_hours = timestamp.hour < 5 or timestamp.hour > 22
    weekend = timestamp.weekday() >= 5
    return 20 if off_hours and weekend else 10 if off_hours or weekend else 0


def score_description(description: str) -> float:
    suspicious_markers = ["urgent", "cash", "manual", "override", "reimbursement"]
    matches = sum(marker in description.lower() for marker in suspicious_markers)
    return min(matches * 8, 20)


def score_frequency(freq: int | None) -> float:
    if freq is None:
        return 0
    if freq >= 15:
        return 25
    if freq >= 8:
        return 14
    if freq >= 5:
        return 8
    return 0


def score_peer_deviation(amount: float, peer_avg: float | None) -> float:
    if peer_avg is None or peer_avg <= 0:
        return 0
    diff_ratio = abs(amount - peer_avg) / peer_avg
    if diff_ratio > 1.5:
        return 18
    if diff_ratio > 1.0:
        return 12
    if diff_ratio > 0.5:
        return 6
    return 0


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/score")
async def score(payload: ExpensePayload, x_internal_token: str | None = Header(default=None)):
    if x_internal_token != SERVICE_TOKEN:
        raise HTTPException(status_code=401, detail="Unauthorized caller")

    amount_signal = min(z_score(payload.amount, BASELINE_AMOUNTS) * 18, 45)
    category_signal = score_category(payload.category)
    time_signal = score_time_burst(payload.timestamp)
    description_signal = score_description(payload.description)
    frequency_signal = score_frequency(payload.frequency7d)
    peer_signal = score_peer_deviation(payload.amount, payload.peerAverage)

    risk_score = round(min(amount_signal + category_signal + time_signal + description_signal + frequency_signal + peer_signal, 100))
    indicators = []

    if amount_signal >= 25:
        indicators.append("spending_spike")
    if category_signal >= 18:
        indicators.append("unusual_category")
    if time_signal >= 10:
        indicators.append("frequency_anomaly")
    if description_signal >= 8:
        indicators.append("manual_override_language")
    if frequency_signal >= 8:
        indicators.append("high_submission_frequency")
    if peer_signal >= 12:
        indicators.append("peer_deviation")

    return {
        "riskScore": risk_score,
        "indicators": indicators,
        "evaluatedAt": datetime.now(tz=timezone.utc).isoformat()
    }
