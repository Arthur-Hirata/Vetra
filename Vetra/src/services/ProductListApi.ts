const API_URL = "http://localhost:8000"
class ApiError extends Error{
    data:{
        wait_time?:number
        message?: string
    }
    constructor(message:string, data : {wait_time?: number; message?: string}){
        super(message)
        this.data = data
    }
}


export async function  AddProduct(id:number) {
    const response  = await fetch(`${API_URL}/UserList/AddProduct`, {
        method : "POST",
        body : JSON.stringify({
            id : id
        }),
        headers: {
            "Content-Type": "application/json",
        },
        credentials : "include"
    })
    const data = await response.json()
    if (!response.ok){
        throw new ApiError(
            data.mensagem || data.message || "Erro adicionar produto produtos",
            data
        )
    } 
    return data
}