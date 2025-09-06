import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

const Hero = () => {
  return (
    <section id="home" className="bg-light d-flex align-items-center" style={{ minHeight: '100vh', paddingTop: '76px' }}>
      <Container>
        <Row className="align-items-center">
          <Col lg={6}>
            <h1 className="display-4 fw-bold mb-4">Hi, I'm <span className="text-primary">Ryan</span></h1>
            <h3 className="mb-4">Frontend Developer & UI/UX Designer</h3>
            <p className="lead mb-4">
              I create beautiful, functional, and responsive websites that provide amazing user experiences.
            </p>
            <Button variant="primary" size="lg" className="me-3" href="#about">About Me</Button>
            <Button variant="outline-primary" size="lg" href="#contact">Contact Me</Button>
          </Col>
          <Col lg={6} className="text-center">
            <img 
              src="https://placehold.co/400x400" 
              alt="Ryan" 
              className="img-fluid rounded-circle shadow" 
              style={{ maxWidth: '300px' }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;