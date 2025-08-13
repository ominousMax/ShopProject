import React, { useContext } from "react";
import {Routes, Route, Redirect} from "react-router-dom";
import {authRoutes} from "./Routes";
import { publicRoutes } from "./Routes";
import { SHOP_ROUTE } from "../utils/Constants";
import { Context } from "../index";
import { observer } from "mobx-react-lite";

function AppRouter() {
    const {user} = useContext(Context);
    console.log(user);
    return (
    <Routes>
        {user.isAuth && authRoutes.map(({path, Component}) =>
            <Route key = {path} path = {path} Component = {Component} exact/>
        )}
        {publicRoutes.map(({path, Component}) =>
            <Route key = {path} path = {path} Component = {Component} exact/>
        )}
    </Routes>
    );
}

export default AppRouter;