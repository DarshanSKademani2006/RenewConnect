
from typing import Optional

from pydantic import BaseModel, Field, ConfigDict


class FeedbackCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=5, max_length=120)
    category: str = Field(..., min_length=2, max_length=50)
    rating: int = Field(..., ge=1, le=5)
    message: str = Field(..., min_length=5, max_length=1000)


class CommunitySubmissionCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    participant_name: str = Field(..., min_length=2, max_length=100)
    role: str = Field(..., min_length=2, max_length=60)
    activity_type: str = Field(..., min_length=2, max_length=60)
    title: str = Field(..., min_length=3, max_length=150)
    description: str = Field(..., min_length=10, max_length=1200)


class ActivityLogCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    session_user: str = Field(
        default="Community Member",
        min_length=2,
        max_length=80
    )
    activity_type: str = Field(..., min_length=2, max_length=50)
    item_title: str = Field(..., min_length=2, max_length=150)
    details: Optional[str] = Field(default="", max_length=300)


class SavedResourceCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    session_user: str = Field(
        default="Community Member",
        min_length=2,
        max_length=80
    )
    resource_title: str = Field(..., min_length=2, max_length=150)
    resource_category: str = Field(..., min_length=2, max_length=60)
    resource_url: Optional[str] = Field(default="#", max_length=250)


class CampaignParticipationCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    session_user: str = Field(
        default="Community Member",
        min_length=2,
        max_length=80
    )
    campaign_title: str = Field(..., min_length=3, max_length=150)


class PracticeTrackingCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    session_user: str = Field(
        default="Community Member",
        min_length=2,
        max_length=80
    )
    practice_title: str = Field(..., min_length=3, max_length=150)


class SolarEstimateRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    monthly_units_kwh: float = Field(..., gt=0, le=50000)
    rooftop_area_sqft: float = Field(..., gt=0, le=100000)
    location: str = Field(..., min_length=2, max_length=80)
    tariff_inr_per_kwh: float = Field(default=7.5, gt=0, le=30)


class EnergySavingRequest(BaseModel):
    monthly_units_kwh: float = Field(..., gt=0, le=50000)
    tariff_inr_per_kwh: float = Field(default=7.5, gt=0, le=30)
    led_upgrade: bool = False
    bldc_fans: bool = False
    solar_water_heater: bool = False
    standby_power_cut: bool = False
    five_star_ac: bool = False
