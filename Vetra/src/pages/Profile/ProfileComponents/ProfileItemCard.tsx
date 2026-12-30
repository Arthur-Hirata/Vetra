import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { UpdateQuanitty,deleteListProduct, ApiError} from "../../../services/ProductListApi"
import Notification from "../../../Components/Notification"
interface ProfileItem {
    id: number
    title: string
    image_url: string
    price: number
}

interface ProfileItemCardProps {
    product: ProfileItem
    quantity:number
    onRemove: (id: number) => void
}

export default function ProfileItemCard({ product, quantity, onRemove}: ProfileItemCardProps) {
    const navigate = useNavigate()
    const [itemQuantity, setItemQuantity] = useState(quantity)
    const [busyProductId, setBusyProductId] = useState<number | null>(null)
    const [quantityError, setQuantityError] = useState<{
        title: string
        content: string
    } | null>(null)

    async function changeQuantity(nextQuantity:number){
        setBusyProductId(product.id)
        try {
            if (nextQuantity < 1) {
                await deleteListProduct(product.id)
                onRemove(product.id)
            } else {
                await UpdateQuanitty(product.id, Number(nextQuantity))
                setItemQuantity(nextQuantity)
            }
    }catch(error){
        console.log(error)
        if (error instanceof ApiError && error.status === 400) {
            const unit = quantity === 1 ? "unidade" : "unidades"
            setQuantityError({
                title: "Estoque insuficiente",
                content: `Não foi possível adicionar mais itens. Você já selecionou a quantidade disponível: ${quantity} ${unit}.`,
                        })
            } else {
            setQuantityError({
                title: "Erro ao atualizar o carrinho",
                content: error instanceof Error
                ? error.message
                : "Não foi possível atualizar a quantidade.",
                })
            }
    }
    finally {
        setBusyProductId(null)
    }
    }


    return (
        <article className="flex h-72 min-w-0 flex-col rounded-xl bg-white p-3 shadow-card transition-shadow duration-300 hover:shadow-lg">
            <div className="flex h-28 items-center justify-center overflow-hidden rounded-md bg-white">
                <img
                    src={product.image_url}
                    alt={product.title}
                    className="h-full w-full object-contain"
                />
            </div>
            <h2 className="mt-3 truncate text-sm font-semibold text-text" title={product.title}>
                {product.title}
            </h2>
            <p className="mt-1 text-base font-bold text-green">
                R$ {product.price.toFixed(2).replace(".", ",")}
            </p>
            <div className="mt-3 flex items-center justify-between">
                <span className="text-xs font-medium text-text-secondary">Quantidade</span>
                <div className="flex items-center gap-1 rounded-lg border border-border bg-background p-1">
                    <button
                        type="button"
                        aria-label={`Diminuir quantidade de ${product.title}`}
                        disabled ={busyProductId === product.id}
                        onClick={() => changeQuantity(itemQuantity - 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-md text-text transition-colors hover:bg-card-secondary disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <i className="fa-solid fa-minus text-xs" aria-hidden="true" />
                    </button>
                    <span aria-live="polite" className="w-7 text-center text-sm font-semibold text-text">
                        {itemQuantity}
                    </span>
                    <button
                        type="button"
                        aria-label={`Aumentar quantidade de ${product.title}`}
                        onClick={() => changeQuantity(itemQuantity + 1)}
                        disabled ={busyProductId === product.id}
                        className="flex h-7 w-7 items-center justify-center rounded-md text-text transition-colors hover:bg-card-secondary"
                    >
                        <i className="fa-solid fa-plus text-xs" aria-hidden="true" />
                    </button>
                </div>
            </div>
            <div className="mt-auto pt-3">
                <button
                    type="button"
                    onClick={() => navigate(`/products/${product.id}`)}
                    className="w-full rounded-md bg-primary px-2 py-2 text-xs font-semibold text-white transition-colors hover:bg-hover"
                >
                    Ver detalhes
                </button>

            </div>
            {quantityError && (
                <Notification
                    variant="error"
                    position="top"
                    title={quantityError.title}
                    content={quantityError.content}
                    buttonText="Fechar"
                    onButtonClick={() => setQuantityError(null)}
                />
            )}
        </article>
    )
}
