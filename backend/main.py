
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from contextlib import asynccontextmanager
import os

from .database import init_db, get_connection
from .models import (
    FeedbackCreate,
    CommunitySubmissionCreate,
    ActivityLogCreate,
    SavedResourceCreate,
    SolarEstimateRequest,
    EnergySavingRequest,
    CampaignParticipationCreate,
    PracticeTrackingCreate,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="RenewConnect API",
    description="Renewable Energy and Sustainable Community Portal Backend",
    version="2.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# HEALTH CHECK
# --------------------------------------------------

@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "service": "RenewConnect Portal",
        "version": "2.0.0"
    }


# --------------------------------------------------
# SOLAR ESTIMATOR
# --------------------------------------------------

@app.post("/api/tools/solar-estimator")
def estimate_solar(req: SolarEstimateRequest):

    location_yield = {
        "Karnataka (Bengaluru / Tumakuru)": 4.2,
        "North Karnataka (Kalaburagi / Bidar / Hubballi)": 4.5,
        "Coastal Karnataka (Mangaluru / Udupi)": 3.9,
        "Rajasthan / Gujarat": 4.8,
        "Maharashtra / Telangana": 4.3,
        "Other Indian Region": 4.0,
    }

    daily_yield = location_yield.get(req.location, 4.0)

    # Approximate performance ratio accounts for system losses
    performance_ratio = 0.80

    monthly_yield = daily_yield * 30 * performance_ratio

    max_capacity_by_area = req.rooftop_area_sqft / 100

    required_capacity = (
        req.monthly_units_kwh / monthly_yield
    )

    recommended_capacity = min(
        max_capacity_by_area,
        required_capacity
    )

    recommended_capacity = round(recommended_capacity, 2)

    area_limited = max_capacity_by_area < required_capacity

    monthly_generation = round(
        recommended_capacity * monthly_yield, 1
    )

    monthly_savings = round(
        monthly_generation * req.tariff_inr_per_kwh
    )

    annual_savings = monthly_savings * 12

    gross_cost = round(recommended_capacity * 60000)

    annual_co2 = round(
        monthly_generation * 12 * 0.82, 1
    )

    return {
        "recommended_capacity_kw": recommended_capacity,
        "max_capacity_by_area_kw": round(max_capacity_by_area, 2),
        "required_capacity_by_usage_kw": round(required_capacity, 2),
        "area_limited": area_limited,
        "est_monthly_generation_kwh": monthly_generation,
        "est_monthly_savings_inr": monthly_savings,
        "est_annual_savings_inr": annual_savings,
        "est_gross_cost_inr": gross_cost,
        "est_annual_co2_kg": annual_co2,
        "assumptions": [
            f"Solar resource assumption: {daily_yield} kWh/kW/day for {req.location}.",
            "Performance ratio of 80% is used to account for approximate system losses.",
            "Rooftop requirement is estimated at 100 sq.ft per kW.",
            "Indicative installation cost is Rs. 60,000 per kW before subsidy.",
            "CO2 reduction uses an illustrative grid emission factor of 0.82 kg/kWh.",
            "Actual generation depends on shading, orientation, weather and equipment.",
            "This is an educational estimate, not a professional installation quotation."
        ]
    }


# --------------------------------------------------
# ENERGY SAVING CALCULATOR
# --------------------------------------------------

@app.post("/api/tools/energy-saving")
def estimate_energy_saving(req: EnergySavingRequest):

    measures = [
        (
            req.led_upgrade,
            "LED Lighting Upgrade",
            0.12,
            "~12% illustrative saving"
        ),
        (
            req.bldc_fans,
            "BLDC Energy-Efficient Fans",
            0.10,
            "~10% illustrative saving"
        ),
        (
            req.solar_water_heater,
            "Solar Water Heater Adoption",
            0.18,
            "Up to 18% illustrative saving"
        ),
        (
            req.standby_power_cut,
            "Eliminating Standby Loads",
            0.06,
            "~6% illustrative saving"
        ),
        (
            req.five_star_ac,
            "BEE 5-Star Inverter AC",
            0.14,
            "~14% illustrative saving"
        ),
    ]

    remaining_units = req.monthly_units_kwh
    breakdown = []
    total_saved = 0.0

    # Each measure is calculated against the remaining consumption
    # to reduce double-counting between overlapping measures.
    for selected, name, saving_rate, basis in measures:

        if selected:
            saved = round(remaining_units * saving_rate, 1)

            breakdown.append({
                "measure": name,
                "saved_kwh": saved,
                "basis": basis
            })

            total_saved += saved
            remaining_units -= saved

    total_saved = round(total_saved, 1)
    projected_usage = round(
        max(0, req.monthly_units_kwh - total_saved), 1
    )

    monthly_savings = round(
        total_saved * req.tariff_inr_per_kwh
    )

    annual_savings = monthly_savings * 12

    annual_co2 = round(total_saved * 12 * 0.82, 1)

    return {
        "original_monthly_kwh": req.monthly_units_kwh,
        "estimated_saved_kwh": total_saved,
        "projected_monthly_kwh": projected_usage,
        "monthly_savings_inr": monthly_savings,
        "annual_savings_inr": annual_savings,
        "annual_co2_kg": annual_co2,
        "breakdown": breakdown,
        "disclaimer": (
            "Illustrative estimates only. Actual savings depend on "
            "appliance ratings, operating hours, existing consumption "
            "and local electricity tariffs."
        )
    }


