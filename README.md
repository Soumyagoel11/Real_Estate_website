# Real Estate Platform 🏡✨

A modern, full-stack real estate web application designed with a beautiful interactive frontend and a robust Python backend. It provides an intuitive interface for buyers and agents to list, explore, and schedule visits to properties, featuring high-end dynamic property maps and immersive 3D virtual tours.

---

## 🚀 Features

- **Interactive Satellite Map Explorer**: Visual discovery of property parcels using satellite imaging and interactive polygon map boundaries.
- **Immersive 3D Room Tours**: View property interiors with built-in 360-degree virtual tour viewers.
- **Secure Authentication**: Robust local registration and login system with encrypted credential storage (JWT & Argon2).
- **Property Listings & Details**: Browse rich property details including price, floor space, amenities, proximity to nearby places, and image galleries.
- **Personalized Dashboards**: Authenticated users can manage their wishlists, view submitted offers, and track scheduled property visits.
- **Responsive & Modern Design**: Crafted with clean aesthetics, glassmorphism overlays, and smooth hover state micro-animations across all devices.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React](https://react.dev/) via [Vite](https://vitejs.dev/)
- **Routing**: [React Router](https://reactrouter.com/) (v7)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **API Communication**: [Axios](https://axios-http.com/)
- **Mapping**: [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js/api/) (Optionally migrating to React Leaflet)
- **3D Viewer**: [Three.js](https://threejs.org/)
- **Icons**: React Icons

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/) (Python)
- **Database ORM**: [SQLAlchemy](https://www.sqlalchemy.org/)
- **Validation & Serialization**: [Pydantic](https://docs.pydantic.dev/) v2
- **Authentication**: JWT validation, Passlib (`argon2-cffi`)
- **Server Environment**: Uvicorn ASGI Server

---

## ⚙️ Prerequisites

To run this project, make sure you have the following installed locally:
- **Node.js**: `v18.x` or higher
- **Python**: `v3.10` or higher
- **PostgreSQL** (If leveraging external Database, else SQLite is standard for demo)

---

## 💻 Getting Started

### 1. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd real-estate-backend

# 1. Create a Python Virtual Environment
python -m venv venv

# 2. Activate the Environment
# For Windows:
.\venv\Scripts\activate
# For Mac/Linux:
source venv/bin/activate

# 3. Install Dependencies
pip install -r requirements.txt
# Ensure password hashing functions smoothly:
pip install argon2-cffi

# 4. Start the FastAPI Server
uvicorn app.main:app --reload --port 8000
```
The backend will run on `http://127.0.0.1:8000`.

### 2. Frontend Setup

Open a new terminal window and navigate to the frontend directory:

```bash
cd real-estate-frontend

# 1. Install Node Dependencies
npm install

# 2. Configure Environment Variables
# Create a `.env` file in the root of the frontend folder:
# VITE_MAPBOX_TOKEN=your_mapbox_public_token_here

# 3. Start the Vite Dev Server
npm run dev
```

The frontend will run on `http://localhost:5173`. 
API requests will be proxied automatically to `http://localhost:8000/api` through the Vite config to prevent CORS issues.

---

## 🌍 Environment Variables Reference

**Frontend (`real-estate-frontend/.env`)**:
- `VITE_MAPBOX_TOKEN`: Your free access token from Mapbox to load satellite imagery and utilize the geocoding/search services.

**Backend (`real-estate-backend/.env`)**:
*(Create an `.env` file in the backend root if configured to handle specific overrides)*
- `DATABASE_URL`: Connection string for SQL (e.g. `postgresql://user:pass@localhost:5432/realestate`)
- `SECRET_KEY`: JWT access token signing secret
- `ALGORITHM`: Defines JWT token format (e.g. `HS256`)

---

## 📜 License
This project is for demonstration and personal development purposes.
