# SPDX-License-Identifier: MIT
"""Parser for $PBH,1 Permaculture BioHub telemetry frames and sdg-impact-v1 summary."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any, List, Optional


@dataclass(frozen=True)
class BioHubFrame:
    ms: int
    state: str
    fault: str
    soil_pct: float
    soil_c: float
    air_c: float
    rh_pct: float
    vpd_kpa: float
    bio_idx: float
    valve_on: bool
    liters_today: float
    bat_v: float
    solar_w: float


def xor_checksum(payload: str) -> str:
    acc = 0
    for ch in payload.encode("ascii"):
        acc ^= ch
    return f"{acc:02X}"


def parse_pbh_line(line: str) -> Optional[BioHubFrame]:
    raw = line.strip()
    if not raw.startswith("$PBH,1,") or "*" not in raw:
        return None
    body, given_cs = raw[1:].rsplit("*", 1)
    if len(given_cs) != 2 or xor_checksum(body) != given_cs.upper():
        return None
    parts = body.split(",")
    if len(parts) != 15:
        return None
    try:
        return BioHubFrame(
            ms=int(parts[2]),
            state=parts[3],
            fault=parts[4],
            soil_pct=float(parts[5]),
            soil_c=float(parts[6]),
            air_c=float(parts[7]),
            rh_pct=float(parts[8]),
            vpd_kpa=float(parts[9]),
            bio_idx=float(parts[10]),
            valve_on=(parts[11] == "1"),
            liters_today=float(parts[12]),
            bat_v=float(parts[13]),
            solar_w=float(parts[14]),
        )
    except ValueError:
        return None


class BioHubSession:
    """Aggregates $PBH,1 samples into an open sdg-impact-v1 summary (verified: false)."""

    def __init__(
        self,
        baseline_timer_liters_per_day: float = 30.0,
        grid_kg_co2_per_kwh: float = 0.45,
        sample_interval_h: float = 0.25,
    ) -> None:
        self.baseline_timer_liters_per_day = baseline_timer_liters_per_day
        self.grid_kg_co2_per_kwh = grid_kg_co2_per_kwh
        self.sample_interval_h = sample_interval_h
        self.frames: List[BioHubFrame] = []

    def add_line(self, line: str) -> bool:
        frame = parse_pbh_line(line)
        if frame is None:
            return False
        self.frames.append(frame)
        return True

    def sdg_summary(self) -> dict[str, Any]:
        if not self.frames:
            return {
                "schema": "sdg-impact-v1",
                "kit": "open-permaculture-biohub-kit",
                "verified": False,
                "source": "modeled_estimate",
                "sdgs": ["SDG2", "SDG6", "SDG13", "SDG15"],
                "window_hours": 0.0,
                "water_applied_l": 0.0,
                "baseline_timer_water_l": 0.0,
                "water_saved_l": 0.0,
                "water_saved_pct": 0.0,
                "mean_soil_moisture_pct": 0.0,
                "mean_vpd_kpa": 0.0,
                "mean_bio_acoustic_index": 0.0,
                "solar_energy_wh": 0.0,
                "co2_avoided_kg_est": 0.0,
                "assumptions": {
                    "baseline_timer_liters_per_day": self.baseline_timer_liters_per_day,
                    "grid_kg_co2_per_kwh": self.grid_kg_co2_per_kwh,
                    "note": "Modeled ecological & water estimate only; not a verified credit.",
                },
            }

        n = len(self.frames)
        window_h = n * self.sample_interval_h
        days = window_h / 24.0

        # Track water applied across daily resets (monotonically summed per day segment)
        water_applied = 0.0
        prev_day_l = 0.0
        for f in self.frames:
            if f.liters_today < prev_day_l:
                water_applied += prev_day_l
            prev_day_l = f.liters_today
        water_applied += prev_day_l

        baseline_l = self.baseline_timer_liters_per_day * days
        water_saved = max(0.0, baseline_l - water_applied)
        water_saved_pct = (water_saved / baseline_l * 100.0) if baseline_l > 0 else 0.0

        solar_wh = sum(max(0.0, f.solar_w) * self.sample_interval_h for f in self.frames)
        co2_avoided_kg = (solar_wh / 1000.0) * self.grid_kg_co2_per_kwh

        return {
            "schema": "sdg-impact-v1",
            "kit": "open-permaculture-biohub-kit",
            "verified": False,
            "source": "modeled_estimate",
            "sdgs": ["SDG2", "SDG6", "SDG13", "SDG15"],
            "window_hours": round(window_h, 2),
            "water_applied_l": round(water_applied, 2),
            "baseline_timer_water_l": round(baseline_l, 2),
            "water_saved_l": round(water_saved, 2),
            "water_saved_pct": round(water_saved_pct, 1),
            "mean_soil_moisture_pct": round(sum(f.soil_pct for f in self.frames) / n, 1),
            "mean_vpd_kpa": round(sum(f.vpd_kpa for f in self.frames) / n, 2),
            "mean_bio_acoustic_index": round(sum(f.bio_idx for f in self.frames) / n, 1),
            "solar_energy_wh": round(solar_wh, 1),
            "co2_avoided_kg_est": round(co2_avoided_kg, 3),
            "assumptions": {
                "baseline_timer_liters_per_day": self.baseline_timer_liters_per_day,
                "grid_kg_co2_per_kwh": self.grid_kg_co2_per_kwh,
                "note": "Modeled ecological & water estimate only; not a verified credit.",
            },
        }