# --------------------------------------------------
# COMMUNITY SUBMISSIONS
# --------------------------------------------------

@app.get("/api/community")
def get_community_submissions():

    conn = get_connection()

    try:
        rows = conn.execute(
            """
            SELECT * FROM community_submissions
            ORDER BY created_at DESC
            """
        ).fetchall()

        return [dict(row) for row in rows]

    finally:
        conn.close()


@app.post("/api/community")
def create_community_submission(item: CommunitySubmissionCreate):

    conn = get_connection()

    try:
        cursor = conn.cursor()

        cursor.execute(
            """
            INSERT INTO community_submissions
            (participant_name, role, activity_type, title, description)
            VALUES (?, ?, ?, ?, ?)
            """,
            (
                item.participant_name.strip(),
                item.role.strip(),
                item.activity_type.strip(),
                item.title.strip(),
                item.description.strip()
            )
        )

        conn.commit()

        return {
            "id": cursor.lastrowid,
            "message": "Community submission recorded successfully."
        }

    finally:
        conn.close()


# --------------------------------------------------
# FEEDBACK
# --------------------------------------------------

@app.get("/api/feedback")
def get_feedback():

    conn = get_connection()

    try:
        rows = conn.execute(
            """
            SELECT * FROM feedback
            ORDER BY created_at DESC
            LIMIT 20
            """
        ).fetchall()

        return [dict(row) for row in rows]

    finally:
        conn.close()


@app.post("/api/feedback")
def submit_feedback(fb: FeedbackCreate):

    if "@" not in fb.email or "." not in fb.email:
        raise HTTPException(
            status_code=400,
            detail="Please enter a valid email address."
        )

    conn = get_connection()

    try:
        cursor = conn.cursor()

        cursor.execute(
            """
            INSERT INTO feedback
            (name, email, category, rating, message)
            VALUES (?, ?, ?, ?, ?)
            """,
            (
                fb.name.strip(),
                fb.email.strip(),
                fb.category.strip(),
                fb.rating,
                fb.message.strip()
            )
        )

        conn.commit()

        return {
            "id": cursor.lastrowid,
            "message": "Thank you! Your feedback has been saved."
        }

    finally:
        conn.close()


# --------------------------------------------------
# DASHBOARD
# --------------------------------------------------

@app.get("/api/dashboard/{session_user}")
def get_dashboard_data(session_user: str):

    conn = get_connection()

    try:
        activities = conn.execute(
            """
            SELECT * FROM user_activity
            WHERE session_user = ?
            ORDER BY created_at DESC
            LIMIT 20
            """,
            (session_user,)
        ).fetchall()

        saved = conn.execute(
            """
            SELECT * FROM saved_resources
            WHERE session_user = ?
            ORDER BY created_at DESC
            """,
            (session_user,)
        ).fetchall()

        campaigns = conn.execute(
            """
            SELECT * FROM campaign_participation
            WHERE session_user = ?
            ORDER BY created_at DESC
            """,
            (session_user,)
        ).fetchall()

        practices = conn.execute(
            """
            SELECT * FROM practice_tracking
            WHERE session_user = ?
            ORDER BY created_at DESC
            """,
            (session_user,)
        ).fetchall()

        feedback_count = conn.execute(
            "SELECT COUNT(*) FROM feedback"
        ).fetchone()[0]

        community_count = conn.execute(
            "SELECT COUNT(*) FROM community_submissions"
        ).fetchone()[0]

        return {
            "session_user": session_user,
            "activities": [dict(a) for a in activities],
            "saved_resources": [dict(s) for s in saved],
            "campaign_participation": [dict(c) for c in campaigns],
            "adopted_practices": [dict(p) for p in practices],
            "stats": {
                "viewed_count": len(activities),
                "saved_count": len(saved),
                "community_posts": community_count,
                "total_feedback": feedback_count,
                "campaigns_joined": len(campaigns),
                "practices_adopted": len(practices)
            }
        }

    finally:
        conn.close()


# --------------------------------------------------
# ACTIVITY LOGGING
# --------------------------------------------------

@app.post("/api/dashboard/activity")
def log_activity(act: ActivityLogCreate):

    conn = get_connection()

    try:
        conn.execute(
            """
            INSERT INTO user_activity
            (session_user, activity_type, item_title, details)
            VALUES (?, ?, ?, ?)
            """,
            (
                act.session_user.strip(),
                act.activity_type.strip(),
                act.item_title.strip(),
                act.details
            )
        )

        conn.commit()

        return {"status": "logged"}

    finally:
        conn.close()


