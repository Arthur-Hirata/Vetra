import { useEffect, useState } from "react"
import { getShopList } from "../services/ProductListApi"
import { UpdateQuanitty } from "../services/ProductListApi"
import { deleteListProduct } from "../services/ProductListApi"
interface ShoppingCartPopoverProps {
    onClose: () => void
}


export default function ShoppingCartPopover({ onClose }: ShoppingCartPopoverProps) {
    const [items, setItens] = useState<any[]>([])
    useEffect(() => {
        getShopList().then(setItens)
        .catch((error) => console.log(error))
    }, [])
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    async function IncreaseQuantity(id:number,OldQuantity:number){
        try{
            await UpdateQuanitty(id, OldQuantity + 1)
            const updateItens = await getShopList()
            setItens(updateItens)

        }catch(error:unknown){
            console.log(error)
        }
    }
    async function  DecreaseQuantity(id:number, OldQuantity:number) {
        if (OldQuantity > 1){
            try{
                await UpdateQuanitty(id, OldQuantity - 1)
                const updateItens = await getShopList()
                setItens(updateItens)
    
            }catch(error:unknown){
                console.log(error)
            }
        }
        else{
            try{
                await deleteListProduct(id)
                const updateItens = await getShopList()
                setItens(updateItens)
    
            }catch(error:unknown){
                console.log(error)
            }
        }
    }




    return (
        <div
            role="dialog"
            aria-label="Itens do carrinho"
            className="absolute right-0 top-full z-50 mt-3 w-[min(360px,calc(100vw-2rem))] rounded-2xl border border-border bg-cards p-4 shadow-card"
        >
            <header className="mb-3 flex items-center justify-between">
                <div>
                    <h2 className="font-bold text-text">Meu carrinho</h2>
                    <p className="text-xs text-text-secondary">{items.length} itens</p>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Fechar carrinho"
                    className="rounded-lg px-2 py-1 text-text-secondary hover:bg-card-secondary"
                >
                    <i className="fa-solid fa-xmark" />
                </button>
            </header>

            <div className="max-h-72 space-y-3 overflow-y-auto">
                {items.map((item) => (
                    <article key={item.product.id} className="flex items-center gap-3">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-card-secondary text-xl text-green">
                             <img src={item.product.image_url} alt={item.product.title} />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h3 className="truncate text-sm font-medium text-text">{item.product.title}</h3>
                            <p className="text-xs text-text-secondary">
                                Quantidade: {item.quantity}
                            </p>
                            <div className="flex flex-row gap-4">
                                <button onClick={() => IncreaseQuantity(item.product.id, item.quantity)}>+</button>
                                <button onClick={() => DecreaseQuantity(item.product.id, item.quantity)}>-</button>
                            </div>
                        </div>
                        <span className="text-sm font-semibold text-green">
                        {item.product.price}
                        </span>
                    </article>
                ))}
            </div>

            <hr className="my-4 border-border" />

            <div className="mb-3 flex justify-between font-semibold text-text">
                <span>Total</span>
                <span>{total}</span>
            </div>

            <button
                type="button"
                className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-hover"
            >
                Ver carrinho
            </button>
        </div>
    )
}