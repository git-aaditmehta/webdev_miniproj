import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Navigation = () => {
    return (
        <Navbar bg="white" variant="light" expand="lg" className="shadow-sm mb-4 py-3">
            <Container fluid className="px-4">
                <Navbar.Brand as={Link} to="/" className="fw-bold text-primary fs-4">InventorySystem</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/" className="mx-2 fw-medium">Home</Nav.Link>
                        <Nav.Link as={Link} to="/add" className="mx-2 fw-medium">Add Product</Nav.Link>
                        <Nav.Link as={Link} to="/contact" className="mx-2 fw-medium">Contact</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;
