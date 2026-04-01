from sqlalchemy import Column, Integer, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class PropertyAmenity(Base):
    __tablename__ = "property_amenities"

    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"))
    amenity_id = Column(Integer, ForeignKey("amenities.id"))

    property = relationship("Property", back_populates="amenities")
    amenity = relationship("Amenity")