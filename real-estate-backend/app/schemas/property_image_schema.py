from pydantic import BaseModel

class PropertyImageCreate(BaseModel):
    image_url: str

class PropertyImageResponse(BaseModel):
    id: int
    image_url: str

    class Config:
        from_attributes = True