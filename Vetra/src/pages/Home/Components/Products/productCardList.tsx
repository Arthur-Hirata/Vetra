import Button from "../../../../Components/Button"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { useShoppingLists } from "../../../../services/ShoppingListsContext"
import { FavoriteProduct } from "../../../../services/ProductListApi"
import ItemNotification from "../../../../Components/ItemNotification"

export interface ProductCardItem {
    id: number
    title: string
    image_url: string
    price: number
    category: string | null
    condition: string
    seller: {
        id: string | number
        name: string
        avatar_url: string
        address: string
    }
}

interface ProductcardListProps {
    product: ProductCardItem
}

export default function ProductcardList({ product }: ProductcardListProps) {
    const navigate = useNavigate()
    const {favoriteList,refreshLists} = useShoppingLists()
    const [notification, setNotification] = useState<{
            success: boolean
            message?: string
    } | null>(null)

    
    const isFavorite = favoriteList.some(
        (item) => item.product.id === product.id
    )


    async function favProduct(id:number){
            try{
                await FavoriteProduct(id)
                await refreshLists()
                setNotification({ success: true })
            }
            catch(error:unknown){
                setNotification({
                    success: false,
                    message: error instanceof Error ? error.message : undefined,
                })
            }
    }

    return(
        <div className="flex flex-col bg-white h-90 w-65 rounded-xl p-2 shadow-card transition-transform duration-300 hover:scale-105">

            <div className="relative bg-white w-full h-38 flex items-center justify-center rounded-md">
                <img
                    src={product.image_url}
                    alt={product.title}
                    className="w-full h-full object-contain rounded-md"
                />
                <button
                        type="button"
                        aria-label={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                        onClick={() => favProduct(product.id)}
                        className="absolute top-2 right-1 rounded-full bg-white p-2"
                >
                <i className={`${isFavorite ? "fa-solid" : "fa-regular"} fa-heart text-error`}aria-hidden="true"/>
                </button>
            </div>

            <div className="mt-2 flex flex-col gap-1">
                <div className="flex flex-row gap-30 items-center">
                <h5 className="text-xs text-text-secondary">
                    {product.category}
                </h5>
                
                <div className={product.condition == "Novo" ? "w-20 h-4 rounded-full bg-greenBg ml-10" : "w-20 h-4 rounded-full bg-amber-100 ml-10"}>
                    <h5 className={product.condition == "Novo" ? "text-xs text-green text-center":"text-xs text-yellow-600 text-center"}>{product.condition}</h5>
                </div>
                </div>

                <h3 className="font-semibold text-sm truncate">
                    {product.title}
                </h3>

                <p className="text-lg font-bold text-green">
                    R$ {product.price.toFixed(2).replace(".", ",")}
                </p>
            </div>

            <hr className="border-border my-1" />

            <div className="flex items-center gap-2 mt-1">
                <img
                    src={product.seller.avatar_url}
                    alt={product.seller.name}
                    className="w-8 h-8 rounded-full object-cover"
                />

                <div className="flex flex-col min-w-0 flex-1">
                    <p className="text-xs font-semibold truncate">
                        {product.seller.name}
                    </p>

                    <span className="text-xs text-text-secondary truncate">
                        <i className="fa-solid fa-location-dot mr-1"></i>
                        {product.seller.address}
                    </span>
                </div>
            </div>
            <Button children="Ver detalhes" className="text-sm w-45 h-10 mt-4 justify ml-7" onClick={() =>  navigate(`/products/${product.id}`)}/>
            {notification && (
                <ItemNotification
                    action="favorite"
                    success={notification.success}
                    message={notification.message}
                    onClose={() => setNotification(null)}
                    />
            )}
        </div>
    )
}