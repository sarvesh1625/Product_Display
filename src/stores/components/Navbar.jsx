import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './Cartitems.jsx';
import { Navbar, Nav, Container, Form, Badge, Button } from 'react-bootstrap';

function NavigationBar() {
  const { cartItems } = useCart();

  return (
    <Navbar bg="light" expand="lg" className="mb-3">
      <Container>
        <Navbar.Brand as={Link} to="/">
          My Store
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/mobiles">
              Mobiles
            </Nav.Link>
            <Nav.Link href="#computers">Computers</Nav.Link>
            <Nav.Link href="#accessories">Accessories</Nav.Link>
            <Nav.Link href="#offers">Offers</Nav.Link>
          </Nav>

          <Form className="d-flex me-3">
            <Form.Control type="search" placeholder="Search for products" className="me-2" aria-label="Search" />
            <Button variant="outline-primary">Search</Button>
          </Form>

          <Nav>
            <Nav.Link href="#signin" className="me-3">
              Sign In / Sign Up
            </Nav.Link>
            <Nav.Link as={Link} to="/cart" className="position-relative">
              Cart
              {cartItems.length > 0 && (
                <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle">
                  {cartItems.length}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;
