import { Navbar, Nav, Container } from "react-bootstrap";

export default function NavigationBar() {
  return (
    <Navbar bg="transparent" expand="lg" className="py-3">
      <Container>
        <Navbar.Brand href="#home" className="navbar-brand-text">
          DIGITAL AGENCY
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto gap-lg-2">
            <Nav.Link href="#home" className="nav-link-item">home</Nav.Link>
            <Nav.Link href="#about" className="nav-link-item">about</Nav.Link>
            <Nav.Link href="#testimonials" className="nav-link-item">testimonials</Nav.Link>
            <Nav.Link href="#contact" className="nav-link-item">contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}