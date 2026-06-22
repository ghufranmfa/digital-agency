import { Container, Row, Col } from "react-bootstrap";
import ctaImg from "@assets/cta.png";

export default function CTASection() {
  return (
    <section className="py-5" style={{ backgroundColor: "#f0f4f8" }}>
      <Container>
        <div className="cta-card p-4 p-lg-5">
          <Row className="align-items-center gy-4">
            <Col xs={12} md={5}>
              <div style={{ height: 240, backgroundImage: `url(${ctaImg})`, backgroundRepeat: "no-repeat", backgroundSize: "71%", backgroundPosition: "10% 32%" }} />
            </Col>
            <Col xs={12} md={7}>
              <h2 className="fw-bold mb-3" style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)", color: "#1a202c", lineHeight: 1.3 }}>
                Be a part of the<br />next big thing
              </h2>
              <p style={{ color: "#4a5568", fontSize: "0.95rem", marginBottom: "1.5rem" }}>
                We work with Brans, Startups, to SMEs.<br />Colaborate for more impact and growt
              </p>
              <a href="#contact" className="btn-contact text-uppercase text-decoration-none d-inline-block">
                Contact Us
              </a>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}