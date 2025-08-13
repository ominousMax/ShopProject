import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import {Form, FormControl } from "react-bootstrap";
import { useState } from 'react';
import { createType } from '../../http/itemAPI';

const CreateType = ({show, onHide}) => {
    const [value, setValue] = useState(``);
    const addType = () => {
        createType({name: value}).then(data => {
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
                Добавить новый тип
            </Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Form>
                <FormControl
                    value={value}
                    onChange={i => setValue(i.target.value)}
                    placeholder = {`Введите название типа`}
                />
            </Form>
        </Modal.Body>
        <Modal.Footer>
            <Button variant='outline-danger' onClick={onHide}>Закрыть</Button>
            <Button variant='outline-success' onClick={addType}>Добавить</Button>
        </Modal.Footer>
        </Modal>
    );
}

export default CreateType;