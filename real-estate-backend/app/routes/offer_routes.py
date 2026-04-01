from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.offer import Offer
from app.models.property import Property
from app.schemas.offer_schema import OfferCreate, OfferResponse
from app.dependencies.auth_dependency import require_buyer
from app.dependencies.auth_dependency import require_agent

router = APIRouter(prefix="/offers", tags=["Offers"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/{property_id}", response_model=OfferResponse)
def create_offer(
    property_id: int,
    offer_data: OfferCreate,
    db: Session = Depends(get_db),
    current_user=Depends(require_buyer)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    new_offer = Offer(
        offer_price=offer_data.offer_price,
        property_id=property_id,
        buyer_id=current_user.id
    )

    db.add(new_offer)
    db.commit()
    db.refresh(new_offer)

    return new_offer
@router.get("/property/{property_id}", response_model=list[OfferResponse])
def get_property_offers(
    property_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    if property_obj.agent_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    offers = db.query(Offer).filter(Offer.property_id == property_id).all()

    return offers
@router.patch("/{offer_id}/accept")
def accept_offer(
    offer_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    offer = db.query(Offer).filter(Offer.id == offer_id).first()

    if not offer:
        raise HTTPException(status_code=404, detail="Offer not found")

    property_obj = db.query(Property).filter(Property.id == offer.property_id).first()

    if property_obj.agent_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    offer.status = "accepted"
    property_obj.status = "under_offer"

    db.commit()

    return {"message": "Offer accepted"}
@router.patch("/{offer_id}/reject")
def reject_offer(
    offer_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    offer = db.query(Offer).filter(Offer.id == offer_id).first()

    if not offer:
        raise HTTPException(status_code=404, detail="Offer not found")

    property_obj = db.query(Property).filter(Property.id == offer.property_id).first()

    if property_obj.agent_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    offer.status = "rejected"

    db.commit()

    return {"message": "Offer rejected"}
