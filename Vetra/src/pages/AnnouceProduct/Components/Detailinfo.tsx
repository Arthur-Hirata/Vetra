import type { ProductForm } from "./BasicInfo"
import { useState } from "react"
import AnnouceInput from "./AnnouceInput"
import ButtonSteps from "./ButtonSteps"
import Notification from "../../../Components/Notification"


interface DetailinfoProps {
    data : ProductForm
    onChange: (field: keyof ProductForm, value: string) => void
    onNextStep: () => void
    onPreviousStep: () => void
}
const requiredFields = [
    "image_url",
    "title",
    "category_id",
    "condition",
    "price",
    "shortDesc",
    "detail"
] as const

export default function Detailinfo({data, onChange, onNextStep, onPreviousStep} : DetailinfoProps){
    const [showRequiredFalse, setShowRequiredFieldsNotification] = useState(false)
        const isComplete = requiredFields.every(
            field => data[field].trim() != ""
        )
    function handelNextStep(){
        if (!isComplete){
            setShowRequiredFieldsNotification(true)
            return
        }
        setShowRequiredFieldsNotification(false)
        onNextStep()
        return
    }




    return(
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-text">Detalhamento</h2>
                <div className="flex flex-row justify-between">
                    <p className="text-text-secondary">Adicione descrições essenciais ao seu produto.</p>
                    <div className="flex flex-row items-center gap-3 text-green">
                        <span>Voltar</span>
                        <i className="fas fa-arrow-left transform:transition duration-300 hover:scale-105" onClick={onPreviousStep}></i>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-">
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                    <i className="fa-solid fa-align-left text-2xl text-green"></i>
                    <span>Subtítulo do produto</span>
                    </div>
                <AnnouceInput placeholder="Adicione um subtítulo do produto" value={data.shortDesc} onChange={value => onChange("shortDesc", value)} type="text" max={150}/>
                </div>
            </div>
            <div className="flex flex-col gap-">
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                    <i className="fa-solid fa-file-lines text-2xl text-green"></i>
                    <span>Descrição do produto</span>
                    </div>
                <AnnouceInput placeholder="Adicione a descrição do produto" value={data.detail} onChange={value => onChange("detail", value)} type="text" max={300}/>
                </div>
                <div className="flex itens-center justify-center">
                    <ButtonSteps   onClick={handelNextStep} children={"Próximo passo: Revisar e publicar"} />
                </div>
            </div>
            {showRequiredFalse && (
                <Notification
                    variant="error"
                    title="Campos incompletos"
                    content="Preencha todos os campos para continuar."
                    buttonText="Fechar"
                    onButtonClick={() => setShowRequiredFieldsNotification(false)}
                    />
            )}
        </div>
    )
}