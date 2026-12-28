import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import Hero from "./Components/Hero/Hero"
import Categories from "./Components/Categories/Categories"
import Products from "./Components/Products/Products"
import ProductPublishedNotification from "../../Components/ProductPublishedNotification"

function Home(){
    const location = useLocation()
    const navigate = useNavigate()
    const [showPublishedNotification, setShowPublishedNotification] = useState(
        () => location.state?.productPublished === true
    )

    useEffect(() => {
        if (location.state?.productPublished === true) {
            navigate(location.pathname, { replace: true, state: null })
        }
    }, [location.pathname, location.state, navigate])

    return(
        <div className="min-h-screen w-full">
            <Hero/>
            <Categories />
            <Products />
            {showPublishedNotification && (
                <ProductPublishedNotification
                    onClose={() => setShowPublishedNotification(false)}
                />
            )}
        </div>
        
    )
}
export default Home