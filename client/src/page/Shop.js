import React, { useContext, useEffect } from "react";
import { Col, Container, Row } from "react-bootstrap";
import TypeBar from "../component/TypeBar";
import BrandBar from "../component/BrandBar";
import ItemList from "../component/itemList";
import { observer } from "mobx-react-lite";
import { Context } from "../index";
import { fetchBrands, fetchItem, fetchItems, fetchTypes } from "../http/itemAPI";
import Pages from "../component/Pages";

const Shop = observer(() => {
  const {item} = useContext(Context)
  useEffect(() => {
    fetchTypes().then(data => item.setTypes(data));
    fetchBrands().then(data => item.setBrands(data));
    fetchItems(null, null, 1, 2).then(data => {
      item.setItems(data.rows);
      item.setTotalCount(data.count)
    });
  }, []);
  useEffect(() => {
    fetchItems(item.selectedType.id, item.selectedBrand.id, item.page, 2).then(data => {
      item.setItems(data.rows);
      item.setTotalCount(data.count);
    });
  }, [item.page, item.selectedType, item.selectedBrand, ])
  return (
    <Container>
      <Row className="mt-2">
        <Col md={3}>
          <TypeBar/>
        </Col>
        <Col md={9}>
          <BrandBar/>
          <ItemList/>
          <Pages/>
        </Col>
      </Row>
    </Container>
  );
});

export default Shop;
