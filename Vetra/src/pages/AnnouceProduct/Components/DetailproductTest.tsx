import type { ProductForm } from "./BasicInfo"
import { categories } from "../../../data/categories"

interface DetailproductTestProps {
    data: ProductForm
    name:string
    address:string
}

export default function DetailproductTest({ data, address, name }: DetailproductTestProps) {
    const isEmpty = !data.image_url
        && !data.title
        && !data.category_id
        && !data.condition
        && !data.price
        && !data.shortDesc
        && !data.detail

    if (isEmpty) {
        return (
            <div className="flex animate-pulse flex-col gap-8">
                <div className="flex items-center gap-4">
                    <div className="h-8 w-8 rounded-full bg-gray-200" />
                    <div className="h-4 w-4 rounded-md bg-gray-200" />
                    <div className="h-5 w-28 rounded-md bg-gray-200" />
                    <div className="h-4 w-4 rounded-md bg-gray-200" />
                    <div className="h-5 w-40 rounded-md bg-gray-200" />
                </div>

                <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_17.5rem]">
                    <div className="flex flex-col gap-8 md:flex-row">
                        <div className="aspect-5/4 w-full rounded-md bg-gray-200 md:max-w-150" />

                        <div className="flex min-w-0 flex-1 flex-col gap-6">
                            <div className="h-7 w-32 rounded-full bg-gray-200" />
                            <div className="h-10 w-full rounded-md bg-gray-200" />
                            <div className="h-5 w-20 rounded-full bg-gray-200" />
                            <div className="h-12 w-44 rounded-md bg-gray-200" />
                            <hr className="border-gray-200" />
                            <div className="h-5 w-3/4 rounded-md bg-gray-200" />
                            <div className="mt-4 h-14 w-56 self-center rounded-md bg-gray-200" />
                        </div>
                    </div>

                    <div className="flex h-60 flex-col rounded-md bg-cards p-5">
                        <div className="flex items-center gap-5">
                            <div className="h-15 w-15 rounded-full bg-gray-200" />
                            <div className="flex flex-col gap-3">
                                <div className="h-6 w-28 rounded-md bg-gray-200" />
                                <div className="h-4 w-24 rounded-md bg-gray-200" />
                            </div>
                        </div>
                        <hr className="mt-6 border-gray-200" />
                        <div className="mt-5 h-5 w-40 rounded-md bg-gray-200" />
                        <div className="mt-5 h-10 w-48 self-center rounded-lg bg-gray-200" />
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="h-8 w-32 rounded-md bg-gray-200" />
                    <div className="h-6 w-3/4 rounded-md bg-gray-200" />
                    <div className="h-6 w-1/2 rounded-md bg-gray-200" />
                </div>
            </div>
        )
    }

    const category = categories.find(item => String(item.id) === data.category_id)
    const parsedPrice = Number(data.price.replace(",", "."))
    const formattedPrice = data.price
        ? Number.isFinite(parsedPrice)
            ? `R$ ${parsedPrice.toFixed(2).replace(".", ",")}`
            : `R$ ${data.price}`
        : "Preço do produto"

    return (
        <div className="flex flex-col gap-8">
            

            <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_17.5rem]">
                <div className="flex flex-col gap-8 md:flex-row">
                    <div className="flex aspect-5/4 w-full items-center justify-center rounded-md bg-white p-4 md:max-w-150">
                        {data.image_url ? (
                            <img
                                className="max-h-full max-w-full object-contain"
                                src={data.image_url}
                                alt={data.title || "Produto"}
                            />
                        ) : (
                            <i className="fa-regular fa-image text-5xl text-text-secondary" aria-hidden="true" />
                        )}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-5">
                        <div className="w-fit rounded-full bg-greenBg px-3 py-1 text-sm font-bold text-green">
                            {category?.name || "Categoria"}
                        </div>

                        <div className="flex items-start justify-between gap-4">
                            <h1 className="wrap-break-word text-3xl font-bold">
                                {data.title || "Título do produto"}
                            </h1>
                            <div className={`shrink-0 rounded-full px-3 py-1 text-xs ${
                                data.condition === "Novo"
                                    ? "bg-greenBg text-green"
                                    : "bg-amber-100 text-yellow-600"
                            }`}>
                                {data.condition || "Condição"}
                            </div>
                        </div>

                        <p className="text-4xl font-semibold text-green">
                            {formattedPrice}
                        </p>

                        <hr className="border-text-secondary" />

                        <p className="text-text-secondary">
                            {data.shortDesc || "O subtítulo do produto aparecerá aqui."}
                        </p>

                        <button
                            type="button"
                            disabled
                            className="mt-4 h-14 w-full max-w-70 self-center rounded-lg bg-green text-white opacity-70"
                        >
                            Adicionar ao carrinho
                        </button>
                    </div>
                </div>

                <div className="flex h-fit min-h-60 flex-col rounded-md bg-cards p-5">
                    <div className="flex items-center gap-5">
                        <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-full bg-greenBg">
                            <i className="fa-solid fa-user text-2xl text-green" aria-hidden="true" />
                        </div>
                        <div>
                            <p className="text-xl font-semibold">{name}</p>
                            <p className="text-text-secondary">Prévia do vendedor</p>
                        </div>
                    </div>
                    <hr className="mt-6 border-text-secondary" />
                    <div className="mt-5 flex items-center gap-3">
                        <i className="fa-solid fa-location-dot text-xl font-bold text-green" aria-hidden="true" />
                        <p className="text-text-secondary">{address}</p>
                    </div>
                    <button
                        type="button"
                        disabled
                        className="mt-5 h-10 w-full rounded-lg border border-green text-green opacity-70"
                    >
                        Ver loja
                    </button>
                </div>
            </div>

            <div className="mt-4">
                <h2 className="text-3xl font-bold">Descrição</h2>
                <div className="mt-1 h-0.5 w-24 rounded-md bg-text-secondary" />
                <p className="mt-3 whitespace-pre-wrap text-lg text-text-secondary">
                    {data.detail || "A descrição detalhada do produto aparecerá aqui."}
                </p>
            </div>
        </div>
    )
}
