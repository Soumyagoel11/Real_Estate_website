from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload

from app.database import SessionLocal
from app.models.property import Property
from app.models.property_image import PropertyImage
from app.models.nearby_place import NearbyPlace
from app.models.amenity import Amenity
from app.models.property_amenity import PropertyAmenity
from app.models.saved_property import SavedProperty

from app.schemas.property_schema import (
    PropertyCreate,
    PropertyResponse,
    PropertyDetailResponse,
    PropertyUpdate
)
from app.schemas.property_image_schema import (
    PropertyImageCreate,
    PropertyImageResponse
)
from app.schemas.nearby_place_schema import (
    NearbyPlaceCreate,
    NearbyPlaceResponse
)
from app.schemas.amenity_schema import (
    AmenityCreate,
    AmenityResponse
)
from app.schemas.saved_property_schema import (
    SavedPropertyDetailResponse
)

from app.dependencies.auth_dependency import (
    require_agent,
    require_buyer
)
from fastapi import Query


router = APIRouter(prefix="/properties", tags=["Properties"])


# ================= DB Dependency =================
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ================= CREATE PROPERTY (Agent Only) =================
@router.post("/", response_model=PropertyResponse)
def create_property(
    property_data: PropertyCreate,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):
    new_property = Property(
        title=property_data.title,
        overview=property_data.overview,
        price=property_data.price,
        property_type=property_data.property_type,
        city=property_data.city,
        address=property_data.address,
        bedrooms=property_data.bedrooms,
        bathrooms=property_data.bathrooms,
        area_sqft=property_data.area_sqft,
        agent_id=current_user.id
    )

    db.add(new_property)
    db.commit()
    db.refresh(new_property)

    return new_property


# ================= GET ALL PROPERTIES (Public) =================
def _properties_list_query(db: Session):
    return db.query(Property).options(joinedload(Property.images))


@router.get("/", response_model=list[PropertyResponse])
def get_all_properties(db: Session = Depends(get_db)):
    return _properties_list_query(db).all()

