const API_URL = "http://localhost:8000"
export class ApiError extends Error{
    data:{
        wait_time?:number
        message?: string
        detail?: string
    }
    status?: number
    constructor(message:string, data : {wait_time?: number; message?: string; detail?: string}, status?: number){
        super(message)
        this.data = data
        this.status = status
    }
}

export async function getShopList() {
    const response = await fetch(`${API_URL}/UserList/getShoppingList`, {
        method : "GET",
        credentials : "include",
        headers: {
            "Content-Type": "application/json",
        },
    })
    const data = await response.json()
    if(!response.ok){
        throw new ApiError (
            data.mensagem || data.message || data.detail || "Erro ao adicionar produto ao carrinho",
            data
        )
    }
    return data
}


export async function getFavoriteList() {
    const response = await fetch(`${API_URL}/UserList/getFavoriteList`, {
        method : "GET",
        credentials : "include",
        headers: {
            "Content-Type": "application/json",
        },
    })
    const data = await response.json()
    if(!response.ok){
        throw new ApiError (
            data.mensagem || data.message || data.detail || "Erro ao adicionar produto ao carrinho",
            data
        )
    }
    return data
}



export async function  AddProduct(id:number) {
    const response  = await fetch(`${API_URL}/UserList/AddProduct/${id}`, {
        method : "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials : "include"
    })
    const data = await response.json()
    if (!response.ok){
        throw new ApiError(
            data.mensagem || data.message || data.detail || "Erro ao adicionar produto ao carrinho",
            data
        )
    } 
    return data
}
export async function FavoriteProduct(id:number) {
    const response = await fetch(`${API_URL}/UserList/FavoriteProduct/${id}`, {
        method : 'POST',
        credentials : "include",
        headers : {
            "Content-Type": "application/json",
        }
    })
    const data = await response.json()
    if (!response.ok){
        throw new ApiError(
            data.mensagem || data.message || data.detail || "Erro ao favoritar produto",
            data
        )
    }
    return data
}


export async function  UpdateQuanitty(id:number,quantity:number) {
    const response = await fetch(`${API_URL}/UserList/UpdateQuantity/${id}`, {
        method : "PATCH",
        credentials : "include",
        headers : {
            "Content-Type": "application/json",
        },
        body : JSON.stringify({
            quantity : quantity
        })
    })
    const data = await response.json()
    if (!response.ok){
        throw new ApiError(
            data.mensagem || data.message || data.detail || "Erro ao mudar quantidade",
            data,
            response.status
        )
    }
    return data
}
export async function  deleteListProduct(id:number) {
    const response = await fetch(`${API_URL}/UserList/DeleteList/${id}`, {
        method : "DELETE",
        credentials : "include",
        headers : {
            "Content-Type": "application/json",
        },
    })
    const data = await response.json()
    if (!response.ok){
        throw new ApiError(
            data.mensagem || data.message || data.detail || "Erro ao remover produto da lista de compras",
            data
        )
    }
    return data
}
export async function  UnfavoriteProduct(id:number) {
    const response = await fetch(`${API_URL}/UserList/UnfavoriteProduct/${id}`, {
        method: "DELETE",
        credentials : "include",
        headers : {
            "Content-Type": "application/json",
        },
    })
    const data = await response.json()
    if (!response.ok){
        throw new ApiError(
            data.mensagem || data.message || data.detail || "Erro ao remover produto da lista de favoritos",
            data
        )
    }
    return data
}
