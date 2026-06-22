import { Container, Row, Col } from "react-bootstrap";

export default function FooterSection() {
  return (
    <>
      <footer className="footer-section pt-5 pb-4">
        <Container>
          <Row className="gy-4">
            <Col xs={12} sm={6} lg={3}>
              <h6 className="fw-bold footer-title mb-3">Digital Agency</h6>
              <p style={{ fontSize: "0.875rem", lineHeight: 1.7 ,color: "#353a45" }}>
                Building Digital Products,<br />Brands &amp; Experience
              </p>
            </Col>
            <Col xs={6} lg={3}>
              <h6 className="fw-semibold footer-title  mb-3">Resources</h6>
              <ul className="list-unstyled" style={{ fontSize: "0.875rem" }}>
                <li className="mb-2"><a href="#">Guides</a></li>
                <li className="mb-2"><a href="#">Blog</a></li>
                <li className="mb-2"><a href="#">Customer Stories</a></li>
                <li className="mb-2"><a href="#">Glossery</a></li>
              </ul>
            </Col>
            <Col xs={6} lg={3}>
              <h6 className="fw-semibold footer-title mb-3">Company</h6>
              <ul className="list-unstyled" style={{ fontSize: "0.875rem" }}>
                <li className="mb-2"><a href="#">About Us</a></li>
                <li className="mb-2"><a href="#">Careers</a></li>
                <li className="mb-2"><a href="#">Partners</a></li>
                <li className="mb-2"><a href="#">Contact Us</a></li>
              </ul>
            </Col>
            <Col xs={6} lg={3}>
              <h6 className="fw-semibold footer-title mb-3">Social Media</h6>
              <ul className="list-unstyled" style={{ fontSize: "0.875rem" }}>
                <li className="mb-2"><a href="#">LinkedIn</a></li>
                <li className="mb-2"><a href="#">Facebook</a></li>
                <li className="mb-2"><a href="#">Instagram</a></li>
                <li className="mb-2"><a href="#">Twitter</a></li>
              </ul>
            </Col>
          </Row>
        </Container>
      </footer>
      <div className="footer-copyright py-3 text-center">
        &copy; Matheus. Todos os direitos reservados
      </div>
    </>
  );
}