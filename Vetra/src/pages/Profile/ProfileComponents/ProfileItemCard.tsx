import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getProducts } from "../../../services/ProductsApi"

interface ProfileItem {
    id: number
    title: string
    image_url: string
    price: number
}

interface ProfileItemCardProps {
    product_id: number
}

export default function ProfileItemCard({ product_id }: ProfileItemCardProps) {
    const [product, setProduct] = useState<ProfileItem | null>(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        setLoading(true)
        getProducts(product_id)
            .then(setProduct)
            .catch((error: unknown) => console.error(error))
            .finally(() => setLoading(false))
    }, [product_id])

    if (loading) {
        return (
            <div className="flex h-64 animate-pulse flex-col rounded-xl bg-white p-3 shadow-card">
                <div className="h-32 rounded-md bg-gray-200" />
                <div className="mt-3 h-4 w-3/4 rounded-md bg-gray-200" />
                <div className="mt-2 h-5 w-1/2 rounded-md bg-gray-200" />
                <div className="mt-auto flex gap-2 pt-4">
                    <div className="h-9 flex-1 rounded-md bg-gray-200" />
                    <div className="h-9 flex-1 rounded-md bg-gray-200" />
                </div>
            </div>
        )
    }

    if (!product) {
        return null
    }

    return (
        <article className="flex h-64 min-w-0 flex-col rounded-xl bg-white p-3 shadow-card transition-shadow duration-300 hover:shadow-lg">
            <div className="flex h-32 items-center justify-center overflow-hidden rounded-md bg-white">
                <img
                    src={product.image_url}
                    alt={product.title}
                    className="h-full w-full object-contain"
                />
            </div>
            <h2 className="mt-3 truncate text-sm font-semibold text-text" title={product.title}>
                {product.title}
            </h2>
            <p className="mt-1 text-base font-bold text-green">
                R$ {product.price.toFixed(2).replace(".", ",")}
            </p>
            <div className="mt-auto flex gap-2 pt-3">
                <button
                    type="button"
                    onClick={() => navigate(`/products/${product_id}`)}
                    className="min-w-0 flex-1 rounded-md bg-primary px-2 py-2 text-xs font-semibold text-white transition-colors hover:bg-hover"
                >
                    Ver detalhes
                </button>
                <button
                    type="button"
                    className="min-w-0 flex-1 rounded-md border border-error px-2 py-2 text-xs font-semibold text-error transition-colors hover:bg-error hover:text-white"
                >
                    Remover da lista
                </button>
            </div>
        </article>
    )
}
