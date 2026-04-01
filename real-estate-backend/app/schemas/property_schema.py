from pydantic import BaseModel, ConfigDict
from typing import Optional
from typing import List
from app.schemas.amenity_schema import AmenityResponse

class PropertyCreate(BaseModel):
    title: str
    overview: Optional[str]
    price: float
    property_type: str
    city: str
    address: str
    bedrooms: int
    bathrooms: int
    area_sqft: float

class PropertyResponse(BaseModel):
    id: int
    title: str
    price: float
    city: str
    property_type: str
    status: str = "available"
    bedrooms: int | None = None
    bathrooms: int | None = None
    area_sqft: float | None = None
    address: str | None = None
    latitude: float | None = None
    longitude: float | None = None
    cover_image: str | None = None

    model_config = ConfigDict(from_attributes=True)

class ImageResponse(BaseModel):
    id: int
    image_url: str

    class Config:
        from_attributes = True


class NearbyPlaceResponse(BaseModel):
    id: int
    name: str
    type: str
    distance_km: float

    class Config:
        from_attributes = True
class PropertyAmenityResponse(BaseModel):
    id: int
    amenity: AmenityResponse

    class Config:
        from_attributes = True

class PropertyDetailResponse(BaseModel):
    id: int
    title: str
    overview: str | None
    price: float
    property_type: str
    status: str
    city: str
    address: str
    bedrooms: int | None
    bathrooms: int | None
    area_sqft: float | None
    latitude: float | None = None
    longitude: float | None = None
    three_d_tour_url: str | None = None
    satellite_view_url: str | None = None
    expected_5yr_growth: float | None = None
    expected_10yr_growth: float | None = None
    cover_image: str | None = None

    images: List[ImageResponse] = []
    nearby_places: List[NearbyPlaceResponse] = []
    amenities: list[PropertyAmenityResponse] = []

    model_config = ConfigDict(from_attributes=True)
class PropertyUpdate(BaseModel):
    title: str | None = None
    overview: str | None = None
    price: float | None = None
    property_type: str | None = None
    city: str | None = None
    address: str | None = None
    bedrooms: int | None = None
    bathrooms: int | None = None
    area_sqft: float | None = None
