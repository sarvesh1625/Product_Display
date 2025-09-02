import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mobileData } from './../stores/data/mobiles.js';
import Navbar from '../stores/components/Navbar.jsx';
import { useCart } from '../stores/components/Cartitems.jsx';

// Import React Bootstrap components
import { Container, Card, Button, Row, Col } from 'react-bootstrap';

function Mobilesingle() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = mobileData.find(item => item.id === id.toString());

  return (
    <>
      <Navbar />
      <Container className="my-5">
        {product ? (
          <Row className="justify-content-center">
            <Col md={8}>
              <Card>
                <Row className="g-0">
                  <Col md={4}>
                    <Card.Img
                      src={product.image}
                      alt={product.model}
                      style={{ maxWidth: '100%', padding: '1rem' }}
                    />
                  </Col>
                  <Col md={8}>
                    <Card.Body>
                      <Card.Title>{product.model}</Card.Title>
                      <Card.Subtitle className="mb-2 text-muted">
                        {product.company}
                      </Card.Subtitle>
                      <Card.Text>
                        <strong>Price:</strong> ₹{product.price}
                        <br />
                        <strong>Description:</strong> {product.description}
                      </Card.Text>
                      <Button
                        variant="primary"
                        onClick={() => addToCart(product)}
                        className="me-2"
                      >
                        Add to Cart
                      </Button>
                      <Link to="/" className="btn btn-secondary">
                        Back to Home
                      </Link>
                    </Card.Body>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        ) : (
          <Row className="justify-content-center">
            <Col md={6}>
              <Card className="text-center">
                <Card.Body>
                  <Card.Text>Product not found.</Card.Text>
                  <Link to="/" className="btn btn-secondary">
                    Back to Home
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </>
  );
}

export default Mobilesingle;
