import { useCallback, useEffect, useState } from "react"
import { getFavoriteList } from "../services/ProductListApi"
import { UnfavoriteProduct } from "../services/ProductListApi"
interface FavoriteCartPopoverProps {
    onClose: () => void
}
export default function FavoriteListPopover({ onClose }: FavoriteCartPopoverProps) {
    const [items, setItens] = useState<any[]>([])
    const [busyProductId, setBusyProductId] = useState<number | null>(null)

    const refreshItems = useCallback(async () => {
        const updatedItems = await getFavoriteList()
        setItens(updatedItems)
    }, [])

    useEffect(() => {
        void refreshItems().catch((error) => console.error("Erro ao carregar favoritos:", error))
    }, [refreshItems])

    async function unfavorite(productId: number) {
        setBusyProductId(productId)
        try {
            await UnfavoriteProduct(productId)
            await refreshItems()
        } catch (error) {
            console.error("Erro ao remover produto dos favoritos:", error)
        } finally {
            setBusyProductId(null)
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
                    <h2 className="font-bold text-text">Lista de Favoritos</h2>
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

            <div className="max-h-72 space-y-4 overflow-y-auto">
                {items.length === 0 && (
                    <p className="py-6 text-center text-sm text-text-secondary">
                        Você ainda não tem produtos favoritos.
                    </p>
                )}
                {items.map((item) => (
                    <article key={item.product.id} className="flex items-center gap-3">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-card-secondary text-xl text-green">
                            <img className="h-full w-full object-contain" src={item.product.image_url} alt={item.product.title} />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h3 className="truncate text-sm font-medium text-text">{item.product.title}</h3>
                        </div>
                        <span className="text-sm font-semibold text-green">
                            {item.product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                        </span>
                        <button
                            type="button"
                            aria-label={`Remover ${item.product.title} dos favoritos`}
                            disabled={busyProductId === item.product.id}
                            onClick={() => void unfavorite(item.product.id)}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-error transition-colors hover:bg-red-50 disabled:cursor-wait disabled:opacity-50"
                        >
                            <i className="fa-solid fa-heart-crack" aria-hidden="true" />
                        </button>
                    </article>
                ))}
            </div>

    
        </div>
    )
}
