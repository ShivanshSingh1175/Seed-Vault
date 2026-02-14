from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import os
from dotenv import load_dotenv
from supabase import create_client, Client
import math
from datetime import datetime

load_dotenv()

app = FastAPI(title="Seed Vault API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Supabase client
supabase: Client = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_KEY")
)

# Models
class Seed(BaseModel):
    id: Optional[str] = None
    name: str
    variety: Optional[str] = None
    gps_lat: float
    gps_lng: float
    elevation_m: Optional[int] = None
    resilience_traits: dict
    oral_history: Optional[str] = None
    risk_score: Optional[float] = 0.0

class Vault(BaseModel):
    id: Optional[str] = None
    name: str
    community_wallet: Optional[str] = None
    gps_lat: float
    gps_lng: float
    funding_goal: float = 1.0
    raised: float = 0.0
    milestone: Optional[str] = None

class FundingRequest(BaseModel):
    amount: float
    tx_hash: Optional[str] = None

# Helper functions
def calculate_resilience_score(traits: dict) -> float:
    """Calculate resilience score based on traits"""
    score = 0.5  # Base score
    
    if traits.get("deep_rooted"):
        score += 0.2
    if traits.get("water_tolerant"):
        score += 0.3
    if traits.get("drought_resistant"):
        score += 0.2
    if traits.get("salt_tolerant"):
        score += 0.1
    
    return min(score, 1.0)

def haversine_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Calculate distance between two points in km"""
    R = 6371  # Earth radius in km
    
    lat1_rad = math.radians(lat1)
    lat2_rad = math.radians(lat2)
    delta_lat = math.radians(lat2 - lat1)
    delta_lon = math.radians(lon2 - lon1)
    
    a = math.sin(delta_lat/2)**2 + math.cos(lat1_rad) * math.cos(lat2_rad) * math.sin(delta_lon/2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
    
    return R * c

# Routes
@app.get("/")
def read_root():
    return {"message": "Seed Vault API", "version": "1.0.0"}

@app.get("/seeds")
def get_seeds(lat: Optional[float] = None, lng: Optional[float] = None, radius: Optional[float] = None):
    """Get all seeds or filter by location"""
    try:
        response = supabase.table("seeds").select("*").execute()
        seeds = response.data
        
        # Calculate resilience scores
        for seed in seeds:
            seed["resilience_score"] = calculate_resilience_score(seed.get("resilience_traits", {}))
        
        # Filter by radius if provided
        if lat and lng and radius:
            filtered_seeds = []
            for seed in seeds:
                distance = haversine_distance(lat, lng, seed["gps_lat"], seed["gps_lng"])
                if distance <= radius:
                    seed["distance_km"] = round(distance, 2)
                    filtered_seeds.append(seed)
            return filtered_seeds
        
        return seeds
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/flood-alert/{district}")
def trigger_flood_alert(district: str, radius_km: float = 50):
    """Trigger flood alert for a district and increase risk scores for nearby seeds"""
    try:
        # Get district center coordinates from flood zones data
        # For MVP, use predefined coordinates for known districts
        district_coords = {
            "Dehradun": (30.3165, 78.0322),
            "Patna": (25.5941, 85.1376),
            "Varanasi": (25.3176, 82.9739),
            "Haridwar": (29.9457, 78.1642),
            "Lucknow": (26.8467, 80.9462)
        }
        
        if district not in district_coords:
            raise HTTPException(status_code=400, detail=f"Unknown district: {district}")
        
        center_lat, center_lng = district_coords[district]
        
        # Get all seeds
        response = supabase.table("seeds").select("*").execute()
        seeds = response.data
        
        # Filter seeds within radius and collect IDs
        affected_seed_ids = []
        for seed in seeds:
            distance = haversine_distance(center_lat, center_lng, seed["gps_lat"], seed["gps_lng"])
            if distance <= radius_km:
                affected_seed_ids.append(seed["id"])
        
        # Batch update risk scores for affected seeds only
        if affected_seed_ids:
            # Update each seed (Supabase Python client doesn't support batch updates easily)
            # For production, use raw SQL with WHERE id IN (...)
            for seed_id in affected_seed_ids:
                current_seed = next((s for s in seeds if s["id"] == seed_id), None)
                if current_seed:
                    new_risk = min(current_seed.get("risk_score", 0.0) + 0.3, 1.0)
                    supabase.table("seeds").update({
                        "risk_score": new_risk
                    }).eq("id", seed_id).execute()
        
        # Log event
        event_data = {
            "type": "flood_alert",
            "details": {
                "district": district,
                "center_lat": center_lat,
                "center_lng": center_lng,
                "radius_km": radius_km,
                "affected_seeds": len(affected_seed_ids)
            }
        }
        supabase.table("events").insert(event_data).execute()
        
        return {
            "message": f"Flood alert triggered for {district}",
            "affected_seeds": len(affected_seed_ids),
            "district": district,
            "radius_km": radius_km
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/vaults")
def get_vaults():
    """Get all vaults with funding progress"""
    try:
        response = supabase.table("vaults").select("*").execute()
        vaults = response.data
        
        for vault in vaults:
            vault["progress_percent"] = round((vault["raised"] / vault["funding_goal"]) * 100, 2)
        
        return vaults
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/fund-vault/{vault_id}")
def fund_vault(vault_id: str, funding: FundingRequest):
    """Record vault funding after blockchain confirmation"""
    try:
        # Get current vault
        response = supabase.table("vaults").select("*").eq("id", vault_id).execute()
        if not response.data:
            raise HTTPException(status_code=404, detail="Vault not found")
        
        vault = response.data[0]
        new_raised = vault["raised"] + funding.amount
        
        # Update vault
        supabase.table("vaults").update({
            "raised": new_raised
        }).eq("id", vault_id).execute()
        
        # Log event
        event_data = {
            "vault_id": vault_id,
            "type": "funded",
            "details": {
                "amount": funding.amount,
                "tx_hash": funding.tx_hash,
                "new_total": new_raised
            }
        }
        supabase.table("events").insert(event_data).execute()
        
        return {
            "message": "Funding recorded",
            "vault_id": vault_id,
            "amount": funding.amount,
            "new_total": new_raised
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/confirm-funding")
def confirm_funding(vault_id: str, amount: float, tx_hash: str):
    """Confirm funding after blockchain transaction is mined"""
    try:
        # This is the same as fund_vault but with explicit parameters
        # Kept separate for clarity in frontend flow
        funding = FundingRequest(amount=amount, tx_hash=tx_hash)
        return fund_vault(vault_id, funding)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/evacuate-seed/{seed_id}")
def evacuate_seed(seed_id: str):
    """Log seed evacuation event"""
    try:
        # Verify seed exists
        response = supabase.table("seeds").select("*").eq("id", seed_id).execute()
        if not response.data:
            raise HTTPException(status_code=404, detail="Seed not found")
        
        seed = response.data[0]
        
        # Reset risk score
        supabase.table("seeds").update({
            "risk_score": 0.0
        }).eq("id", seed_id).execute()
        
        # Log event
        event_data = {
            "seed_id": seed_id,
            "type": "evacuate",
            "details": {
                "seed_name": seed["name"],
                "previous_risk": seed.get("risk_score", 0.0)
            }
        }
        supabase.table("events").insert(event_data).execute()
        
        return {
            "message": "Seed evacuated successfully",
            "seed_id": seed_id,
            "seed_name": seed["name"]
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/events")
def get_events(limit: int = 50):
    """Get recent events"""
    try:
        response = supabase.table("events").select("*").order("timestamp", desc=True).limit(limit).execute()
        return response.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
