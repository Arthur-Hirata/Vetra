import AnnouceInput from "./AnnouceInput"
import ButtonSteps from "./ButtonSteps"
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
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                        <i className="fa-solid fa-tag text-2xl text-green"></i>
                        <span>Título do produto</span>
                    </div>
                    <AnnouceInput placeholder="Ex: Bicicleta aro 25." />
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                        <i className="fa-brands fa-foursquare text-2xl text-green"></i>
                        <span>Categoria do produto</span>
                    </div>
                    <select className="w-full h-11 px-4 bg-white border border-border rounded-lg text-sm text-text outline-none cursor-pointer transition-all duration-200 focus:border-green focus:ring-2 focus:ring-green/10">
                        <option value="">Selecione uma categoria</option>
                        <option value="electronics">Eletrônicos</option>
                        <option value="electronics">Moda e vestuário</option>
                        <option value="electronics">Esporte e Lazer</option>
                        <option value="electronics">Casa e decoração</option>
                    </select>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                        <i className="fa-solid fa-star-half-stroke text-2xl text-green"></i>
                        <span>Estado do produto</span>
                    </div>
                    <select className="w-full h-11 px-4 bg-white border border-border rounded-lg text-sm text-text outline-none cursor-pointer transition-all duration-200 focus:border-green focus:ring-2 focus:ring-green/10">
                        <option value="">Selecione um campo</option>
                        <option value="electronics">Novo</option>
                        <option value="electronics">Usadoo</option>
                    </select>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-row gap-10">
                        <i className="fa-solid fa-coins text-2xl text-green"></i>
                        <span>Preço do Produto</span>
                    </div>
                    <AnnouceInput placeholder="Ex: 129,99" />
                </div>
                <div className="flex itens-center justify-center">
                    <ButtonSteps children={"Próximo passo: Detalhes do produto"} />
                </div>
            </div>
            
        </div>
    )
}