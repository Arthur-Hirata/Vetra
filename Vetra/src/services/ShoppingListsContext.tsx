import {
    createContext,
    useCallback,
    useContext,
    useState,
    type ReactNode,
} from "react"
import { getFavoriteList, getShopList } from "./ProductListApi"

interface ShoppingListsContextValue {
    shoppingList: any[]
    favoriteList: any[]
    refreshLists: () => Promise<void>
}

const ShoppingListsContext =
    createContext<ShoppingListsContextValue | null>(null)

export function ShoppingListsProvider({ children }: { children: ReactNode }) {
    const [shoppingList, setShoppingList] = useState<any[]>([])
    const [favoriteList, setFavoriteList] = useState<any[]>([])

    const refreshLists = useCallback(async () => {
        const [shopping, favorites] = await Promise.all([
            getShopList(),
            getFavoriteList(),
        ])
        setShoppingList(shopping)
        setFavoriteList(favorites)
    }, [])

    return (
        <ShoppingListsContext.Provider
            value={{ shoppingList, favoriteList, refreshLists }}
        >
            {children}
        </ShoppingListsContext.Provider>
    )
}

export function useShoppingLists() {
    const context = useContext(ShoppingListsContext)
    if (!context) {
        throw new Error("useShoppingLists precisa estar dentro do ShoppingListsProvider")
    }
    return context
}