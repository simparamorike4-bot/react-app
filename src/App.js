import React from "react";
import { Navbar, Container, Card, Button, Row, Col } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">

        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand>My React Bootstrap App</Navbar.Brand>
          </Container>
        </Navbar>

        <Container className="mt-4">
          <h1 className="text-center mb-4">
            Welcome to My React App
          </h1>

          <Row>

            <Col md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>Card One</Card.Title>
                  <Card.Text>
                    This is the first React Bootstrap card.
                  </Card.Text>
                  <Button variant="primary">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>
                    This is the second React Bootstrap card.
                  </Card.Text>
                  <Button variant="success">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>
                    This is the third React Bootstrap card.
                  </Card.Text>
                  <Button variant="warning">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </Col>

          </Row>
        </Container>

      </div>
    </>
  );
}

export default App;