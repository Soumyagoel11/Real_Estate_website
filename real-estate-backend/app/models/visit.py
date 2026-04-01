from sqlalchemy import Column, Integer, DateTime, String, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class Visit(Base):
    __tablename__ = "visits"

    id = Column(Integer, primary_key=True, index=True)

    visit_time = Column(DateTime, nullable=False)

    status = Column(String, default="pending")

    buyer_id = Column(Integer, ForeignKey("users.id"))
    property_id = Column(Integer, ForeignKey("properties.id"))

    created_at = Column(DateTime, default=datetime.utcnow)

    buyer = relationship("User")
    property = relationship("Property")