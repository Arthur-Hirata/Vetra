import {  useEffect, useState } from "react"
import Notification from "./Notification"
import { ApiError, deleteListProduct, UpdateQuanitty } from "../services/ProductListApi"
import { useShoppingLists } from "../services/ShoppingListsContext"


interface ShoppingCartPopoverProps {
    onClose: () => void
}


export default function ShoppingCartPopover({ onClose }: ShoppingCartPopoverProps) {
    const {shoppingList, refreshLists} = useShoppingLists()
    const [busyProductId, setBusyProductId] = useState<number | null>(null)
    const [quantityError, setQuantityError] = useState<{
        title: string
        content: string
    } | null>(null)

    useEffect(() => {
    void refreshLists().catch((error) => {
        console.error("Erro ao carregar as listas:", error)
    })
    }, [refreshLists])

    const total = shoppingList.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

    async function changeQuantity(productId: number, currentQuantity: number, change: number) {
        setBusyProductId(productId)
        try {
            const nextQuantity = currentQuantity + change
            if (nextQuantity < 1) {
                await deleteListProduct(productId)
            } else {
                await UpdateQuanitty(productId, nextQuantity)
            }
            await refreshLists()
            setQuantityError(null)
        } catch (error) {
            console.error("Erro ao atualizar quantidade do carrinho:", error)
            if (error instanceof ApiError && error.status === 400) {
                const unit = currentQuantity === 1 ? "unidade" : "unidades"
                setQuantityError({
                    title: "Estoque insuficiente",
                    content: `Não foi possível adicionar mais itens. Você já selecionou a quantidade disponível: ${currentQuantity} ${unit}.`,
                })
            } else {
                setQuantityError({
                    title: "Erro ao atualizar o carrinho",
                    content: error instanceof Error
                        ? error.message
                        : "Não foi possível atualizar a quantidade.",
                })
            }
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
                    <h2 className="font-bold text-text">Meu carrinho</h2>
                    <p className="text-xs text-text-secondary">{shoppingList.length} itens</p>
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
                {shoppingList.length === 0 && (
                    <p className="py-6 text-center text-sm text-text-secondary">
                        Seu carrinho está vazio.
                    </p>
                )}
                {shoppingList.map((item) => (
                    <article key={item.product.id} className="flex items-center gap-3">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-card-secondary text-xl text-green">
                            <img className="h-full w-full object-contain" src={item.product.image_url} alt={item.product.title} />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h3 className="truncate text-sm font-medium text-text">{item.product.title}</h3>
                            <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-border bg-background p-1">
                                <button
                                    type="button"
                                    aria-label={`Diminuir quantidade de ${item.product.title}`}
                                    disabled={busyProductId === item.product.id}
                                    onClick={() => void changeQuantity(item.product.id, item.quantity, -1)}
                                    className="flex h-7 w-7 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-card-secondary hover:text-text disabled:cursor-wait disabled:opacity-50"
                                >
                                    <i className="fa-solid fa-minus text-xs" aria-hidden="true" />
                                </button>
                                <span className="min-w-5 text-center text-sm font-semibold text-text">
                                    {item.quantity}
                                </span>
                                <button
                                    type="button"
                                    aria-label={`Aumentar quantidade de ${item.product.title}`}
                                    disabled={busyProductId === item.product.id}
                                    onClick={() => void changeQuantity(item.product.id, item.quantity, 1)}
                                    className="flex h-7 w-7 items-center justify-center rounded-md text-primary transition-colors hover:bg-greenBg disabled:cursor-wait disabled:opacity-50"
                                >
                                    <i className="fa-solid fa-plus text-xs" aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                        <span className="shrink-0 text-sm font-semibold text-green">
                            {item.product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                        </span>
                    </article>
                ))}
            </div>

            <hr className="my-4 border-border" />

            <div className="mb-3 flex justify-between font-semibold text-text">
                <span>Total</span>
                <span>{total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>
            </div>

            <button
                type="button"
                className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-hover"
            >
                Ver carrinho
            </button>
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
        </div>
    )
}