import ProfileItemCard from "./ProfileItemCard"
export default function ProfileCart(){
    return(
        <div className="flex flex-col gap-3">
            <section id="overview" className="border-b border-border pb-6">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Minha conta</p>
                    <h1 className="text-3xl font-semibold text-text sm:text-4xl">Carrinho</h1>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">Veja os produtos adicionados em seu carrinho.</p>
            </section>
            <div className="mb-10 max-h-[600px] w-full max-w-5xl overflow-y-auto rounded-md bg-cards p-3">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <ProfileItemCard product_id={1}/>
                    <ProfileItemCard product_id={2}/>
                    <ProfileItemCard product_id={3}/>
                    <ProfileItemCard product_id={4}/>
                    <ProfileItemCard product_id={5}/>
                </div>

            </div>
        </div>
    )


}