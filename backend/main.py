from datetime import date
from typing import Literal
from uuid import uuid4

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI(
    title="PantryMate API",
    version="1.0.0",
    description="Secure API for pantry inventory, shopping lists, and recipe suggestions.",
)

origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:8081").split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)


class PantryItemCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    category: Literal["Vegetables", "Fruit", "Dairy", "Protein", "Pantry", "Drinks"]
    quantity: float = Field(gt=0, le=10000)
    unit: str = Field(min_length=1, max_length=30)
    expiry_date: date
    icon: str = Field(default="📦", max_length=20)


class PantryItem(PantryItemCreate):
    id: str


pantry_store: dict[str, PantryItem] = {}


@app.get("/health")
async def health():
    return {"status": "ok", "service": "pantry-mate"}


@app.get("/pantry", response_model=list[PantryItem])
async def list_pantry():
    return list(pantry_store.values())


@app.post("/pantry", response_model=PantryItem, status_code=201)
async def create_pantry_item(payload: PantryItemCreate):
    item = PantryItem(id=str(uuid4()), **payload.model_dump())
    pantry_store[item.id] = item
    return item


@app.patch("/pantry/{item_id}", response_model=PantryItem)
async def update_pantry_item(item_id: str, payload: PantryItemCreate):
    if item_id not in pantry_store:
        raise HTTPException(status_code=404, detail="Pantry item not found")
    item = PantryItem(id=item_id, **payload.model_dump())
    pantry_store[item_id] = item
    return item


@app.delete("/pantry/{item_id}", status_code=204)
async def delete_pantry_item(item_id: str):
    if item_id not in pantry_store:
        raise HTTPException(status_code=404, detail="Pantry item not found")
    del pantry_store[item_id]
