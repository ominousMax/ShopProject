import { observer } from "mobx-react-lite";
import React, { useContext } from "react";
import { Context } from "../index";
import { Card, Col, Row } from "react-bootstrap";

const BrandBar = observer(() => {
    const {item} = useContext(Context);
    return (
        <Row className="d-flex flex-row">
            {item.brands.map(brand =>
                <Card
                    style = {{cursor: "pointer", width: '15rem'}}
                    key = {brand.id}
                    className="p-3"
                    onClick = {() => item.setSelectedBrand(brand)}
                    border = {brand.id === item.selectedBrand.id ? `danger` : `light`}
                >
                    {brand.name}
                </Card>
            )}
        </Row>
  );
})

export default BrandBar;
