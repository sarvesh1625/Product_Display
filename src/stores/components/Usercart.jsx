import React from 'react';
import { useCart } from './Cartitems.jsx';
import Navbar from './Navbar.jsx';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

function Usercart() {
  const { cartItems, removeFromCart } = useCart();

  return (
    <div>
      <Navbar />
      <Container className="my-4">
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <Row xs={1} md={2} lg={3} className="g-4">
            {cartItems.map((item) => (
              <Col key={item.id}>
                <Card>
                  <Card.Img
                    variant="top"
                    src={item.image}
                    alt={item.name}
                    style={{ height: '150px', objectFit: 'cover' }}
                  />
                  <Card.Body>
                    <Card.Title>{item.name}</Card.Title>
                    <Button variant="danger" onClick={() => removeFromCart(item)}>
                      Remove from Cart
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
}

export default Usercart;
