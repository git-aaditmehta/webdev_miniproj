import React, { useState } from 'react';
import { Form, Button, Container, Alert, Card, Row, Col } from 'react-bootstrap';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        console.log('Contact form submitted:', formData);
        setSubmitted(true);
    };

    return (
        <Container fluid className="px-4">
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="custom-card border-0 shadow-sm">
                        <Card.Body>
                            <h2 className="mb-4 text-center">Contact Us</h2>
                            {submitted ? (
                                <Alert variant="success">Thank you for your message! We will get back to you soon.</Alert>
                            ) : (
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Name</Form.Label>
                                        <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your Name" />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Email</Form.Label>
                                        <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="name@example.com" />
                                    </Form.Group>
                                    <Form.Group className="mb-4">
                                        <Form.Label>Message</Form.Label>
                                        <Form.Control as="textarea" rows={4} name="message" value={formData.message} onChange={handleChange} required placeholder="How can we help you?" />
                                    </Form.Group>
                                    <div className="d-grid">
                                        <Button variant="primary" size="lg" type="submit">Send Message</Button>
                                    </div>
                                </Form>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Contact;
