import React, { useState } from 'react';
import { Form, Button, Container, Alert, Card, Row, Col } from 'react-bootstrap';
import axios from 'axios';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Client-side basic email validation
        const email = (formData.email || '').trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('Please enter a valid email address.');
            return;
        }

        try {
            const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            await axios.post(`${API}/api/tickets`, formData);
            setSubmitted(true);
        } catch (err) {
            console.error('Error submitting contact form:', err);
            const msg = err?.response?.data?.message || 'There was an error sending your message. Please try again later.';
            setError(msg);
        }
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
                                <>
                                {error && <Alert variant="danger">{error}</Alert>}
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
                                </>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Contact;
