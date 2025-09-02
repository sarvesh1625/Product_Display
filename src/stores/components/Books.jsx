import React from 'react'
import { booksData } from '../data/books'
import { Container, Row, Col, Card } from 'react-bootstrap'

function Books() {
  const firstfiveimages = booksData.slice(0, 5)
  return (
    <Container className="my-4">
      <Row>
        {
          firstfiveimages.map((book) => (
            <Col key={book.id} md={4} className="mb-4">
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={book.image}
                  alt={book.name}
                  style={{ objectFit: 'cover', height: '250px' }}
                />
                <Card.Body>
                  <Card.Title>{book.name}</Card.Title>
                  <Card.Text>
                    <strong>Price:</strong> ${book.price}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))
        }
      </Row>
    </Container>
  )
}

export default Books
