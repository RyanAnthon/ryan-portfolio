import React from 'react';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';

const Skills = () => {
  const skills = [
    { name: 'HTML/CSS', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'React', level: 80 },
    { name: 'Bootstrap', level: 95 },
    { name: 'UI/UX Design', level: 75 },
    { name: 'Git', level: 70 },
  ];

  return (
    <section id="skills" className="bg-light py-5">
      <Container>
        <h2 className="section-title">My Skills</h2>
        <Row>
          {skills.map((skill, index) => (
            <Col md={6} key={index} className="mb-4">
              <div className="skill-item">
                <div className="d-flex justify-content-between">
                  <h5>{skill.name}</h5>
                  <span>{skill.level}%</span>
                </div>
                <ProgressBar now={skill.level} className="mb-3" />
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;