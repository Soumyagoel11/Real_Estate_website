from pydantic import BaseModel
from datetime import datetime

class ChatCreate(BaseModel):
    message: str


class ChatResponse(BaseModel):
    id: int
    message: str
    sender_id: int
    property_id: int
    created_at: datetime

    class Config:
        orm_mode = True