import type { ProductForm } from "./BasicInfo"
import { categories } from "../../../data/categories"

type AnnouceTestCardProps = {
    data: ProductForm
}

export default function AnnouceTestCard({ data }: AnnouceTestCardProps) {
    const isEmpty = !data.image_url
        && !data.title
        && !data.category_id
        && !data.condition
        && !data.price

    if (isEmpty) {
        return (
            <div  className="flex items-center justify-center" >

            <div className="flex h-90 w-65 animate-pulse flex-col rounded-xl bg-white p-2 shadow-card">
                <div className="h-38 w-full rounded-md bg-gray-200" />

                <div className="mt-3 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-3">
                        <div className="h-3 w-20 rounded-full bg-gray-200" />
                        <div className="h-4 w-20 rounded-full bg-gray-200" />
                    </div>
                    <div className="h-4 w-40 rounded-md bg-gray-200" />
                    <div className="h-6 w-24 rounded-md bg-gray-200" />
                </div>

                <hr className="my-3 border-border" />

                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-gray-200" />
                    <div className="flex flex-1 flex-col gap-2">
                        <div className="h-3 w-20 rounded-md bg-gray-200" />
                        <div className="h-3 w-28 rounded-md bg-gray-200" />
                    </div>
                </div>

                <div className="ml-7 mt-4 h-10 w-45 rounded-md bg-gray-200" />
            </div>
            </div>
        )
    }

    const category = categories.find(
        item => String(item.id) === data.category_id
    )

    return (
        <div className="flex items-center justify-center">

        <div className="flex h-90 w-65 flex-col rounded-xl bg-white p-2 shadow-card">
            <div className="flex h-38 w-full items-center justify-center rounded-md bg-white">
                {data.image_url ? (
                    <img
                        src={data.image_url}
                        alt={data.title || "Produto"}
                        className="h-full w-full rounded-md object-contain"
                    />
                ) : (
                    <i className="fa-regular fa-image text-4xl text-text-secondary" aria-hidden="true" />
                )}
            </div>

            <div className="mt-2 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-3">
                    <h5 className="truncate text-xs text-text-secondary">
                        {category?.name || "Categoria"}
                    </h5>
                    <div className={data.condition === "Novo"
                        ? "w-20 rounded-full bg-greenBg"
                        : "w-20 rounded-full bg-amber-100"
                    }>
                        <h5 className={data.condition === "Novo"
                            ? "text-center text-xs text-green"
                            : "text-center text-xs text-yellow-600"
                        }>
                            {data.condition || "Condição"}
                        </h5>
                    </div>
                </div>

                <h3 className="truncate text-sm font-semibold">
                    {data.title || "Título do produto"}
                </h3>
                <p className="text-lg font-bold text-green">
                    {data.price ? `R$ ${data.price.replace(".", ",")}` : "Preço"}
                </p>
            </div>

            <hr className="my-1 border-border" />

            <div className="mt-1 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-greenBg">
                    <i className="fa-solid fa-user text-green" aria-hidden="true" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                    <p className="truncate text-xs font-semibold">Seu anúncio</p>
                    <span className="truncate text-xs text-text-secondary">
                        Prévia do produto
                    </span>
                </div>
            </div>

            <button
                type="button"
                disabled
                className="ml-7 mt-4 h-10 w-45 cursor-not-allowed rounded-md bg-green text-sm text-white opacity-70"
            >
                Ver detalhes
            </button>
        </div>
        </div>
    )
}