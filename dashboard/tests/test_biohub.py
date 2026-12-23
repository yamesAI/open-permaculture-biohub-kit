# SPDX-License-Identifier: MIT
from biohub import BioHubSession, parse_pbh_line, xor_checksum


def _make_line(
    ms: int,
    state: str = "MONITOR",
    fault: str = "NONE",
    soil_pct: float = 42.0,
    soil_c: float = 19.0,
    air_c: float = 25.0,
    rh_pct: float = 55.0,
    vpd_kpa: float = 1.42,
    bio_idx: float = 68.0,
    valve_on: int = 0,
    liters_today: float = 12.0,
    bat_v: float = 13.25,
    solar_w: float = 10.0,
) -> str:
    body = (
        f"PBH,1,{ms},{state},{fault},{soil_pct:.1f},{soil_c:.1f},"
        f"{air_c:.1f},{rh_pct:.1f},{vpd_kpa:.2f},{bio_idx:.1f},{valve_on},"
        f"{liters_today:.1f},{bat_v:.2f},{solar_w:.1f}"
    )
    return f"${body}*{xor_checksum(body)}"


def test_parse_valid_frame():
    line = _make_line(60000, state="IRRIGATING", valve_on=1, liters_today=8.5)
    f = parse_pbh_line(line)
    assert f is not None
    assert f.state == "IRRIGATING"
    assert f.valve_on is True
    assert f.liters_today == 8.5


def test_reject_corrupted_checksum():
    line = _make_line(60000)[:-2] + "00"
    if parse_pbh_line(line) is not None:
        line = _make_line(60000)[:-2] + "FF"
    assert parse_pbh_line(line) is None


def test_sdg_summary_empty():
    s = BioHubSession().sdg_summary()
    assert s["schema"] == "sdg-impact-v1"
    assert s["verified"] is False
    assert s["source"] == "modeled_estimate"
    assert "SDG15" in s["sdgs"]


def test_sdg_summary_water_saved_across_days():
    sess = BioHubSession(baseline_timer_liters_per_day=30.0, sample_interval_h=6.0)
    # 2 full days = 8 samples; baseline = 60 L; applied = 14 L day 1 + 16 L day 2 = 30 L
    for i, liters in enumerate([0.0, 6.0, 14.0, 14.0, 0.0, 8.0, 16.0, 16.0]):
        assert sess.add_line(_make_line(i * 1000, liters_today=liters, bio_idx=72.0, solar_w=8.0))
    summary = sess.sdg_summary()
    assert summary["window_hours"] == 48.0
    assert summary["water_applied_l"] == 30.0
    assert summary["baseline_timer_water_l"] == 60.0
    assert summary["water_saved_l"] == 30.0
    assert summary["water_saved_pct"] == 50.0
    assert summary["mean_bio_acoustic_index"] == 72.0
    assert summary["verified"] is False
