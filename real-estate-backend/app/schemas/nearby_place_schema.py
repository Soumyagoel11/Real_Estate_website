from pydantic import BaseModel

class NearbyPlaceCreate(BaseModel):
    name: str
    type: str
    distance_km: float

class NearbyPlaceResponse(BaseModel):
    id: int
    name: str
    type: str
    distance_km: float

    class Config:
        from_attributes = True