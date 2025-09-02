import React, { useState } from 'react';
import { mobileData } from '../data/mobiles.js';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Form, Card } from 'react-bootstrap';

function Mobiles() {
  const firstFiveImages = mobileData.slice(0, 5);
  const [selectedCompanies, setSelectedCompanies] = useState([]);

  const companyHandler = (company) => {
    if (selectedCompanies.includes(company)) {
      setSelectedCompanies(selectedCompanies.filter((item) => item !== company));
    } else {
      setSelectedCompanies([...selectedCompanies, company]);
    }
  };

  const filteredMobiles =
    selectedCompanies.length === 0
      ? firstFiveImages
      : firstFiveImages.filter((mobile) => selectedCompanies.includes(mobile.company));

  // Get unique companies for filters
  const uniqueCompanies = [...new Set(firstFiveImages.map(m => m.company))];

  return (
    <Container className="my-4">
      <Row className="mb-3">
        <Col>
          <h5>Filter by Company:</h5>
          {uniqueCompanies.map((company) => (
            <Form.Check
              inline
              key={company}
              label={company}
              type="checkbox"
              id={`checkbox-${company}`}
              checked={selectedCompanies.includes(company)}
              onChange={() => companyHandler(company)}
            />
          ))}
        </Col>
      </Row>

      <Row xs={1} md={3} className="g-4">
        {filteredMobiles.map((mobile) => (
          <Col key={mobile.id}>
            <Card>
              <Link to={`/mobiles/${mobile.id}`}>
                <Card.Img variant="top" src={mobile.image} alt={mobile.name} style={{ height: '200px', objectFit: 'cover' }} />
              </Link>
              <Card.Body>
                <Card.Title>{mobile.name}</Card.Title>
                <Card.Text>Price: ${mobile.price}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Mobiles;
