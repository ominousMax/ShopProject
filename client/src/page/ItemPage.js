import React, { useEffect, useState } from "react";
import { Button, Card, Col, Container, Image, Row } from "react-bootstrap";
import bigStar from "../assets/bigStar.png";
import {useParams} from "react-router-dom";
import { fetchItem } from "../http/itemAPI";

const ItemPage = () => {
  const[item, setItem] = useState({info: []});
  const {id} = useParams();
  useEffect(() => {
    fetchItem(id).then(data => setItem(data))
  }, [])
  return (
    <Container>
      <Row>
        <Col md = {4}>
          <Image width = {300} height = {300} src = {"http://localhost:1488/" + item.image}/>
        </Col>
        <Col md = {4}>
          <Row className="d-flex flex=column align-items-center" >
            <h2>{item.name}</h2>
            <div
              className = "d-flex align-items-center justify-content-center"
              style = {{background: `url(${bigStar}) no-repeat center center`,
              width: 240,
              height: 240,
              backgroundSize: `cover`,
              fontSize: 64
            }}
            >
              {item.rating}
            </div>
          </Row>
        </Col>
        <Col md = {4}>
            <Card
              className="d-flex flex=column align-items-center justify-content-around"
              style={{width:300, height: 300, fontSize: 32, border: "5px solid lightgray"}}
            >
              <h3>От: {item.price}</h3>
              <Button variant="outline-dark">Добавить в корзину</Button>
            </Card>
        </Col>
      </Row>
      <Row className="d-flex flex=column m-3">
        <h1>Характеристики</h1>
        {item.info.map((info, index) =>
          <Row key = {info.id} style={{background: index % 2 === 0 ? `lightgray` : `transparent`, padding: 10}}>
            {info.title}:{info.description}
          </Row>
        )}
      </Row>
    </Container>
  );
}

export default ItemPage;
