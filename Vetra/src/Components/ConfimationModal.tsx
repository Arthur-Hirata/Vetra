interface ConfimationModalProps{
    children: React.ReactNode
    title: string
    confirmText: string
    cancelText: string
    OnConfirm: () => void
    OnCancel: () => void
}

export default function ConfimationModal({ children, title, confirmText, cancelText, OnConfirm, OnCancel }: ConfimationModalProps){
    return(
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            onClick={event => {
                if (event.target === event.currentTarget) OnCancel()
            }}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirmation-modal-title"
                aria-describedby="confirmation-modal-description"
                className="w-full max-w-lg rounded-2xl border border-border bg-cards p-6 shadow-[0_24px_70px_rgba(15,23,42,0.35)] sm:p-8"
            >
                <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-greenBg text-xl text-primary">
                        <i className="fa-solid fa-circle-question" aria-hidden="true" />
                    </div>
                    <div>
                        <h2 id="confirmation-modal-title" className="text-xl font-semibold text-text">
                            {title}
                        </h2>
                        <div id="confirmation-modal-description" className="mt-2 text-sm leading-6 text-text-secondary">
                            {children}
                        </div>
                    </div>
                </div>
                <div className="mt-8 flex flex-col-reverse justify-end gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={OnCancel}
                        className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-card-secondary focus:outline-none focus:ring-2 focus:ring-primary/30"
                    >
                        {cancelText}
                    </button>
                    <button
                        type="button"
                        onClick={OnConfirm}
                        className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-hover focus:outline-none focus:ring-2 focus:ring-primary/30"
                    >
                        {confirmText}
                    </button>
                </div>
            </section>
        </div>
    )
}