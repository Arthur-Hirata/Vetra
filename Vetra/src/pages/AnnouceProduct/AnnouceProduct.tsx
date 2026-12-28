import RedirectNotification from "../../Components/RedirectNotification"
import BasicInfo, {type ProductForm} from "./Components/BasicInfo"
import DetailproductTest from "./Components/DetailproductTest"
import AnnouceTestCard from "./Components/AnnouceTestCard"
import PublishProduct from "./Components/PublishProduct"
import { validateAnnouce } from "../../services/AuthApi"
import Detailinfo from "./Components/Detailinfo"
import { useNavigate } from "react-router-dom"
import Steps from "./Components/Steps"
import { useEffect, useState } from "react"

type Notice = {
    title:string
    content:string
    buttonText:string
    to:string
}

export default function AnnounceProduct(){
    const [notice, setNotice] = useState< Notice | null>(null)
    const [canAnnouce,setCanAnnouce] = useState(false)
    const [address, setAddress] = useState("")
    const [name, setName] = useState("")
    async function validAnnouce() {
        try{
            const data = await validateAnnouce()
            setAddress(data.address)
            setName(data.name)
            setCanAnnouce(true)
        }
        catch(error:unknown){
        const message = error instanceof Error
                ?error.message
                : "Ocorreu um erro inesperado"
                if (message === "Token ausente" || message === "Sessão expirada") {
                setNotice({
                    title: "Entre na sua conta",
                    content: "Você precisa fazer login para anunciar.",
                    buttonText: "Ir para o login",
                    to: "/login",
                })
            } else if (message === "Informe seu CPF e endereço antes de anunciar") {
                setNotice({
                    title: "Complete seu perfil",
                    content: message,
                    buttonText: "Ir para o perfil",
                    to: "/profile",
                })
            } else {
                setNotice({
                    title: "Não foi possível continuar",
                    content: message,
                    buttonText: "Voltar ao início",
                    to: "/",
                })
            }
            }
        }


        useEffect(() => {
            void validAnnouce()
        }, [])

    const [form, setForm] = useState<ProductForm>({
        image_url: "",
        title: "",
        category_id: "",
        condition: "",
        price: "",
        shortDesc : "",
        detail: "",
        quantity : ""
    })
    
    function updateField(field: keyof ProductForm, value: string) {
        setForm(previous => ({ ...previous, [field]: value }))
    }    


    

    const navigate = useNavigate()
    const [currentStep, setCurrentStep] = useState(1)
    return (
        <div className="flex flex-col mx-4 sm:mx-8 lg:mx-20 mb-56">
            <div className="flex flex-row gap-10 mt-4 items-center">
                <i className="fas fa-house trasnform:transition duration-300 hover:scale-105 hover:cursor-pointer text-green text-2xl" onClick={() =>navigate("/")}></i>
                <p>{'>'}</p>
                <p className="trasnform:transition duration-300 hover:scale-105 hover:cursor-pointer" >Anunciar Produtos </p>
            </div>
            <section className="relative mt-8 overflow-hidden rounded-2xl bg-card-secondary px-6 py-8 sm:px-9 sm:py-10">
                <div className="relative z-10 max-w-2xl">
                    <div className="flex flex-row items-center gap-10">
                        <div className="h-20 w-20 bg-greenBg flex items-center justify-center rounded-md">
                            <i className="fa-solid fa-bullhorn text-3xl text-green"></i>
                        </div>
                        <div>
                        <h1 className="mt-2 text-3xl font-bold text-text sm:text-4xl">
                            Anunciar Produto
                        </h1>
                        <p className="mt-3 max-w-lg text-text-secondary">
                            Venda o que não usa mais e encontre novos compradores!
                        </p>
                        </div>
                    </div>
                </div>
                <div aria-hidden="true" className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-secondary/30" />
                <div aria-hidden="true" className="absolute -bottom-24 right-32 h-48 w-48 rounded-full bg-green/10" />
            </section>
            <div>
                <Steps currentStep={currentStep}/>
            </div>
            <div>
                {currentStep === 1 && (
                    <div className="bg-white border border-border rounded-2xl p-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2">
                                    <BasicInfo data={form} onChange={updateField} onNextStep={() => setCurrentStep(step => step +1)} disable={!canAnnouce}/>
                            </div>
                            <div className="bg-card-secondary rounded-2xl p-5 h-full flex items-center justify-center ">
                                    < AnnouceTestCard data={form}/>
                            </div>
                        </div>
                    </div>
                )}
                {currentStep === 2 && (
                    <div className="flex flex-col gap-10">
                        <div className="bg-white border border-border rounded-2xl p-6">
                            <Detailinfo
                                data={form}
                                onChange={updateField}
                                onNextStep={() => setCurrentStep(step => step + 1)}
                                onPreviousStep={() => setCurrentStep(step => step - 1)}
                            />
                        </div>
                        <DetailproductTest data={form} address={address} name={name}/>
                    </div>
                )}
                {currentStep === 3 && (
                    <div className="bg-white border border-border rounded-2xl p-6">
                        <PublishProduct data={form}  onFirstStep={() => setCurrentStep(step => step -2)}  onSecondStep={() => setCurrentStep(step => step -1)}   />
                    </div>
                )}
            </div>
            {notice && (
                <RedirectNotification 
                title={notice.title}
                buttonText={notice.buttonText}
                content={notice.content}
                to={notice.to}
                />
            )}
        </div>
    )
}