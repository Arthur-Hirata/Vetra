import SectionTittle from "../../../../Components/SectionTittle"
import CategoriesCard from "./CategoriesCard"
import { homeCategories } from "../../../../data/categories"

export default function Categories(){
    return (
        <div className="mx-auto mt-10 w-full max-w-6xl px-4 sm:px-6 flex flex-col">
            <SectionTittle title="Categorias" children="Encontre o que procura" refText="Ver todas as categorias" ref="categories"/>
            <div className="flex flex-row gap-20 mt-5 items-center justify-center ">
                {homeCategories.map((category) => (
                    <CategoriesCard
                        key={category.id}
                        image={category.categoryImageUrl}
                        title={category.name}
                        productsAmount={120}
                        categorySlug={category.slug}
                    />
                ))}
            </div>
        </div>
    )
}