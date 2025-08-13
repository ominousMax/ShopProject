import { observer } from "mobx-react-lite";
import React, { useContext } from "react";
import ListGroup from 'react-bootstrap/ListGroup';
import { Context } from "../index";
import { Button } from "react-bootstrap";

const TypeBar = observer(() => {
    const {item} = useContext(Context);
    return (
        <ListGroup>
            {item.types.map(type =>
                <ListGroup.Item
                    style = {{cursor: "pointer"}}
                    active = {type.id === item.selectedType.id}
                    onClick = {() => item.setSelectedType(type)}
                    key = {type.id}
                >
                    {type.name}
                </ListGroup.Item>
            )}
            <Button
                className="mt-5"
                onClick = {() => {
                    item.setSelectedType({})
                    item.setSelectedBrand({})
                    }
                }
            >
                Очистить фильтры
            </Button>
        </ListGroup>
  );
})

export default TypeBar;
