from types import SimpleNamespace
from datetime import datetime, timezone
from app.matching import rank_pair

def test_rank_pair_returns_explainable_score():
    a=SimpleNamespace(age_estimate=7, clothing="red shirt blue jeans", description="child near east gate", subject_name="A", area="East Gate", reported_at=datetime.now(timezone.utc))
    b=SimpleNamespace(age_estimate=7, clothing="red shirt blue jeans", description="child found near east gate", subject_name="A", area="East Gate", reported_at=datetime.now(timezone.utc))
    score, signals=rank_pair(a,b)
    assert score > 60
    assert set(signals) == {"age","description","area","time"}
