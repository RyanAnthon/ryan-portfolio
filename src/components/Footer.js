import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4">
      <Container>
        <Row>
          <Col md={6}>
            <p className="mb-0">&copy; 2023 Ryan's Portfolio. All rights reserved.</p>
          </Col>
          <Col md={6} className="text-md-end">
            <a href="#home" className="text-light me-3">Home</a>
            <a href="#about" className="text-light me-3">About</a>
            <a href="#contact" className="text-light">Contact</a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;