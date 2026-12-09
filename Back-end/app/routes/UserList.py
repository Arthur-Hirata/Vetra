from fastapi import APIRouter, Depends
from fastapi.responses import JSONResponse
from app.database import supabase
from app.routes.auth import getCurrentUser
router = APIRouter()

@router.post("/AddProduct/{product_id}")
def addProdutct(product_id:int ,user:dict = Depends(getCurrentUser)):
    user_id = user['sub']

    result = (
        supabase.table("shopping_list")
        .upsert(
            {"user_id" : user_id, "product_id" : product_id},
            on_conflict="user_id,product_id",
            ignore_duplicates=True
        )
        .execute()
    )

    return {"message":"Produto adicionado com sucesso!"} 

@router.post("/FavoriteProduct/{product_id}")
def favoriteProduct(product_id:int, user:dict = Depends(getCurrentUser)):
    user_id = user['sub']
    result = (
        supabase.table("favorites")
                .upsert(
                    {"user_id" : user_id, "product_id" : product_id},
                    on_conflict="user_id,product_id",
                    ignore_duplicates=True
                )
        .execute()
    )

    return {"mensagem" : "Producto adicionado com sucesso!"}