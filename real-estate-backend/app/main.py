from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.models import user
from app.routes import auth_routes
from app.routes import user_routes
from app.routes import property_routes
from app.routes import offer_routes    
from app.routes import visit_routes
from app.routes import chat_routes
from app.routes import ai_routes

app = FastAPI()
origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router)
app.include_router(user_routes.router)
app.include_router(property_routes.router)
app.include_router(offer_routes.router)
app.include_router(visit_routes.router)
app.include_router(chat_routes.router)
app.include_router(ai_routes.router)
Base.metadata.create_all(bind=engine)

@app.get("/")
def home():
    return {"message": "Real Estate Backend Running"}