# --------------------------------------------------
# SAVE RESOURCE
# --------------------------------------------------

@app.post("/api/dashboard/save")
def save_resource(res: SavedResourceCreate):

    conn = get_connection()

    try:
        existing = conn.execute(
            """
            SELECT id FROM saved_resources
            WHERE session_user = ? AND resource_title = ?
            """,
            (res.session_user, res.resource_title)
        ).fetchone()

        if existing:
            return {
                "status": "already_saved",
                "message": "Resource is already in your saved list."
            }

        conn.execute(
            """
            INSERT INTO saved_resources
            (session_user, resource_title, resource_category, resource_url)
            VALUES (?, ?, ?, ?)
            """,
            (
                res.session_user,
                res.resource_title,
                res.resource_category,
                res.resource_url
            )
        )

        conn.commit()

        return {
            "status": "saved",
            "message": "Resource saved to your dashboard!"
        }

    finally:
        conn.close()


@app.delete("/api/dashboard/save/{resource_id}")
def delete_saved_resource(resource_id: int):

    conn = get_connection()

    try:
        cursor = conn.execute(
            "DELETE FROM saved_resources WHERE id = ?",
            (resource_id,)
        )

        conn.commit()

        if cursor.rowcount == 0:
            raise HTTPException(
                status_code=404,
                detail="Saved resource not found."
            )

        return {"status": "deleted"}

    finally:
        conn.close()


# --------------------------------------------------
# CAMPAIGN PARTICIPATION
# --------------------------------------------------

@app.post("/api/campaigns/participate")
def participate_in_campaign(item: CampaignParticipationCreate):

    conn = get_connection()

    try:
        cursor = conn.execute(
            """
            INSERT OR IGNORE INTO campaign_participation
            (session_user, campaign_title)
            VALUES (?, ?)
            """,
            (
                item.session_user.strip(),
                item.campaign_title.strip()
            )
        )

        if cursor.rowcount == 0:
            return {
                "status": "already_joined",
                "message": "You have already joined this campaign."
            }

        conn.execute(
            """
            INSERT INTO user_activity
            (session_user, activity_type, item_title, details)
            VALUES (?, ?, ?, ?)
            """,
            (
                item.session_user,
                "Joined Campaign",
                item.campaign_title,
                "Community Participation"
            )
        )

        conn.commit()

        return {
            "status": "joined",
            "message": "Campaign participation saved successfully."
        }

    finally:
        conn.close()


@app.get("/api/campaigns/{session_user}")
def get_campaign_participation(session_user: str):

    conn = get_connection()

    try:
        rows = conn.execute(
            """
            SELECT * FROM campaign_participation
            WHERE session_user = ?
            ORDER BY created_at DESC
            """,
            (session_user,)
        ).fetchall()

        return [dict(row) for row in rows]

    finally:
        conn.close()


# --------------------------------------------------
# SUSTAINABLE PRACTICE TRACKING
# --------------------------------------------------

@app.post("/api/practices/adopt")
def adopt_practice(item: PracticeTrackingCreate):

    conn = get_connection()

    try:
        cursor = conn.execute(
            """
            INSERT OR IGNORE INTO practice_tracking
            (session_user, practice_title)
            VALUES (?, ?)
            """,
            (
                item.session_user.strip(),
                item.practice_title.strip()
            )
        )

        if cursor.rowcount == 0:
            return {
                "status": "already_adopted",
                "message": "This practice is already in your adopted list."
            }

        conn.execute(
            """
            INSERT INTO user_activity
            (session_user, activity_type, item_title, details)
            VALUES (?, ?, ?, ?)
            """,
            (
                item.session_user,
                "Adopted Practice",
                item.practice_title,
                "Sustainable Energy Practices"
            )
        )

        conn.commit()

        return {
            "status": "adopted",
            "message": "Sustainable practice saved successfully."
        }

    finally:
        conn.close()


@app.get("/api/practices/{session_user}")
def get_adopted_practices(session_user: str):

    conn = get_connection()

    try:
        rows = conn.execute(
            """
            SELECT * FROM practice_tracking
            WHERE session_user = ?
            ORDER BY created_at DESC
            """,
            (session_user,)
        ).fetchall()

        return [dict(row) for row in rows]

    finally:
        conn.close()


# --------------------------------------------------
# FRONTEND STATIC FILES
# --------------------------------------------------

FRONTEND_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "frontend")
)

app.mount(
    "/css",
    StaticFiles(directory=os.path.join(FRONTEND_DIR, "css")),
    name="css"
)

app.mount(
    "/js",
    StaticFiles(directory=os.path.join(FRONTEND_DIR, "js")),
    name="js"
)


@app.get("/")
def serve_index():

    return FileResponse(
        os.path.join(FRONTEND_DIR, "index.html")
    )
