import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import {Col, Dropdown, Form, FormControl, Row } from "react-bootstrap";
import { useContext, useEffect, useState } from 'react';
import { Context } from "../../index";
import { createItem, fetchBrands, fetchItems, fetchTypes } from '../../http/itemAPI';
import { observer } from 'mobx-react-lite';



const CreateItem = observer(({show, onHide}) => {
    const {item} = useContext(Context);
    const [name, setName] = useState(``);
    const [price, setPrice] = useState(0);
    const [file, setFile] = useState(null);
    const [brand, setBrand] = useState(null);
    const [type, setType] = useState(null);
    const [info, setInfo] = useState([]);

    useEffect(() => {
        fetchTypes().then(data => item.setTypes(data));
        fetchBrands().then(data => item.setBrands(data));
    }, [])

    const addInfo = () => {
        setInfo([...info,  {title: ``, description: ``, number: Date.now()}]);
    }
    const removeInfo = (number) => {
        setInfo(info.filter(i => i.number !== number));
    }
    const changeInfo = (key, value, number) => {
        setInfo(info.map(i => i.number == number ? {...i, [key]: value}: i))
    }
    const selectFile = i => {
        setFile(i.target.files[0]);
    }

    const addItem = () => {
        const formData = new FormData();
        formData.append(`name`, name);
        formData.append(`price`, `${price}`);
        formData.append(`image`, file);
        formData.append(`brandId`, item.selectedBrand.id);
        formData.append(`typeId`, item.selectedType.id);
        formData.append(`info`, JSON.stringify(info));
        createItem(formData).then(data => onHide())    
    }

    return (
        <Modal
        show = {show}
        onHide = {onHide}
        centered
        >
        <Modal.Header closeButton>
            <Modal.Title id="contained-modal-title-vcenter">
                Добавить новое устройство
            </Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Form>
                <Dropdown className='mt-2 mb-2'> 
                    <Dropdown.Toggle>{item.selectedType.name || "Выберите тип"}</Dropdown.Toggle>
                    <Dropdown.Menu>
                        {item.types.map(type =>
                            <Dropdown.Item
                                onClick={() => item.setSelectedType(type)}
                                key={type.id}
                            >
                                {type.name}
                            </Dropdown.Item>
                        )}
                    </Dropdown.Menu>
                </Dropdown>
                <Dropdown>
                    <Dropdown.Toggle>{item.selectedBrand.name || "Выберите брэнд"}</Dropdown.Toggle>
                    <Dropdown.Menu>
                        {item.brands.map(brand =>
                            <Dropdown.Item
                                onClick={() => item.setSelectedBrand(brand)}
                                key={brand.id}
                            >
                                {brand.name}
                            </Dropdown.Item>
                        )}
                    </Dropdown.Menu>
                </Dropdown>
                <FormControl
                    value={name}
                    onChange={i => setName(i.target.value)}
                    className='mt-3'
                    placeholder='Введите название устройства'
                />
                <FormControl
                    value={price}
                    onChange={i => setPrice(Number(i.target.value))}
                    className='mt-3'
                    placeholder='Введите стоимость устройства'
                    type='number'
                />
                <FormControl
                    className='mt-3'
                    type='file'
                    onChange={selectFile}
                />
                <hr/>
                <Button
                    variant={'outline-dark'}
                    onClick={addInfo}
                >
                    Добавить новое свойство

                </Button>
                {info.map((i) => 
                    <Row className = 'mt-4' key={i.number}>
                        <Col md = {4}>
                            <Form.Control
                                value={i.title}
                                onChange={(e) => changeInfo(`title`, e.target.value, i.number)}
                                placeholder='Введите название свйоства'
                            />
                        </Col>
                        <Col md = {4}>
                            <Form.Control
                                value={i.description}
                                onChange={(e) => changeInfo(`description`, e.target.value, i.number)}
                                placeholder='Введите описание свойства'
                            />
                        </Col>
                        <Col md = {4}>
                            <Button variant = 'outline-danger' onClick={ () => removeInfo(i.number)}>
                            
                                Удалить
                            </Button>
                        </Col>
                    </Row>
                )}
            </Form>
        </Modal.Body>
        <Modal.Footer>
            <Button variant='outline-danger' onClick={onHide}>Закрыть</Button>
            <Button variant='outline-success' onClick={addItem}>Добавить</Button>
        </Modal.Footer>
        </Modal>
    );
});

export default CreateItem;