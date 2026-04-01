from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class NearbyPlace(Base):
    __tablename__ = "nearby_places"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    type = Column(String)  # airport, mall, hospital
    distance_km = Column(Float)

    property_id = Column(Integer, ForeignKey("properties.id"))

    property = relationship("Property", back_populates="nearby_places")