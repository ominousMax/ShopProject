import React, { useContext } from "react";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Context } from "../index";
import { NavLink } from "react-router-dom";
import { ADMIN_ROUTE, LOGIN_ROUTE, SHOP_ROUTE } from "../utils/Constants";
import { Button } from "react-bootstrap";
import {observer} from "mobx-react-lite";
import {useNavigate} from "react-router-dom";

const NavBar = observer(() => {
    const {user} = useContext(Context);
    const navigate = useNavigate();
    const logOut = () =>{
        user.setUser({});
        user.setIsAuth(false);
        delete localStorage.token;
    }
    return (
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
            <NavLink style={{color:`white`}} to = {SHOP_ROUTE}>Рога и Копыта</NavLink>
            {user.isAuth ?
                <Nav className="ml-auto" style={{color:`white`}}>
                    <Button
                        variant = {`outline-light`}
                        onClick = {() => navigate(ADMIN_ROUTE)}
                    >
                        Aдмин панель
                    </Button>
                    <Button
                        variant = {`outline-light`}
                        onClick = {() => logOut()}
                        className="ml-4"
                    >
                        Выйти
                    </Button>
                </Nav>
                :
                <Nav className="ml-auto" style={{color:`white`}}>
                    <Button variant = {`outline-light`} onClick={() => navigate(LOGIN_ROUTE)}>Авторизация</Button>
                </Nav>
            }
        </Container>
      </Navbar>
    );
})

export default NavBar;
