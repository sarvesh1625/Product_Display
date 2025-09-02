import React from 'react'
import { menData } from '../data/men.js'
import { Link } from 'react-router-dom'
import { Container, Row, Col, Card } from 'react-bootstrap'

function Men() {
  const menproducts = menData.slice(0, 5)
  return (
    <Container className="py-4">
      <Row xs={1} md={3} className="g-4 justify-content-center">
        {menproducts.map((items) => (
          <Col key={items.id}>
            <Card className="h-100">
              <Link to={`/men/${items.id}`}>
                <Card.Img
                  variant="top"
                  src={items.image}
                  alt={items.name}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              </Link>
              <Card.Body>
                <Card.Title>{items.name}</Card.Title>
                <Card.Text>
                  <strong>Price: </strong>${items.price}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Men
