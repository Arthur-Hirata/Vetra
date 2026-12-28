from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from postgrest.exceptions import APIError
from app.database import supabase
from app.routes.auth import getCurrentUser
router = APIRouter()

class QuantityUpdate(BaseModel):
    quantity: int = Field(ge=1)



@router.post("/AddProduct/{product_id}")
def addProdutct(product_id:int ,user:dict = Depends(getCurrentUser)):
    user_id = user['sub']
    response = (
        supabase.table("products")
        .select("seller_id")
        .eq("id", product_id)
        .execute()
    )
    seller_id = response.data[0]["seller_id"]
    if str(user_id) == str(seller_id):
        raise HTTPException(
            status_code=500,
            detail="Você não pode adicionar seus itens a lista de compras"
        )

    try:
        supabase.table("shopping_list").insert({
            "user_id" : user_id,
            "product_id" : product_id,
            "quantity" : 1
        }).execute()
    except APIError as error:
        if error.code == "23505":
            raise HTTPException(
                status_code=409,
                detail="Este produto já está no carrinho",
            ) from error
        raise HTTPException(
            status_code=500,
            detail="Não foi possível adicionar o produto ao carrinho.",
        ) from error

    return {"message":"Produto adicionado com sucesso!"} 

@router.get("/getShoppingList")
def getShoppingList(user:dict = Depends(getCurrentUser)):
     user_id = user['sub']

     result = (
          supabase.table("shopping_list")
          .select(
               "quantity, product:products!shopping_list_product_id_fkey"
               "(id, title, price, image_url)"
          )
          .eq("user_id", user_id)
          .execute()
     )
     return result.data

@router.patch("/UpdateQuantity/{product_id}")
def UpdateQuantity(product_id:int, body:QuantityUpdate, user:dict = Depends(getCurrentUser)):
    stockQuantity = (
        supabase.table("products")
        .select("quantity")
        .eq("id", product_id)
        .execute()
    )
    if not stockQuantity.data:
        raise HTTPException(status_code=404, detail="Produto não encontrado")

    available_quantity = stockQuantity.data[0]["quantity"]
    if body.quantity > available_quantity:
        raise HTTPException(
            status_code=400,
            detail=f"Existem apenas {available_quantity} unidades no estoque"
        )



    result = (
        supabase.table("shopping_list")
        .update({"quantity": body.quantity})
        .eq("user_id", user['sub'])
        .eq("product_id", product_id)
        .select("product_id")
        .execute()
    )
    if not result.data:
         raise HTTPException(status_code=404, detail="Produto não encontrado no carrinho")
    return {"message": "Quantidade atualizada", "quantity": body.quantity}

@router.delete("/DeleteList/{product_id}")
def DeleteProductList(product_id:int, user:dict = Depends(getCurrentUser)):
    result = (
        supabase.table("shopping_list")
        .delete()
        .eq("user_id", user['sub'])
        .eq("product_id", product_id)
        .select("product_id")
        .execute()
    )
    if not result.data:
         raise HTTPException(
            status_code=404,
            detail="Produto não encontrado no carrinho",
        )
    return {"message": "Produto removido do carrinho"}

@router.post("/FavoriteProduct/{product_id}")
def favoriteProduct(product_id:int, user:dict = Depends(getCurrentUser)):
    user_id = user['sub']
    try:
            supabase.table("favorites").insert({
                "user_id" : user_id,
                "product_id" : product_id,
            }).execute()
    except APIError as error:
        if error.code == "23505":
            raise HTTPException(
                 status_code=409,
                 detail="Este produto já está na sua lista de favoritos",
            ) from error
        raise HTTPException(
            status_code=500,
            detail="Não foi possível adicionar o produto aos favoritos.",
        ) from error
    return {"mensagem" : "Producto adicionado com sucesso!"}

@router.delete("/UnfavoriteProduct/{product_id}")
def unfavoriteProduct(product_id:int, user:dict = Depends(getCurrentUser)):
    result = (
        supabase.table("favorites")
        .delete()
        .eq("user_id", user['sub'])
        .eq("product_id", product_id)
        .select("product_id")
        .execute()
    )
    if not result.data:
        raise HTTPException(
            status_code=404,
            detail="Produto não encontrado nos favoritos"
        )
    return {"mensagem": "Produto removido com sucesso"}



@router.get("/getFavoriteList")
def getFavoriteList(user:dict = Depends(getCurrentUser)):
    user_id = user['sub']
    result = (
              supabase.table("favorites")
              .select(
                   "product:products!favorites_product_id_fkey"
                    "(id, title, price, image_url)"
              )
              .eq("user_id", user_id)
              .execute()
         )
    return result.data
