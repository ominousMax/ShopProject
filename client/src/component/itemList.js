import { observer } from "mobx-react-lite";
import React, { useContext } from "react";
import { Context } from "../index";
import { Row } from "react-bootstrap";
import ItemUnit from "./itemUnit";

const ItemList = observer(() => {
    const {item} = useContext(Context);
    return (
        <Row className="d-flex">
            {item.items.map(item =>
                <ItemUnit
                key = {item.id}
                item = {item}
                />
            )}
        </Row>
  );
})

export default ItemList;