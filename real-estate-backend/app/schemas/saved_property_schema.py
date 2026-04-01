from pydantic import BaseModel
from datetime import datetime
from app.schemas.property_schema import PropertyResponse

class SavedPropertyDetailResponse(BaseModel):
    id: int
    created_at: datetime
    property: PropertyResponse

    class Config:
        from_attributes = True