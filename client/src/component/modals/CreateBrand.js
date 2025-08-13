import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import {Form, FormControl } from "react-bootstrap";
import { createBrand } from '../../http/itemAPI';
import { useState } from 'react';

const CreateBrand = ({show, onHide}) => {
    const [value, setValue] = useState(``);
    const addBrand = () => {
        createBrand({name: value}).then(data => {
            setValue(``);
            onHide();
        })
    }
    return (
        <Modal
        show = {show}
        onHide = {onHide}
        centered
        >
        <Modal.Header closeButton>
            <Modal.Title id="contained-modal-title-vcenter">
                Добавить новый брэнд
            </Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Form>
                <FormControl
                    value={value}
                    onChange={i => setValue(i.target.value)}
                    placeholder = {`Введите название брэнда`}
                />
            </Form>
        </Modal.Body>
        <Modal.Footer>
            <Button variant='outline-danger' onClick={onHide}>Закрыть</Button>
            <Button variant='outline-success' onClick={addBrand}>Добавить</Button>
        </Modal.Footer>
        </Modal>
    );
}

export default CreateBrand;