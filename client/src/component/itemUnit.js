import { observer } from "mobx-react-lite";
import React, { useContext } from "react";
import { Context } from "../index";
import { Card, Col } from "react-bootstrap";
import Image from "react-bootstrap/Image";
import star from "../assets/star.png"
import {useNavigate} from "react-router-dom";
import { ITEM_ROUTE } from "../utils/Constants";

const ItemUnit = ({item}) => {
    const navigate = useNavigate();
    return (
        <Col md={3} className={`mt-3`} onClick={() => navigate(ITEM_ROUTE + `/` + item.id)}>
            <Card style={{width: 150, cursor: `pointer`}} border={`light`}>
                <Image width = {150} height = {150} src = {"http://localhost:1488/" + item.image}/>
                <div className="text-black-50 mt-1 d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                        <div>{item.rating}</div>
                        <Image width = {15} height = {15} src = {star}/>
                    </div>
                </div>
                <div>{item.name}</div>
            </Card>
        </Col>
    );
}

export default ItemUnit;