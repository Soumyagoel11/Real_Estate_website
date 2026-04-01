from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.chat import ChatMessage
from app.models.property import Property
from app.schemas.chat_schema import ChatCreate, ChatResponse
from app.dependencies.auth_dependency import get_current_user

router = APIRouter(prefix="/chat", tags=["Chat"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
@router.post("/{property_id}", response_model=ChatResponse)
def send_message(
    property_id: int,
    chat_data: ChatCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    property_obj = db.query(Property).filter(Property.id == property_id).first()

    if not property_obj:
        raise HTTPException(status_code=404, detail="Property not found")

    message = ChatMessage(
        message=chat_data.message,
        sender_id=current_user.id,
        property_id=property_id
    )

    db.add(message)
    db.commit()
    db.refresh(message)

    return message
@router.get("/{property_id}", response_model=list[ChatResponse])
def get_chat(
    property_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    messages = db.query(ChatMessage).filter(
        ChatMessage.property_id == property_id
    ).order_by(ChatMessage.created_at).all()

    return messages
