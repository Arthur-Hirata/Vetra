import { useNavigate } from "react-router-dom"
import { categories } from "../../../../data/categories"
import CategoriesCard from "./CategoriesCard"
export default function AllCategories(){
    const navigate = useNavigate()
    return (
         <div className="flex flex-col mb-140 ml-20 mr-20">
            <div className="flex flex-row gap-10 mt-4 items-center">
                <i className="fas fa-house trasnform:transition duration-300 hover:scale-105 hover:cursor-pointer text-green text-2xl" onClick={() =>navigate("/")}></i>
                <p>{'>'}</p>
                <p className="trasnform:transition duration-300 hover:scale-105 hover:cursor-pointer">Categorias</p>
            </div>
            <div className="relative overflow-hidden bg-card-secondary rounded-2xl px-8 py-9 mt-10">

                <div className="relative z-10 flex flex-col gap-3">
                    <span className="text-green text-sm font-semibold uppercase tracking-wider">
                        Categorias
                    </span>

                    <h1 className="text-4xl font-bold text-text">
                        Tudo
                    </h1>

                    <p className="text-text-secondary max-w-lg">
                        Veja todas as categorias de itens disponíveis.
                    </p>
                </div>
                <div className="absolute -right-10 -top-16 w-64 h-64 rounded-full bg-secondary/30"></div>
                <div className="absolute right-32 -bottom-24 w-48 h-48 rounded-full bg-green/10"></div>
            </div>
            <div className="mt-14 grid grid-cols-4">
                {categories.map((category) => (
                    <CategoriesCard 
                        categorySlug={category.slug}
                        image={category.categoryImageUrl}
                        productsAmount={120}
                        title={category.name}
                    />
                ))}
            </div>
         </div>
    )
}