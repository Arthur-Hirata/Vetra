import ConfimationModal from "../../../Components/ConfimationModal"
import { postItem } from "../../../services/ProductsApi"
import { categories } from "../../../data/categories"
import type { ProductForm } from "./BasicInfo"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

interface PublishProductProps{
    data : ProductForm
    onFirstStep : () => void
    onSecondStep: () => void
}


export default function PublishProduct({data, onFirstStep, onSecondStep}: PublishProductProps){
    const navigate = useNavigate()
    const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)
    const category = categories.find(
        item => item.id === Number(data.category_id)
    )

    async function publishProduct() {
        try {
            const payload = {
                image: data.image_url,
                title: data.title,
                subTitle: data.shortDesc,
                description: data.detail,
                condition: data.condition,
                price: Number(data.price),
                category_id: Number(data.category_id),
                quantity : Number(data.quantity)
            }
            await postItem(payload)
            setIsConfirmationOpen(false)
            navigate("/", { state: { productPublished: true } })
        }
        catch (error) {
            setIsConfirmationOpen(false)
            const message = error instanceof Error
                ? error.message
                : "Erro ao publicar produto"
                console.error(message)
        }
    }




    return (
        <div className="flex flex-col gap-6">
            <div>
                <h2 className="text-2xl font-bold text-text">
                    Revisar e publicar
                </h2>
                <p className="text-text-secondary">
                    Confira se todas as informações estão corretas antes de publicar seu produto.
                </p>
            </div>
            <div className="flex flex-col gap-5 border border-border rounded-xl p-5">
                <div className="flex items-center gap-5">
                    <div className="w-32 h-32 shrink-0 rounded-xl bg-card-secondary overflow-hidden">
                        <img
                            src={data.image_url}
                            alt="Produto"
                            className="w-full h-full object-contain"
                        />
                    </div>

                    <div className="flex flex-col gap-2 min-w-0">

                        <h3 className="text-lg font-semibold text-text">
                            {data.title}
                        </h3>
                        <span className="text-xs text-text-secondary">
                            {category?.name } · {data.condition}
                        </span>

                        <span className="text-2xl font-bold text-green">
                            R$ {data.price}
                        </span>
                    </div>
                </div>

                <hr className="border-border" />
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-text">
                            Informações básicas
                        </h4>

                        <button
                            type="button"
                            onClick={onFirstStep}
                            className="text-sm font-semibold text-green hover:underline"
                        >
                            Editar <i className="fa-solid fa-pen ml-1"></i>
                        </button>
                    </div>

                    <p className="text-sm text-text-secondary">
                        Título, categoria, preço e fotos do produto.
                    </p>
                </div>

                <hr className="border-border" />
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-text">
                            Detalhes do produto
                        </h4>

                        <button
                            type="button"
                            onClick={onSecondStep}
                            className="text-sm font-semibold text-green hover:underline"
                        >
                            Editar <i className="fa-solid fa-pen ml-1"></i>
                        </button>
                    </div>

                    <p className="text-sm text-text-secondary">
                        Descrição, estado de conservação e demais informações.
                    </p>
                </div>

                <hr className="border-border" />
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <i className="fa-solid fa-location-dot text-green"></i>
                    Sua localização: Cidade - Estado
                </div>
            </div>
            <div className="bg-card-secondary rounded-xl p-4 flex items-start gap-3">
                <i className="fa-solid fa-circle-check text-green text-lg mt-0.5"></i>

                <div>
                    <h4 className="font-semibold text-text">
                        Tudo pronto para publicar!
                    </h4>
                    <p className="text-sm text-text-secondary">
                        Confira os dados e publique seu anúncio quando estiver pronto.
                    </p>
                </div>
            </div>
            <div className="flex itens-center justify-center">
            <button
                type="button"
                onClick={() => setIsConfirmationOpen(true)}
                className="h-11 w-full max-w-150 rounded-lg bg-greenBg px-5 text-sm font-semibold text-green transition-all duration-200 hover:bg-secondary active:scale-[0.99]"
            >
                Publicar Produto
            </button>
            </div>
            {isConfirmationOpen && (
                <ConfimationModal
                    title="Confirmar publicação"
                    confirmText="Confirmar"
                    cancelText="Voltar"
                    OnConfirm={publishProduct}
                    OnCancel={() => setIsConfirmationOpen(false)}
                >
                    Tem certeza de que deseja publicar este produto?
                </ConfimationModal>
            )}
        </div>
    );
}