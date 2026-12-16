import AnnouceInput from "./AnnouceInput"
export default function BasicInfo(){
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
                <AnnouceInput placeholder="Adicione a URL da imagem do produto" />
                </div>

            </div>
            
            
        </div>
    )
}