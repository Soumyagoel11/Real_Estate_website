from pydantic import BaseModel
from datetime import datetime


class OfferCreate(BaseModel):
    offer_price: float


class OfferResponse(BaseModel):
    id: int
    offer_price: float
    status: str
    property_id: int
    buyer_id: int
    created_at: datetime

    class Config:
        orm_mode = True