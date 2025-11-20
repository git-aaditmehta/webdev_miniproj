import React, { useState } from 'react';
import { Form, Button, Container, Alert, Card, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
    const [product, setProduct] = useState({
        name: '',
        category: '',
        quantity: '',
        price: '',
        description: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!product.name || !product.category || !product.quantity || !product.price) {
            setError('Please fill in all required fields.');
            return;
        }
        if (product.quantity < 0 || product.price < 0) {
            setError('Quantity and Price must be non-negative.');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/products', product);
            navigate('/');
        } catch (err) {
            setError('Error adding product. Please try again.');
            console.error(err);
        }
    };

    return (
        <Container fluid className="px-4">
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="custom-card border-0 shadow-sm">
                        <Card.Body>
                            <h2 className="mb-4 text-center">Add New Product</h2>
                            {error && <Alert variant="danger">{error}</Alert>}
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control type="text" name="name" value={product.name} onChange={handleChange} required placeholder="Product Name" />
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Category</Form.Label>
                                    <Form.Control type="text" name="category" value={product.category} onChange={handleChange} required placeholder="Category" />
                                </Form.Group>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Quantity</Form.Label>
                                            <Form.Control type="number" name="quantity" value={product.quantity} onChange={handleChange} required min="0" placeholder="0" />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Price</Form.Label>
                                            <Form.Control type="number" name="price" value={product.price} onChange={handleChange} required min="0" step="0.01" placeholder="0.00" />
                                        </Form.Group>
                                    </Col>
                                </Row>
                                <Form.Group className="mb-4">
                                    <Form.Label>Description</Form.Label>
                                    <Form.Control as="textarea" rows={3} name="description" value={product.description} onChange={handleChange} placeholder="Product Description" />
                                </Form.Group>
                                <div className="d-grid">
                                    <Button variant="primary" size="lg" type="submit">Add Product</Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default AddProduct;
