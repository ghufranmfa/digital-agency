import { Container, Row, Col } from "react-bootstrap";
import img1 from "@assets/branding.png";
import img2 from "@assets/services.png";

export default function ServicesSection() {
  return (
    <section className="py-5" id="about" style={{ backgroundColor: "#f0f4f8", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute",
        top: "50%",
        right: "-80px",
        transform: "translateY(-50%)",
        width: 300,
        height: 300,
        borderRadius: "50%",
        background: "rgba(142, 173, 213, 0.3)",
        filter: "blur(70px)",
        pointerEvents: "none",
        zIndex: 0,
      }} />
      <Container style={{ position: "relative", zIndex: 1 }}>
        <Row className="align-items-center gy-4 mb-5 pb-3">
          <Col xs={12} lg={5}>
            <div style={{ height: 320, backgroundImage: `url(${img1})`, backgroundRepeat: "no-repeat", backgroundSize: "71%", backgroundPosition: "0% 92%" }} />
          </Col>
          <Col xs={12} lg={6} className="ms-lg-auto">
            <h2 className="fw-bold mb-3" style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.3rem)", color: "#1a202c" }}>
              Branding &amp; Design System
            </h2>
            <p style={{ color: "#4a5568", fontSize: "0.95rem", maxWidth: 440 }}>
              Commonly Used In The Graphic, Print &amp; Publishing Industris For Previewing Visual Layout And Mockups
            </p>
            <button className="feature-arrow mt-3" aria-label="Learn more">
              <i className="bi bi-arrow-right" />
            </button>
          </Col>
        </Row>

        <Row className="align-items-center gy-4">
          <Col xs={12} lg={6} className="order-2 order-lg-1">
            <h2 className="fw-bold mb-3" style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.3rem)", color: "#1a202c" }}>
              Custome &amp; Plugin Development
            </h2>
            <p style={{ color: "#4a5568", fontSize: "0.95rem", maxWidth: 440 }}>
              Commonly Used In The Graphic, Print &amp; Publishing Industris For Previewing Visual Layout And Mockups
            </p>
            <button className="feature-arrow mt-3" aria-label="Learn more">
              <i className="bi bi-arrow-right" />
            </button>
          </Col>
          <Col xs={12} lg={5} className="ms-lg-auto order-1 order-lg-2">
            <div style={{ height: 320, backgroundImage: `url(${img2})`, backgroundRepeat: "no-repeat", backgroundSize: "71%", backgroundPosition: "100% 5%" }} />
          </Col>
        </Row>
      </Container>
    </section>
  );
}