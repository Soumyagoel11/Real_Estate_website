from sqlalchemy import Column, Integer, String, Float
from sqlalchemy.orm import relationship
from app.database import Base

class Developer(Base):
    __tablename__ = "developers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    market_presence_years = Column(Integer)
    on_time_delivery_percent = Column(Float)

    properties = relationship("Property", back_populates="developer")