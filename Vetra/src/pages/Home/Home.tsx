import Hero from "./Components/Hero/Hero"
import Categories from "./Components/Categories/Categories"
import Products from "./Components/Products/Products"
import { getShopList } from "../../services/ProductListApi"
import { useState } from "react"
function Home(){
    const [products, setProducts] = useState("")
    function pegarLista(){
            getShopList().then(setProducts).catch((error) => console.log(error))
            console.log(products)
    }
    return(
        <div className="min-h-screen w-full">
            <Hero/>
            <Categories />
            <Products />
            <button onClick={()=> pegarLista()}>teste1</button>
        </div>
        
    )
}
export default Home