import { useNavigate } from "react-router-dom"

export default function AnnounceProduct(){
    const navigate = useNavigate()
    return (
        <div className="flex flex-col mb-30 ml-20">
            <div className="flex flex-row gap-10 mt-4 items-center">
                <i className="fas fa-house trasnform:transition duration-300 hover:scale-105 hover:cursor-pointer text-green text-2xl" onClick={() =>navigate("/")}></i>
                <p>{'>'}</p>
                <p className="trasnform:transition duration-300 hover:scale-105 hover:cursor-pointer" >Anunciar Produtos</p>
            </div>

            
        </div>
    )
}