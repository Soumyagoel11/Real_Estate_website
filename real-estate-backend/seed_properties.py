"""
Load the database with sample properties for development/demo.

Prerequisites: PostgreSQL running and DATABASE_URL in app/database.py (or env) valid.

Usage (from real-estate-backend folder):
  python seed_properties.py              # Seed once if the seed agent has no listings yet
  python seed_properties.py --reset      # Remove seed agent's properties, then insert fresh set
  python seed_properties.py --append     # Always add another full batch (duplicate agent listings)
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

# Ensure imports work when run from project root
sys.path.insert(0, str(Path(__file__).resolve().parent))

from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Property, PropertyImage, User
from app.utils.hash import hash_password

SEED_AGENT_EMAIL = "seed.agent@estatehub.com"
SEED_AGENT_NAME = "Demo Agent"
SEED_AGENT_PASSWORD = "Agent123!"
SEED_AGENT_ROLE = "agent"

SAMPLE_PROPERTIES = [
    {
        "title": "Luxury 3BHK Apartment – Cyber City, Gurgaon",
        "overview": "Spacious corner unit with modular kitchen, two balconies, and club access.",
        "price": 8_500_000.0,
        "property_type": "apartment",
        "city": "Gurgaon",
        "address": "Sector 21, DLF Phase 4, Gurgaon, Haryana",
        "latitude": 28.4595,
        "longitude": 77.0266,
        "bedrooms": 3,
        "bathrooms": 3,
        "area_sqft": 1850.0,
        "image": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
    },
    {
        "title": "4BHK Villa with Private Garden – Whitefield",
        "overview": "Gated community villa with small lawn, covered parking for two cars.",
        "price": 24_500_000.0,
        "property_type": "villa",
        "city": "Bangalore",
        "address": "Whitefield Main Road, Bangalore, Karnataka",
        "latitude": 12.9698,
        "longitude": 77.7500,
        "bedrooms": 4,
        "bathrooms": 4,
        "area_sqft": 3400.0,
        "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
    },
    {
        "title": "Modern 2BHK near IT Park – Hinjewadi",
        "overview": "Ideal for young professionals; fibre-ready, gym and pool in society.",
        "price": 4_800_000.0,
        "property_type": "apartment",
        "city": "Pune",
        "address": "Phase 1, Hinjewadi, Pune, Maharashtra",
        "latitude": 18.5912,
        "longitude": 73.7389,
        "bedrooms": 2,
        "bathrooms": 2,
        "area_sqft": 1150.0,
        "image": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    },
    {
        "title": "Commercial Office – Connaught Place",
        "overview": "Prime visibility, lift access, suitable for fintech / consultancy.",
        "price": 18_000_000.0,
        "property_type": "office",
        "city": "Delhi",
        "address": "Block B, Connaught Place, New Delhi",
        "latitude": 28.6304,
        "longitude": 77.2177,
        "bedrooms": 0,
        "bathrooms": 2,
        "area_sqft": 2200.0,
        "image": "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
    },
    {
        "title": "Residential Plot – Gated Community Hyderabad",
        "overview": "East-facing clear-title plot; ready for construction.",
        "price": 3_800_000.0,
        "property_type": "plot",
        "city": "Hyderabad",
        "address": "Electronic City Phase 2, Hyderabad, Telangana",
        "latitude": 17.3850,
        "longitude": 78.4867,
        "bedrooms": 0,
        "bathrooms": 0,
        "area_sqft": 2400.0,
        "image": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200",
    },
    {
        "title": "Cozy 1BHK Studio – Andheri East",
        "overview": "Walk to metro; semi-furnished; ideal rental yield.",
        "price": 28_000.0,
        "property_type": "apartment",
        "city": "Mumbai",
        "address": "Andheri East, Mumbai, Maharashtra",
        "latitude": 19.1136,
        "longitude": 72.8697,
        "bedrooms": 1,
        "bathrooms": 1,
        "area_sqft": 520.0,
        "image": "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200",
    },
    {
        "title": "Sea-view 3BHK – Marine Drive",
        "overview": "High floor, premium tower, concierge and valet.",
        "price": 65_000_000.0,
        "property_type": "apartment",
        "city": "Mumbai",
        "address": "Marine Drive, Mumbai, Maharashtra",
        "latitude": 18.9442,
        "longitude": 72.8235,
        "bedrooms": 3,
        "bathrooms": 3,
        "area_sqft": 2100.0,
        "image": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
    },
    {
        "title": "Independent Floor – South Extension",
        "overview": "Builder floor with stilt parking; park-facing front.",
        "price": 12_500_000.0,
        "property_type": "house",
        "city": "Delhi",
        "address": "South Extension Part II, New Delhi",
        "latitude": 28.5679,
        "longitude": 77.2211,
        "bedrooms": 3,
        "bathrooms": 2,
        "area_sqft": 1800.0,
        "image": "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1200",
    },
    {
        "title": "Retail Shop – High Street Koregaon Park",
        "overview": "Corner shop, heavy footfall, suitable F&B or boutique.",
        "price": 9_200_000.0,
        "property_type": "shop",
        "city": "Pune",
        "address": "North Main Road, Koregaon Park, Pune",
        "latitude": 18.5362,
        "longitude": 73.8933,
        "bedrooms": 0,
        "bathrooms": 1,
        "area_sqft": 650.0,
        "image": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
    },
    {
        "title": "Warehouse – NH8 Logistics Belt",
        "overview": "14ft clear height, loading bay, CCTV perimeter.",
        "price": 22_000_000.0,
        "property_type": "warehouse",
        "city": "Gurgaon",
        "address": "Manesar Industrial Corridor, Haryana",
        "latitude": 28.3670,
        "longitude": 76.9040,
        "bedrooms": 0,
        "bathrooms": 2,
        "area_sqft": 8500.0,
        "image": "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1200",
    },
    {
        "title": "Lake-facing 2BHK – Hebbal",
        "overview": "Quiet neighbourhood, clubhouse, jogging track.",
        "price": 6_750_000.0,
        "property_type": "apartment",
        "city": "Bangalore",
        "address": "Hebbal, Bangalore, Karnataka",
        "latitude": 13.0358,
        "longitude": 77.5970,
        "bedrooms": 2,
        "bathrooms": 2,
        "area_sqft": 1280.0,
        "image": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200",
    },
    {
        "title": "Farmhouse Land – Aravali Foothills",
        "overview": "2-acre agricultural conversion-ready; borewell on site.",
        "price": 8_900_000.0,
        "property_type": "plot",
        "city": "Faridabad",
        "address": "Surajkund Road, Faridabad, Haryana",
        "latitude": 28.4736,
        "longitude": 77.2712,
        "bedrooms": 0,
        "bathrooms": 0,
        "area_sqft": 87120.0,
        "image": "https://images.unsplash.com/photo-1501785884341-04b9059a9e88?w=1200",
    },
    {
        "title": "Penthouse 5BHK – Jubilee Hills",
        "overview": "Private terrace pool, home automation, two covered car parks.",
        "price": 42_000_000.0,
        "property_type": "apartment",
        "city": "Hyderabad",
        "address": "Jubilee Hills, Hyderabad, Telangana",
        "latitude": 17.4239,
        "longitude": 78.4738,
        "bedrooms": 5,
        "bathrooms": 5,
        "area_sqft": 4500.0,
        "image": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",
    },
    {
        "title": "Budget 2BHK – Greater Noida West",
        "overview": "Metro extension nearby; society with 24x7 security.",
        "price": 3_200_000.0,
        "property_type": "apartment",
        "city": "Noida",
        "address": "Greater Noida West, Uttar Pradesh",
        "latitude": 28.5355,
        "longitude": 77.3910,
        "bedrooms": 2,
        "bathrooms": 2,
        "area_sqft": 995.0,
        "image": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
    },
    {
        "title": "Heritage Row House – Jaipur",
        "overview": "Restored façade with modern interiors; walled courtyard.",
        "price": 5_600_000.0,
        "property_type": "house",
        "city": "Jaipur",
        "address": "C-Scheme, Jaipur, Rajasthan",
        "latitude": 26.9124,
        "longitude": 75.7873,
        "bedrooms": 3,
        "bathrooms": 3,
        "area_sqft": 1600.0,
        "image": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200",
    },
    {
        "title": "Tech Park Facing Office – OMR",
        "overview": "Plug-and-play bays; backup power; fibre backbone.",
        "price": 14_200_000.0,
        "property_type": "commercial",
        "city": "Chennai",
        "address": "Perungudi, Old Mahabalipuram Road, Tamil Nadu",
        "latitude": 12.9516,
        "longitude": 80.2426,
        "bedrooms": 0,
        "bathrooms": 4,
        "area_sqft": 3200.0,
        "image": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
    },
    {
        "title": "Compact Studio – Salt Lake Sector V",
        "overview": "IT hub walking distance; ideal first investment.",
        "price": 2_450_000.0,
        "property_type": "apartment",
        "city": "Kolkata",
        "address": "Sector V, Salt Lake, Kolkata, West Bengal",
        "latitude": 22.5726,
        "longitude": 88.4379,
        "bedrooms": 1,
        "bathrooms": 1,
        "area_sqft": 480.0,
        "image": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200",
    },
    {
        "title": "Duplex 4BHK – Boat Club Road",
        "overview": "Rare duplex in core city; servant quarter separate access.",
        "price": 31_000_000.0,
        "property_type": "house",
        "city": "Chennai",
        "address": "Boat Club Road, Chennai, Tamil Nadu",
        "latitude": 13.0478,
        "longitude": 80.2512,
        "bedrooms": 4,
        "bathrooms": 4,
        "area_sqft": 2800.0,
        "image": "https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=1200",
    },
    {
        "title": "Under-construction 3BHK – Gift City",
        "overview": "Expected handover Q4; tower with sky lounge.",
        "price": 7_200_000.0,
        "property_type": "apartment",
        "city": "Gandhinagar",
        "address": "GIFT City, Gandhinagar, Gujarat",
        "latitude": 23.1635,
        "longitude": 72.6819,
        "bedrooms": 3,
        "bathrooms": 2,
        "area_sqft": 1650.0,
        "image": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200",
    },
    {
        "title": "RERA-registered Affordable 2BHK – Panvel",
        "overview": "Income-linked housing project with subsidy documentation support.",
        "price": 2_100_000.0,
        "property_type": "apartment",
        "city": "Navi Mumbai",
        "address": "Panvel, Navi Mumbai, Maharashtra",
        "latitude": 18.9884,
        "longitude": 73.1174,
        "bedrooms": 2,
        "bathrooms": 1,
        "area_sqft": 720.0,
        "image": "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&auto=format&fit=crop",
    },
    {
        "title": "Sky Villa Duplex – Powai",
        "overview": "Lake-facing duplex with private terrace and smart home wiring.",
        "price": 19_500_000.0,
        "property_type": "villa",
        "city": "Mumbai",
        "address": "Hiranandani Gardens, Powai, Mumbai",
        "latitude": 19.1186,
        "longitude": 72.9051,
        "bedrooms": 4,
        "bathrooms": 3,
        "area_sqft": 2950.0,
        "image": "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200&auto=format&fit=crop",
    },
    {
        "title": "IT Corridor 3BHK – Madhapur",
        "overview": "Walking distance to Metro; double-height living.",
        "price": 8_900_000.0,
        "property_type": "apartment",
        "city": "Hyderabad",
        "address": "Madhapur, Hyderabad",
        "latitude": 17.4486,
        "longitude": 78.3908,
        "bedrooms": 3,
        "bathrooms": 2,
        "area_sqft": 1720.0,
        "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop",
    },
    {
        "title": "Boutique Office Suite – Udyog Vihar",
        "overview": "Furnished cabins, meeting rooms, pantry.",
        "price": 11_400_000.0,
        "property_type": "office",
        "city": "Gurgaon",
        "address": "Udyog Vihar Phase IV, Gurgaon",
        "latitude": 28.5021,
        "longitude": 77.0858,
        "bedrooms": 0,
        "bathrooms": 3,
        "area_sqft": 1900.0,
        "image": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&auto=format&fit=crop",
    },
    {
        "title": "Eco 2BHK – Kharadi",
        "overview": "Rainwater harvesting, solar-ready roof.",
        "price": 5_100_000.0,
        "property_type": "apartment",
        "city": "Pune",
        "address": "Kharadi, Pune",
        "latitude": 18.5479,
        "longitude": 73.9377,
        "bedrooms": 2,
        "bathrooms": 2,
        "area_sqft": 1080.0,
        "image": "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?w=1200&auto=format&fit=crop",
    },
    {
        "title": "River-view Plot – Sabarmati Riverfront",
        "overview": "Approved NA; paperwork cleared.",
        "price": 14_800_000.0,
        "property_type": "plot",
        "city": "Ahmedabad",
        "address": "Near Riverfront Park, Ahmedabad",
        "latitude": 23.0246,
        "longitude": 72.5887,
        "bedrooms": 0,
        "bathrooms": 0,
        "area_sqft": 3600.0,
        "image": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&auto=format&fit=crop",
    },
    {
        "title": "Premium 3BHK – Sarjapur Road",
        "overview": "Schools and hospitals within 2 km.",
        "price": 9_850_000.0,
        "property_type": "apartment",
        "city": "Bangalore",
        "address": "Sarjapur Road, Bangalore",
        "latitude": 12.9103,
        "longitude": 77.6970,
        "bedrooms": 3,
        "bathrooms": 2,
        "area_sqft": 1680.0,
        "image": "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&auto=format&fit=crop",
    },
    {
        "title": "Retail Showroom – FC Road",
        "overview": "High visibility, glass façade.",
        "price": 6_750_000.0,
        "property_type": "shop",
        "city": "Pune",
        "address": "Fergusson College Road, Pune",
        "latitude": 18.5074,
        "longitude": 73.8343,
        "bedrooms": 0,
        "bathrooms": 2,
        "area_sqft": 900.0,
        "image": "https://images.unsplash.com/photo-1555529907-ce58806c9cef?w=1200&auto=format&fit=crop",
    },
    {
        "title": "Lake View 4BHK – Ulsoor",
        "overview": "Low-density tower, concierge.",
        "price": 17_200_000.0,
        "property_type": "apartment",
        "city": "Bangalore",
        "address": "Ulsoor, Bangalore",
        "latitude": 12.9815,
        "longitude": 77.6245,
        "bedrooms": 4,
        "bathrooms": 3,
        "area_sqft": 2400.0,
        "image": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop",
    },
    {
        "title": "Budget Row House – Dombivli East",
        "overview": "New construction; loan-friendly documentation.",
        "price": 3_650_000.0,
        "property_type": "house",
        "city": "Thane",
        "address": "Dombivli East, Maharashtra",
        "latitude": 19.2094,
        "longitude": 73.0939,
        "bedrooms": 2,
        "bathrooms": 2,
        "area_sqft": 920.0,
        "image": "https://images.unsplash.com/photo-1605276373954-0e4d0fc5a067?w=1200&auto=format&fit=crop",
    },
    {
        "title": "Corporate Floor – Bandra Kurla Complex",
        "overview": "Grade A tower; cafeteria and backup.",
        "price": 38_000_000.0,
        "property_type": "commercial",
        "city": "Mumbai",
        "address": "BKC, Mumbai",
        "latitude": 19.0669,
        "longitude": 72.8674,
        "bedrooms": 0,
        "bathrooms": 6,
        "area_sqft": 5200.0,
        "image": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop",
    },
    {
        "title": "Weekend Farm Plot – Munnar Foothills",
        "overview": "Cardamom estate border; cool climate.",
        "price": 4_200_000.0,
        "property_type": "plot",
        "city": "Idukki",
        "address": "Near Munnar, Kerala",
        "latitude": 10.0889,
        "longitude": 77.0597,
        "bedrooms": 0,
        "bathrooms": 0,
        "area_sqft": 21780.0,
        "image": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&auto=format&fit=crop",
    },
    {
        "title": "Metro-linked 2BHK – Namma Metro Purple Line",
        "overview": "500m to station; fully modular kitchen.",
        "price": 7_800_000.0,
        "property_type": "apartment",
        "city": "Bangalore",
        "address": "Indiranagar, Bangalore",
        "latitude": 12.9719,
        "longitude": 77.6412,
        "bedrooms": 2,
        "bathrooms": 2,
        "area_sqft": 1250.0,
        "image": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&auto=format&fit=crop",
    },
]

SECONDARY_IMAGES = [
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
    "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200",
]


def get_or_create_seed_agent(db: Session) -> User:
    user = db.query(User).filter(User.email == SEED_AGENT_EMAIL).first()
    if user:
        if user.role != "agent":
            user.role = "agent"
            db.commit()
            db.refresh(user)
        return user
    user = User(
        name=SEED_AGENT_NAME,
        email=SEED_AGENT_EMAIL,
        password=hash_password(SEED_AGENT_PASSWORD),
        role=SEED_AGENT_ROLE,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def delete_agent_properties(db: Session, agent_id: int) -> int:
    props = db.query(Property).filter(Property.agent_id == agent_id).all()
    n = len(props)
    for p in props:
        db.delete(p)
    db.commit()
    return n


def main() -> None:
    parser = argparse.ArgumentParser(description="Seed sample properties into PostgreSQL.")
    parser.add_argument(
        "--reset",
        action="store_true",
        help="Delete existing listings for the seed agent, then insert the sample set.",
    )
    parser.add_argument(
        "--append",
        action="store_true",
        help="Insert sample listings again even if seed agent already has properties.",
    )
    args = parser.parse_args()

    db = SessionLocal()
    try:
        agent = get_or_create_seed_agent(db)
        existing = db.query(Property).filter(Property.agent_id == agent.id).count()

        if args.reset:
            removed = delete_agent_properties(db, agent.id)
            print(f"Removed {removed} existing listing(s) for {SEED_AGENT_EMAIL}.")
        elif existing > 0 and not args.append:
            print(
                f"Seed agent already has {existing} listing(s). "
                "Use --reset to replace them or --append to add another batch.\n"
                f"Login: {SEED_AGENT_EMAIL} / {SEED_AGENT_PASSWORD}"
            )
            return

        # Work on a copy so SAMPLE_PROPERTIES is not mutated across runs
        rows: list[dict] = []
        for r in SAMPLE_PROPERTIES:
            row = dict(r)
            rows.append(row)

        count = 0
        for i, row in enumerate(rows):
            img_url = row.pop("image")
            prop = Property(
                agent_id=agent.id,
                status="available",
                title=row["title"],
                overview=row["overview"],
                price=row["price"],
                property_type=row["property_type"],
                city=row["city"],
                address=row["address"],
                latitude=row["latitude"],
                longitude=row["longitude"],
                bedrooms=row["bedrooms"],
                bathrooms=row["bathrooms"],
                area_sqft=row["area_sqft"],
            )
            db.add(prop)
            db.flush()
            db.add(PropertyImage(property_id=prop.id, image_url=img_url))
            db.add(
                PropertyImage(
                    property_id=prop.id,
                    image_url=SECONDARY_IMAGES[i % len(SECONDARY_IMAGES)],
                )
            )
            count += 1
        db.commit()

        print(f"Inserted {count} properties.")
        print(f"Seed agent login: {SEED_AGENT_EMAIL} / {SEED_AGENT_PASSWORD}")
    except Exception as e:
        db.rollback()
        print(f"Error: {e}", file=sys.stderr)
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()
