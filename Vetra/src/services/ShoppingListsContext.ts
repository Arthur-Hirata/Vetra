import { useState } from "react";
import { getShopList, getFavoriteList } from "./ProductListApi";

const [ShoppingList, setShoppingList] = useState<any[]>([])
const [favoriteList, setFavoriteList] = useState<any[]>([])
export async function  refreshLists() {
    const [shopping, favorites] = await Promise.all([
        getShopList(),
        getFavoriteList(),
    ])
    setShoppingList(shopping)
    setFavoriteList(favorites)
}