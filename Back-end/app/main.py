from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.auth import router as auth_router
from app.routes.products import router as product_router
from app.routes.UserList import router as list_router


app = FastAPI()
origins = [
    "http://127.0.0.1:5500",
    "http://localhost:5173"    
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,           
    allow_credentials=True,
    allow_methods=["*"],              
    allow_headers=["*"],             
)

app.include_router(auth_router, prefix="/auth")
app.include_router(product_router, prefix="/products")
app.include_router(list_router, prefix="/UserList")