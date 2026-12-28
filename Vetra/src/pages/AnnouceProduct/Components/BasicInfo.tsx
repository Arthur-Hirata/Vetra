import AnnouceInput from "./AnnouceInput"
import ButtonSteps from "./ButtonSteps"
import { categories } from "../../../data/categories"
import { useState } from "react"
import Notification from "../../../Components/Notification"



export type ProductForm ={
    image_url: string
    title: string
    category_id: string
    condition: string
    price: string
    quantity:string
    shortDesc:string
    detail:string
}
type BasicInfoData =Pick <ProductForm, "image_url" | "title" | "category_id" | "condition" | "price" | "quantity">
type BasicInfoProps = {
    data: ProductForm
    onChange: (field: keyof ProductForm, value: string) => void
    onNextStep: () => void
    disable : boolean
}
const requiredFields = [
    "image_url",
    "title",
    "category_id",
    "condition",
    "price",
    "quantity",
] as const

const requiredFieldLabels: Record<(typeof requiredFields)[number], string> = {
    image_url: "a foto do produto",
    title: "o título",
    category_id: "a categoria",
    condition: "o estado do produto",
    price: "o preço",
    quantity: "a quantidade",
}

export default function BasicInfo({data, onChange, onNextStep, disable} : BasicInfoProps){
    const [validationError, setValidationError] = useState<{
        title: string
        content: string
    } | null>(null)

    function handleFieldChange(field: keyof ProductForm, value: string) {
        setValidationError(null)
        onChange(field, value)
    }

    function handelNextStep(){
        const missingField = requiredFields.find(
            field => data[field].trim() === ""
        )
        if (missingField) {
            setValidationError({
                title: "Campo obrigatório",
                content: `Preencha ${requiredFieldLabels[missingField]} para continuar.`,
            })
            return
        }

        const price = Number(data.price)
        if (!Number.isFinite(price) || price <= 0) {
            setValidationError({
                title: "Preço inválido",
                content: "Informe um preço maior que zero.",
            })
            return
        }

        const quantity = Number(data.quantity)
        if (!Number.isInteger(quantity) || quantity < 1) {
            setValidationError({
                title: "Quantidade inválida",
                content: "Informe uma quantidade inteira igual ou maior que 1.",
            })
            return
        }

        setValidationError(null)
        onNextStep()
        return
    }
    
    
    
    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-text">
                    Informações básicas
                </h2>

                <p className="text-text-secondary">
                    Comece adicionando as informações principais do seu anúncio.
                </p>
            </div>
            <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                        <i className="fas fa-image text-2xl text-green"></i>
                        <span>Foto do produto</span>
                    </div>
                    <AnnouceInput placeholder="Adicione a URL da imagem do produto" value={data.image_url} onChange={value => handleFieldChange("image_url", value)} type="text"/>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                        <i className="fa-solid fa-tag text-2xl text-green"></i>
                        <span>Título do produto</span>
                    </div>
                    <AnnouceInput placeholder="Ex: Bicicleta aro 25." value={data.title} onChange={value => handleFieldChange("title", value)} type="text" />
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                        <i className="fa-brands fa-foursquare text-2xl text-green"></i>
                        <span>Categoria do produto</span>
                    </div>
                    <select
                        value={data.category_id}
                        onChange={event => handleFieldChange("category_id", event.target.value)}
                        className="w-full h-11 px-4 bg-white border border-border rounded-lg text-sm text-text outline-none cursor-pointer transition-all duration-200 focus:border-green focus:ring-2 focus:ring-green/10"
                    >
                        <option value="">Selecione uma categoria</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                        <i className="fa-solid fa-star-half-stroke text-2xl text-green"></i>
                        <span>Estado do produto</span>
                    </div>
                    <select value={data.condition} onChange={event => handleFieldChange("condition", event.target.value)}  className="w-full h-11 px-4 bg-white border border-border rounded-lg text-sm text-text outline-none cursor-pointer transition-all duration-200 focus:border-green focus:ring-2 focus:ring-green/10">
                        <option value="">Selecione um campo</option>
                        <option value="Novo">Novo</option>
                        <option value="Usado">Usado</option>
                    </select>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                        <i className="fa-solid fa-coins text-2xl text-green"></i>
                        <span>Preço do Produto</span>
                    </div>
                    <AnnouceInput placeholder="Ex: 129,99" value={data.price} onChange={value => handleFieldChange("price", value)} type="number" min={0.01} step={0.01}/>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                        <i className="fa-solid fa-cubes text-2xl text-green"></i>
                        <span>Quantidade do Produto</span>
                    </div>
                    <AnnouceInput placeholder="Ex: 1" value={data.quantity} onChange={value => handleFieldChange("quantity", value)} type="number" min={1} step={1}/>
                </div>
                <div className="flex itens-center justify-center">
                    <ButtonSteps   onClick={handelNextStep} children={"Próximo passo: Detalhes do produto"} disabled={disable}/>
                </div>
            </div>
            {validationError && (
                    <Notification
                        variant="error"
                        title={validationError.title}
                        content={validationError.content}
                        buttonText="Fechar"
                        onButtonClick={() => setValidationError(null)}
                    />
            )}
        </div>
    )
}