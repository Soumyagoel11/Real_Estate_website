from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.property import Property

router = APIRouter(prefix="/ai", tags=["AI Assistant"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/recommend")
def recommend_properties(
    city: str,
    max_price: float,
    db: Session = Depends(get_db)
):

    properties = db.query(Property).filter(
        Property.city.ilike(f"%{city}%"),
        Property.price <= max_price
    ).limit(5).all()

    result = []

    for p in properties:
        result.append({
            "title": p.title,
            "price": p.price,
            "city": p.city
        })

    return {
        "message": "Here are some recommended properties",
        "properties": result
    }