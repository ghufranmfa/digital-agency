import { Container, Row, Col } from "react-bootstrap";
import heroImg from "@assets/hero.png";

export default function HeroSection() {
  return (
    <section className="hero-section" id="home" style={{ overflow: "hidden" }}>
      <div style={{
        position: "absolute",
        top: "45%",
        left: "-100px",
        transform: "translateY(-50%)",
        width: 320,
        height: 320,
        borderRadius: "50%",
        background: "rgba(142, 173, 213, 0.35)",
        filter: "blur(80px)",
        pointerEvents: "none",
        zIndex: 0,
      }} />
      <Container style={{ position: "relative", zIndex: 1 }}>
        <Row className="align-items-center" style={{ minHeight: "calc(100vh - 64px)" }}>
          <Col xs={12} lg={6} className="py-5">
            <h1 className="fw-bold mb-4" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", lineHeight: 1.15, color: "#1a202c" }}>
              Building Digital<br />
              Products, Brands<br />
              &amp; Experience
            </h1>
            <p className="mb-4" style={{ color: "#4a5568", maxWidth: 400, fontSize: "0.95rem" }}>
              Digital Agency Is Your Online Team Mangement Tool That Easy And Prompt
            </p>
            <a href="#contact" className="btn-contact text-uppercase text-decoration-none d-inline-block">
              Contact Us
            </a>
          </Col>
          <Col xs={12} lg={6} className="d-none d-lg-block">
            <div style={{
              height: 450,
              backgroundImage: `url(${heroImg})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "71%",
              backgroundPosition: "90% 8%",
              mixBlendMode: "multiply",
            }} />
          </Col>
        </Row>
      </Container>
    </section>
  );
}