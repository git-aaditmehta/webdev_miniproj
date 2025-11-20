import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/products');
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await axios.delete(`http://localhost:5000/api/products/${id}`);
                fetchProducts();
            } catch (error) {
                console.error('Error deleting product:', error);
            }
        }
    };

    return (
        <Container fluid className="px-4">
            <Row className="mb-4 align-items-center">
                <Col>
                    <h2 className="mb-0">Current Inventory</h2>
                    <p className="text-muted">Manage your stock efficiently</p>
                </Col>
                <Col className="text-end">
                    <Link to="/add" className="btn btn-primary shadow-sm">
                        <i className="bi bi-plus-lg me-2"></i>Add New Product
                    </Link>
                </Col>
            </Row>

            <Card className="custom-card p-0 overflow-hidden">
                <Table className="table-custom mb-0" responsive hover>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th className="text-end">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product._id}>
                                <td className="fw-medium">{product.name}</td>
                                <td><span className="badge bg-light text-dark border">{product.category}</span></td>
                                <td>
                                    <span className={product.quantity < 10 ? 'text-danger fw-bold' : 'text-success fw-bold'}>
                                        {product.quantity}
                                    </span>
                                </td>
                                <td>₹{product.price.toFixed(2)}</td>
                                <td className="text-end">
                                    <Link to={`/edit/${product._id}`} className="btn btn-sm btn-outline-primary me-2">Edit</Link>
                                    <Button variant="outline-danger" size="sm" onClick={() => deleteProduct(product._id)}>Delete</Button>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-5 text-muted">
                                    No products found. Start by adding one!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            </Card>
        </Container>
    );
};

export default Home;
