import React, { useContext, useEffect, useState } from "react";
import {BrowserRouter} from "react-router-dom";
import AppRouter from "./component/AppRouter";
import NavBar from "./component/NavBar";
import { observer } from "mobx-react-lite";
import { Context } from "./index";
import { check } from "./http/userAPI";
import { Spinner } from "react-bootstrap";

//eщё корзина и рейтинг и ошибки

const App = observer(() => {
  const {user} = useContext(Context);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
      check()
        .then(data => {
          user.setUser(true);
          user.setIsAuth(true);})
        .catch(() => {
          user.setUser(false);
          user.setIsAuth(false);})
        .finally(() => setLoading(false))
  }, [])
  if (loading) {
    return <Spinner animation = {`grow`}/> 
  }
  return (
    <BrowserRouter>
      <NavBar />
      <AppRouter />
    </BrowserRouter>
  );
});

export default App;
