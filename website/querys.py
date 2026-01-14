from .models import Parcels, engine
from sqlalchemy import select
from sqlalchemy.orm import Session
import ast

def get_address_by_input(address_query):
    with Session(engine) as session:
        results = []
        stmt = session.scalars(select(Parcels).where(Parcels.address.istartswith(address_query)).limit(7))
        for item in stmt:
            results.append(
                {"id":item.id,
                "address":item.address}
            )
        return results

def get_address_by_id(id_query):
    with Session(engine) as session:
        results = {}
        stmt = session.scalars(select(Parcels).where(Parcels.id == id_query).limit(7))
        for item in stmt:
            temp_multipolygon = ast.literal_eval(item.multipolygon)
            results = {
                "id": item.id,
                "owner_name": item.owner_name,
                "owner_name2": item.owner_name2,
                "landusecode": item.landusecode,
                "landusedesc": item.landusedesc,
                "assessment_effective_date": item.assessment_effective_date,
                "assessed_land_value": item.assessed_land_value,
                "assessed_improved_value": item.assessed_improved_value,
                "exempt_land_value": item.exempt_land_value,
                "exempt_improved_value": item.exempt_improved_value,
                "full_address": item.full_address,
                "multipolygon": temp_multipolygon
                }
            
        return results
