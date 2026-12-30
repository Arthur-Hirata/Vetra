import ProfileItemCard from "./ProfileItemCard"
import { getShopList } from "../../../services/ProductListApi"
import { useEffect, useState } from "react"

interface ProfileCartProduct {
    id: number
    title: string
    image_url: string
    price: number
}

interface ProfileCartItem {
    quantity: number
    product: ProfileCartProduct
}

export default function ProfileCart(){
    const [products, setProducts] = useState<ProfileCartItem[]>([])

    useEffect(()=> {
        getShopList()
            .then((items: ProfileCartItem[]) => setProducts(items))
            .catch((error: unknown) => console.error(error))
    }, [])


    return(
        <div className="flex flex-col gap-3">
            <section id="overview" className="border-b border-border pb-6">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Minha conta</p>
                    <h1 className="text-3xl font-semibold text-text sm:text-4xl">Carrinho</h1>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">Veja os produtos adicionados em seu carrinho.</p>
            </section>
            <div className="mb-10 max-h-150 w-full max-w-5xl overflow-y-auto rounded-md bg-cards p-3">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map(({ product, quantity }) => (
                        <ProfileItemCard 
                            key={product.id} 
                            product={product}
                            quantity={quantity}
                            onRemove={(id) =>
                                setProducts((current) =>
                                current.filter((item) => item.product.id !== id)
                            )}
                        />
                    ))}
                </div>

            </div>
        </div>
    )


}