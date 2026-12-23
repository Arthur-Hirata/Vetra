import { createPortal } from "react-dom"
import { useNavigate } from "react-router-dom"

interface RedirectNotificationProps {
    title: string
    content: string
    buttonText: string
    to: string
}

export default function RedirectNotification({
    title,
    content,
    buttonText,
    to,
}: RedirectNotificationProps) {
    const navigate = useNavigate()

    return createPortal(
        <div
            role="alert"
            aria-live="assertive"
            className="fixed left-1/2 top-6 z-50 flex w-[min(480px,calc(100vw-2rem))] -translate-x-1/2 items-start gap-4 rounded-2xl border border-error/25 bg-red-50 p-5 shadow-[0_18px_45px_rgba(30,41,59,0.18)]"
        >
            <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-error/10 text-lg font-bold text-error"
            >
                <i className="fa-solid fa-exclamation" />
            </div>

            <div className="min-w-0 flex-1 pt-0.5">
                <strong className="block text-sm font-semibold text-text">
                    {title}
                </strong>
                <p className="mt-1 text-sm leading-5 text-text-secondary">
                    {content}
                </p>
                <div className="flex justify-center -ml-14">
                    <button
                        type="button"
                        onClick={() => navigate(to)}
                    className="mt-4 rounded-lg bg-error px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-error/40"
                    >
                    {buttonText}
                    </button>

                </div>
            </div>
        </div>,
        document.body,
    )
}
