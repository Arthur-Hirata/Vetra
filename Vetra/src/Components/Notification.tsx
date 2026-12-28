
interface NotificationProps {
    title: string
    content: string
    buttonText: string
    variant?: "sucess" | "error"
    position?: "top" | "bottom"
    onButtonClick?: () => void
}

export default function Notification({title, content, buttonText, variant, position = "bottom", onButtonClick}: NotificationProps) {
    const isError = variant == "error"
    return (
       <div
            role={isError ? "alert" : "status"}
            aria-live={isError ? "assertive" : "polite"}
            className={`fixed ${position === "top" ? "top-6" : "bottom-6"} right-6 z-50 flex w-[min(380px,calc(100vw-3rem))] items-start gap-4 rounded-2xl border p-4 shadow-card ${
                isError
                    ? "border-error/20 bg-red-50"
                    : "border-sucess/20 bg-greenBg"
            }`}
        >
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                isError ? "bg-error/10 text-error" : "bg-sucess/15 text-sucess"
            }`}>
                <span aria-hidden="true">{isError ? "!" : "✓"}</span>
            </div>

            <div className="min-w-0 flex-1">
                <strong className="block text-sm font-semibold text-text">{title}</strong>
                <span className="mt-1 block text-sm text-text-secondary">{content}</span>
            </div>

            <button type="button" onClick={onButtonClick}>
                {buttonText}
            </button>
        </div>
    )
}