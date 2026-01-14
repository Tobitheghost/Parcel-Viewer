import os
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import create_engine
from typing import Any, List
from sqlalchemy.types import JSON

class Base(DeclarativeBase):
    type_annotation_map = {
        List[Any]: JSON,
        dict[str, Any]: JSON
    }
    
class Parcels(Base):
    __tablename__ = "Parcels"
    id: Mapped[int] = mapped_column(primary_key=True)
    multipolygon: Mapped[str]
    kivapin: Mapped[int]
    apn: Mapped[str]
    platname: Mapped[str]
    lot: Mapped[str]
    block: Mapped[str]
    tract: Mapped[str]
    owner_name: Mapped[str]
    owner_name2: Mapped[str]
    owner_occupied: Mapped[str]
    owner_occupied_str: Mapped[str]
    owner_addr: Mapped[str]
    owner_addr2: Mapped[str]
    owner_city: Mapped[str]
    owner_state: Mapped[str]
    owner_zip: Mapped[str]
    owner_full_address: Mapped[str]
    address: Mapped[str]
    stret_numb: Mapped[str]
    fraction: Mapped[str]
    prefix: Mapped[str]
    street: Mapped[str]
    street_type: Mapped[str]
    suite: Mapped[str]
    full_address: Mapped[str]
    landusecode: Mapped[str]
    landusedesc: Mapped[str]
    assessed_land_value: Mapped[float]
    assessed_improved_value: Mapped[float]
    exempt_land_value: Mapped[float]
    exempt_improved_value: Mapped[float]
    assessment_effective_date: Mapped[str]
    legal: Mapped[str]
    shape_area: Mapped[float]
    shape_len: Mapped[float]

database_path = (os.path.join("website","database","parcel_viewer.db"))

engine = create_engine("sqlite:///"+database_path, echo=True, pool_pre_ping=True)