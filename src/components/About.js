import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const About = () => {
  return (
    <section id="about" className="py-5">
      <Container>
        <h2 className="section-title">About Me</h2>
        <Row>
          <Col lg={6}>
            <p className="lead">
              I'm a passionate frontend developer with a keen eye for design and user experience.
            </p>
            <p>
              With over 3 years of experience in web development, I specialize in creating responsive and 
              accessible websites using modern technologies like React, Bootstrap, and CSS3. I'm constantly 
              learning and adapting to new trends in the ever-evolving world of web development.
            </p>
            <p>
              When I'm not coding, you can find me hiking, reading tech blogs, or experimenting with new 
              design tools and frameworks.
            </p>
          </Col>
          <Col lg={6}>
            <Row>
              <Col sm={6} className="mb-3">
                <div className="p-3 bg-light rounded shadow-sm">
                  <h5 className="text-primary">Frontend Development</h5>
                  <p>Creating interactive and responsive user interfaces</p>
                </div>
              </Col>
              <Col sm={6} className="mb-3">
                <div className="p-3 bg-light rounded shadow-sm">
                  <h5 className="text-primary">UI/UX Design</h5>
                  <p>Designing intuitive and user-friendly experiences</p>
                </div>
              </Col>
              <Col sm={6} className="mb-3">
                <div className="p-3 bg-light rounded shadow-sm">
                  <h5 className="text-primary">Web Performance</h5>
                  <p>Optimizing websites for speed and efficiency</p>
                </div>
              </Col>
              <Col sm={6} className="mb-3">
                <div className="p-3 bg-light rounded shadow-sm">
                  <h5 className="text-primary">SEO</h5>
                  <p>Implementing best practices for search engine visibility</p>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;