from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class Property(Base):
    __tablename__ = "properties"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    overview = Column(String)
    price = Column(Float, nullable=False)
    property_type = Column(String)
    status = Column(String, default="available")

    city = Column(String)
    address = Column(String)
    latitude = Column(Float)
    longitude = Column(Float)

    bedrooms = Column(Integer)
    bathrooms = Column(Integer)
    area_sqft = Column(Float)

    three_d_tour_url = Column(String)
    satellite_view_url = Column(String)

    expected_5yr_growth = Column(Float)
    expected_10yr_growth = Column(Float)

    created_at = Column(DateTime, default=datetime.utcnow)

    agent_id = Column(Integer, ForeignKey("users.id"))
    developer_id = Column(Integer, ForeignKey("developers.id"))

    agent = relationship("User")
    images = relationship("PropertyImage", back_populates="property", cascade="all, delete")

    nearby_places = relationship("NearbyPlace", back_populates="property", cascade="all, delete")

    amenities = relationship("PropertyAmenity", back_populates="property", cascade="all, delete")

    developer = relationship("Developer", back_populates="properties")

    @property
    def cover_image(self) -> str | None:
        for im in self.images or []:
            if im.image_url:
                return str(im.image_url).strip()
        return None