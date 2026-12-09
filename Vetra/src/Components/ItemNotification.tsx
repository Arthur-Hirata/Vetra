import { useEffect, useState } from "react"
import { createPortal } from "react-dom"

type ItemAction = "cart" | "favorite"

interface ItemNotificationProps {
    action: ItemAction
    success: boolean
    message?: string
    onClose: () => void
}

const notificationCopy = {
    cart: {
        successTitle: "Adicionado ao carrinho",
        successMessage: "O produto foi adicionado à sua lista de compras.",
        errorTitle: "Não foi possível adicionar ao carrinho",
        errorMessage: "Tente novamente em alguns instantes.",
    },
    favorite: {
        successTitle: "Adicionado aos favoritos",
        successMessage: "O produto foi salvo na sua lista de favoritos.",
        errorTitle: "Não foi possível favoritar",
        errorMessage: "Tente novamente em alguns instantes.",
    },
}

export default function ItemNotification({
    action,
    success,
    message,
    onClose,
}: ItemNotificationProps) {
    const [visible, setVisible] = useState(true)

    useEffect(() => {
        const fadeTimer = window.setTimeout(() => setVisible(false), 2700)
        const closeTimer = window.setTimeout(onClose, 3000)

        return () => {
            window.clearTimeout(fadeTimer)
            window.clearTimeout(closeTimer)
        }
    }, [onClose])

    const copy = notificationCopy[action]

    return createPortal(
        <div
            role={success ? "status" : "alert"}
            aria-live={success ? "polite" : "assertive"}
            className={`fixed left-1/2 top-6 z-50 flex w-[min(380px,calc(100vw-3rem))] -translate-x-1/2 items-start gap-4 rounded-2xl border p-4 shadow-[0_18px_45px_rgba(30,41,59,0.14)] transition-all duration-300 ${
                success
                    ? "border-sucess/20 bg-greenBg"
                    : "border-error/20 bg-red-50"
            } ${
                visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2 opacity-0"
            }`}
        >
            <div
                aria-hidden="true"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold ${
                    success
                        ? "bg-sucess/15 text-sucess"
                        : "bg-error/10 text-error"
                }`}
            >
                <i className={`fa-solid ${success ? "fa-check" : "fa-exclamation"} `} />
            </div>

            <div className="min-w-0 flex-1 pt-0.5">
                <strong className="block text-sm font-semibold text-text">
                    {success ? copy.successTitle : copy.errorTitle}
                </strong>
                <span className="mt-1 block text-sm leading-5 text-text-secondary">
                    {success
                        ? copy.successMessage
                        : message || copy.errorMessage}
                </span>
            </div>

            <button
                type="button"
                onClick={onClose}
                aria-label="Fechar notificação"
                className="shrink-0 rounded-lg px-2 py-1 text-sm text-text-secondary transition-colors hover:bg-card-secondary focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
                <i className="fa-solid fa-xmark" />
            </button>
        </div>,
        document.body,
    )
}
