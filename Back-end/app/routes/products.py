from fastapi import APIRouter
from fastapi.responses import JSONResponse
from app.database import supabase
router = APIRouter()

CATEGORIES = {
    1: "Eletrônicos",
    2: "Vestuario",
    3: "Esportes",
    4: "Móveis",
}


@router.get("/AllProducts")
def getAllProducts():
    db_response = supabase.table("products").select("*").execute()
    products = db_response.data
    if not products:
        return []

    seller_ids = list({
        product["seller_id"]
        for product in products
        if product.get("seller_id") is not None
    })
    sellers_by_id = {}

    if seller_ids:
        seller_result = (
            supabase.table("users")
            .select("id, name, avatar_url, address")
            .in_("id", seller_ids)
            .execute()
        )
        sellers_by_id = {
            seller["id"]: seller
            for seller in seller_result.data
        }

    if any(product.get("seller_id") not in sellers_by_id for product in products):
        return JSONResponse(
            status_code=404,
            content={"message": "Vendedor de um ou mais produtos não encontrado"},
        )

    return [
        {
            **product,
            "category": CATEGORIES.get(product.get("category_id")),
            "seller": sellers_by_id[product["seller_id"]],
        }
        for product in products
    ]


@router.get("/{id}")
async def getProduct(id):
    product_result = (
        supabase.table("products")
        .select("title, quantity, price, seller_id, category_id, image_url, condition")
        .eq("id", id)
        .execute()
    )

    if not product_result.data:
        return JSONResponse(
            status_code=404,
            content={"message": "Produto não encontrado"}
        )

    product = product_result.data[0]

    seller_result = (
        supabase.table("users")
        .select("name, avatar_url, address")
        .eq("id", product["seller_id"])
        .execute()
    )

    if not seller_result.data:
        return JSONResponse(
            status_code=404,
            content={"message": "Vendedor não encontrado"}
        )

    seller = seller_result.data[0]

    return {
        "id": id,
        "title": product["title"],
        "quantity": product["quantity"],
        "price": product["price"],
        "image_url": product["image_url"],
        "condition": product["condition"],
        "category": CATEGORIES.get(product["category_id"]),
        "seller": {
            "id": product["seller_id"],
            "name": seller["name"],
            "avatar_url": seller["avatar_url"],
            "address": seller["address"],
        },
    }

@router.get("/detail/{id}")
async def getDetailProduct(id):
    product_result = (
            supabase.table("products")
            .select("title, quantity, price, seller_id, category_id, image_url, condition, description, subtitle")
            .eq("id", id)
            .execute()
    )
    if not product_result.data:
            return JSONResponse(
                status_code=404,
                content={"message": "Produto não encontrado"}
            )
    product = product_result.data[0]
    seller_result = (
        supabase.table("users")
        .select("name, avatar_url, address")
        .eq("id", product["seller_id"])
        .execute()
    )
    if not seller_result.data:
            return JSONResponse(
                status_code=404,
                content={"message": "Vendedor não encontrado"}
            )
    
    seller = seller_result.data[0]
    
    return {
        "id": id,
        "title": product["title"],
        "quantity": product["quantity"],
        "price": product["price"],
        "image_url": product["image_url"],
        "condition": product["condition"],
        "subtitle" : product['subtitle'],
        "description" : product['description'],
        "category": CATEGORIES.get(product["category_id"]),
        "category_id" : product["category_id"],
        "seller": {
            "id": product["seller_id"],
            "name": seller["name"],
            "avatar_url": seller["avatar_url"],
            "address": seller["address"],
        },
    }
@router.get("/category/{section_id}")
def getSection(section_id:int):
    db_response = (
         supabase.table("products")
         .select("*")
         .eq("category_id", section_id)
         .execute()
    )
    products = db_response.data
    if not products:
            return []
    
    seller_ids = list({
        product["seller_id"]
        for product in products
        if product.get("seller_id") is not None
    })
    sellers_by_id = {}
    
    if seller_ids:
        seller_result = (
            supabase.table("users")
            .select("id, name, avatar_url, address")
            .in_("id", seller_ids)
            .execute()
        )
        sellers_by_id = {
            seller["id"]: seller
            for seller in seller_result.data
        }
    
    if any(product.get("seller_id") not in sellers_by_id for product in products):
        return JSONResponse(
            status_code=404,
            content={"message": "Vendedor de um ou mais produtos não encontrado"},
    )
    return [
        {
             **product,
             "seller": sellers_by_id[product["seller_id"]],
        }
        for product in products
         
    ]
