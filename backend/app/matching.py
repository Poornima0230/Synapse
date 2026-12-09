import re
from datetime import datetime, timezone

def words(value: str):
    return set(re.findall(r"[a-z0-9]+", (value or "").lower()))

def rank_pair(missing, found):
    signals = {}
    # Age is a soft signal, never a hard identity check.
    if missing.age_estimate and found.age_estimate:
        diff = abs(missing.age_estimate - found.age_estimate)
        signals["age"] = max(0, 1 - diff / 12)
    else:
        signals["age"] = 0.35
    a = words(missing.clothing + " " + missing.description + " " + missing.subject_name)
    b = words(found.clothing + " " + found.description + " " + found.subject_name)
    union = a | b
    signals["description"] = len(a & b) / len(union) if union else 0
    signals["area"] = 1.0 if missing.area and missing.area.lower() == found.area.lower() else (0.45 if missing.area and found.area else 0.2)
    try:
        t1 = missing.reported_at.replace(tzinfo=timezone.utc) if missing.reported_at.tzinfo is None else missing.reported_at
        t2 = found.reported_at.replace(tzinfo=timezone.utc) if found.reported_at.tzinfo is None else found.reported_at
        hours = abs((t1-t2).total_seconds()) / 3600
        signals["time"] = max(0, 1-hours/24)
    except Exception:
        signals["time"] = 0.4
    score = round(100 * (0.25*signals["age"] + 0.35*signals["description"] + 0.2*signals["area"] + 0.2*signals["time"]), 1)
    return score, signals
