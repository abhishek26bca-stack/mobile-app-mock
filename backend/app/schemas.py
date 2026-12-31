from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class PlantCondition(BaseModel):
    sunlight: str
    soil: str
    water: str
    environment: str
    region: str | None = None
    bloom: str | None = None
    extra_facts: str | None = None


class Plant(BaseModel):
    id: UUID
    common_name: str
    scientific_name: str
    description: str
    image_url: str | None = None
    condition: PlantCondition | None = None


class NoteCreate(BaseModel):
    plant_id: UUID
    body: str = Field(min_length=1, max_length=5000)


class NoteUpdate(BaseModel):
    body: str = Field(min_length=1, max_length=5000)


class Note(BaseModel):
    id: UUID
    user_id: UUID
    plant_id: UUID
    body: str
    created_at: datetime
    updated_at: datetime
