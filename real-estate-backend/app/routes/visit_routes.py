from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.visit import Visit
from app.models.property import Property
from app.schemas.visit_schema import VisitCreate, VisitResponse
from app.dependencies.auth_dependency import require_buyer, require_agent

router = APIRouter(prefix="/visits", tags=["Visits"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
@router.post("/{property_id}", response_model=VisitResponse)
def request_visit(
    property_id: int,
    visit_data: VisitCreate,
    db: Session = Depends(get_db),
    current_user = Depends(require_buyer)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    visit = Visit(
        visit_time=visit_data.visit_time,
        property_id=property_id,
        buyer_id=current_user.id
    )

    db.add(visit)
    db.commit()
    db.refresh(visit)

    return visit
@router.get("/property/{property_id}", response_model=list[VisitResponse])
def get_property_visits(
    property_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(require_agent)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if property_obj.agent_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    visits = db.query(Visit).filter(Visit.property_id == property_id).all()

    return visits