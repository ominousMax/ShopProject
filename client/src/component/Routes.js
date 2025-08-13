import { ADMIN_ROUTE, CART_ROUTE, ITEM_ROUTE, LOGIN_ROUTE, REGISTRATION_ROUTE, SHOP_ROUTE } from "../utils/Constants.js";
import Admin from "../page/AdminPanel.js";
import Cart from "../page/Cart.js";
import Shop from "../page/Shop.js";
import Authorization from "../page/Authorization.js";
import ItemPage from "../page/ItemPage.js";
import AdminPanel from "../page/AdminPanel.js";

export const authRoutes = [
    {
        path: ADMIN_ROUTE,
        Component: AdminPanel
    },
    {
        path: CART_ROUTE,
        Component: Cart
    }
]
export const publicRoutes = [
    {
        path: SHOP_ROUTE,
        Component: Shop
    },
    {
        path: LOGIN_ROUTE,
        Component: Authorization
    },
    {
        path: REGISTRATION_ROUTE,
        Component: Authorization
    },
    {
        path: ITEM_ROUTE + `/:id`,
        Component: ItemPage
    },
]