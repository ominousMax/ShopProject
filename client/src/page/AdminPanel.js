import React, {useState} from "react";
import { Button, Container } from "react-bootstrap";
import CreateType from "../component/modals/CreateType";
import CreateBrand from "../component/modals/CreateBrand";
import CreateItem from "../component/modals/CreateItem";

const AdminPanel = () => {
  const [brandVisible, setBrandVisible] = useState(false);
  const [typeVisible, setTypeVisible] = useState(false);  
  const [itemVisible, setItemVisible] = useState(false);  
  return (
    <Container className="d-flex flex-column">
      <Button
        variant={"outline-dark"}
        className="mt-4 p-2"
        onClick={() => setTypeVisible(true)}
      >
        Добавить тип
      </Button>
      <Button
        variant={"outline-dark"}
        className="mt-4 p-2"
        onClick={() => setBrandVisible(true)}
        >
        Добавить бренд
        </Button>
      <Button
        variant={"outline-dark"}
        className="mt-4 p-2"
        onClick={() => setItemVisible(true)}
        >
        Добавить устройство
        </Button>
      <CreateType show = {typeVisible} onHide = {() => {setTypeVisible(false)}}/>
      <CreateBrand show = {brandVisible} onHide = {() => {setBrandVisible(false)}}/>
      <CreateItem show = {itemVisible} onHide = {() => {setItemVisible(false)}}/>
    </Container>
  );
}

export default AdminPanel;
