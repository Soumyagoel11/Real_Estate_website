from pydantic import BaseModel
from datetime import datetime

class VisitCreate(BaseModel):
    visit_time: datetime


class VisitResponse(BaseModel):
    id: int
    visit_time: datetime
    status: str
    buyer_id: int
    property_id: int

    class Config:
        orm_mode = True