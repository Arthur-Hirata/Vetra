export default function ProfileSells(){
    return (
        <div className="flex flex-col gap-3">
            <section id="overview" className="border-b border-border pb-6">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Minha conta</p>
                    <h1 className="text-3xl font-semibold text-text sm:text-4xl">Seus produtos</h1>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">Veja os todos os seus produtos anunciados.</p>
            </section>
            <div className="mb-10 max-h-150 w-full max-w-5xl overflow-y-auto rounded-md bg-cards p-3">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                
                </div>
            </div>
        </div>
    )
}