@router.get("/search", response_model=list[PropertyResponse])
def search_properties(
    city: str | None = Query(default=None),
    min_price: float | None = Query(default=None),
    max_price: float | None = Query(default=None),
    bedrooms: int | None = Query(default=None),
    property_type: str | None = Query(default=None),
    sort_by: str | None = Query(default=None),
    limit: int = Query(default=10, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    db: Session = Depends(get_db)
):

    query = _properties_list_query(db)

    # ---- Filters ----
    if city:
        query = query.filter(Property.city.ilike(f"%{city}%"))

    if min_price:
        query = query.filter(Property.price >= min_price)

    if max_price:
        query = query.filter(Property.price <= max_price)

    if bedrooms:
        query = query.filter(Property.bedrooms == bedrooms)

    if property_type:
        query = query.filter(Property.property_type.ilike(f"%{property_type}%"))

    # ---- Sorting ----
    if sort_by == "price_asc":
        query = query.order_by(Property.price.asc())

    elif sort_by == "price_desc":
        query = query.order_by(Property.price.desc())

    elif sort_by == "newest":
        query = query.order_by(Property.created_at.desc())

    elif sort_by == "area_desc":
        query = query.order_by(Property.area_sqft.desc())

    # ---- Pagination ----
    return query.offset(offset).limit(limit).all()

@router.get("/me/my-properties", response_model=list[PropertyResponse])
def get_my_properties(
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    return (
        db.query(Property)
        .filter(Property.agent_id == current_user.id)
        .all()
    )
# ================= GET PROPERTY DETAIL (Public) =================
@router.get("/{property_id}", response_model=PropertyDetailResponse)
def get_property_detail(property_id: int, db: Session = Depends(get_db)):

    property_obj = (
        db.query(Property)
        .options(
            joinedload(Property.images),
            joinedload(Property.nearby_places),
            joinedload(Property.amenities).joinedload(PropertyAmenity.amenity)
        )
        .filter(Property.id == property_id)
        .first()
    )

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    return property_obj


# ================= ADD PROPERTY IMAGE (Agent Only) =================
@router.post("/{property_id}/images", response_model=PropertyImageResponse)
def add_property_image(
    property_id: int,
    image_data: PropertyImageCreate,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    if property_obj.agent_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    new_image = PropertyImage(
        image_url=image_data.image_url,
        property_id=property_id
    )

    db.add(new_image)
    db.commit()
    db.refresh(new_image)

    return new_image


# ================= ADD NEARBY PLACE (Agent Only) =================
@router.post("/{property_id}/nearby", response_model=NearbyPlaceResponse)
def add_nearby_place(
    property_id: int,
    place_data: NearbyPlaceCreate,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    if property_obj.agent_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    new_place = NearbyPlace(
        name=place_data.name,
        type=place_data.type,
        distance_km=place_data.distance_km,
        property_id=property_id
    )

    db.add(new_place)
    db.commit()
    db.refresh(new_place)

    return new_place


# ================= CREATE AMENITY (Agent Only) =================
@router.post("/amenities", response_model=AmenityResponse)
def create_amenity(
    amenity_data: AmenityCreate,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    existing = db.query(Amenity).filter(Amenity.name == amenity_data.name).first()
    if existing:
        return existing

    new_amenity = Amenity(name=amenity_data.name)
    db.add(new_amenity)
    db.commit()
    db.refresh(new_amenity)

    return new_amenity


# ================= LINK AMENITY TO PROPERTY (Agent Only) =================
@router.post("/{property_id}/amenities/{amenity_id}")
def link_amenity_to_property(
    property_id: int,
    amenity_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    if property_obj.agent_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    link = PropertyAmenity(
        property_id=property_id,
        amenity_id=amenity_id
    )

    db.add(link)
    db.commit()

    return {"message": "Amenity linked successfully"}


# ================= SAVE PROPERTY (Buyer Only) =================
@router.post("/{property_id}/save", response_model=SavedPropertyDetailResponse)
def save_property(
    property_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(require_buyer)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    existing = db.query(SavedProperty).filter(
        SavedProperty.buyer_id == current_user.id,
        SavedProperty.property_id == property_id
    ).first()

    if existing:
        return existing

    new_save = SavedProperty(
        buyer_id=current_user.id,
        property_id=property_id
    )

    db.add(new_save)
    db.commit()
    db.refresh(new_save)

    return new_save


# ================= GET MY SAVED PROPERTIES (Buyer Only) =================
@router.get("/me/saved-properties", response_model=list[SavedPropertyDetailResponse])
def get_my_saved_properties(
    db: Session = Depends(get_db),
    current_user = Depends(require_buyer)
):

    saved_list = (
        db.query(SavedProperty)
        .options(joinedload(SavedProperty.property).joinedload(Property.images))
        .filter(SavedProperty.buyer_id == current_user.id)
        .all()
    )

    return saved_list
@router.delete("/{property_id}/save")
def remove_saved_property(
    property_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(require_buyer)
):

    saved = db.query(SavedProperty).filter(
        SavedProperty.buyer_id == current_user.id,
        SavedProperty.property_id == property_id
    ).first()

    if not saved:
        raise HTTPException(status_code=404, detail="Saved property not found")

    db.delete(saved)
    db.commit()

    return {"message": "Property removed from saved list"}
@router.put("/{property_id}", response_model=PropertyResponse)
def update_property(
    property_id: int,
    property_data: PropertyUpdate,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    if property_obj.agent_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    for key, value in property_data.dict(exclude_unset=True).items():
        setattr(property_obj, key, value)

    db.commit()
    db.refresh(property_obj)

    return property_obj
@router.delete("/{property_id}")
def delete_property(
    property_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    if property_obj.agent_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    db.delete(property_obj)
    db.commit()

    return {"message": "Property deleted successfully"}
@router.patch("/{property_id}/status")
def update_property_status(
    property_id: int,
    status: str,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    if property_obj.agent_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    valid_status = ["available", "under_offer", "sold"]

    if status not in valid_status:
        raise HTTPException(status_code=400, detail="Invalid status")

    property_obj.status = status

    db.commit()
    db.refresh(property_obj)

    return {"message": f"Property status updated to {status}"}
@router.get("/nearby", response_model=list[PropertyResponse])
def get_nearby_properties(
    lat: float,
    lng: float,
    radius: float = 10,
    db: Session = Depends(get_db)
):

    properties = _properties_list_query(db).all()

    result = []

    for prop in properties:
        if prop.latitude is None or prop.longitude is None:
            continue

        # Haversine formula
        R = 6371

        dlat = radians(prop.latitude - lat)
        dlng = radians(prop.longitude - lng)

        a = sin(dlat/2)**2 + cos(radians(lat)) * cos(radians(prop.latitude)) * sin(dlng/2)**2
        c = 2 * atan2(sqrt(a), sqrt(1-a))

        distance = R * c

        if distance <= radius:
            result.append(prop)

    return result
