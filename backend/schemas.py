from pydantic import BaseModel, EmailStr, Field

class ContactCreate(BaseModel):
    name: str = Field(..., min_length=1)
    email: EmailStr
    phone: str = Field(..., min_length=10, max_length=15)

class ContactUpdate(BaseModel):
    name: str
    phone: str

class ContactOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    phone: str

    class Config:
        orm_mode = True
