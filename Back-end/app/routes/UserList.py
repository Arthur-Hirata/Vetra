from fastapi import APIRouter, Depends
from fastapi.responses import JSONResponse
from app.database import supabase
from app.routes.auth import getCurrentUser
router = APIRouter()

@router.post("AddProduct")
def addProdutct(user:dict = Depends(getCurrentUser)):
    user_id = user['id']

    return id

