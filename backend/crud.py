from sqlalchemy.orm import Session
from models import Contact

def get_all_contacts(db: Session):
    return db.query(Contact).all()

def get_contact(db: Session, contact_id: int):
    return db.query(Contact).filter(Contact.id == contact_id).first()

def get_contact_by_email(db: Session, email: str):
    return db.query(Contact).filter(Contact.email == email).first()

def create_contact(db: Session, name: str, email: str, phone: str):
    contact = Contact(name=name, email=email, phone=phone)
    db.add(contact)
    db.commit()
    db.refresh(contact)
    return contact

def update_contact(db: Session, contact: Contact, name: str, phone: str):
    contact.name = name
    contact.phone = phone
    db.commit()
    db.refresh(contact)
    return contact

def delete_contact(db: Session, contact: Contact):
    db.delete(contact)
    db.commit()
