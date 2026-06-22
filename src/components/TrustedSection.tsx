import { Container, Row, Col } from "react-bootstrap";

export default function TrustedSection() {
  return (
    <section className="py-5" style={{ backgroundColor: "rgba(246,246,246,1)" }}>
      <Container>
        <p className="text-center mb-4" style={{ color: "rgb(102 112 133)", fontSize: "0.9rem" }}>
          Trusted By 4,000+ Companies
        </p>
        <div className="trusted-row py-4 px-3">
          <Row className="align-items-center justify-content-center gy-4">
            <Col xs={6} sm={3} className="d-flex justify-content-center brand-logo">
              <span className="d-flex align-items-center gap-2">
                <i className="bi bi-spotify fs-4" />
                <span className="fw-semibold">Spotify</span>
              </span>
            </Col>
            <Col xs={6} sm={3} className="d-flex justify-content-center brand-logo">
              <span className="d-flex align-items-center gap-2">
                <svg width="22" height="22" viewBox="0 0 54 54" fill="none">
                  <path d="M19.712.133a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386h5.376V5.52A5.381 5.381 0 0 0 19.712.133m0 14.365H5.376A5.381 5.381 0 0 0 0 19.884a5.381 5.381 0 0 0 5.376 5.387h14.336a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386" fill="black"/>
                  <path d="M53.76 19.884a5.381 5.381 0 0 0-5.376-5.386 5.381 5.381 0 0 0-5.376 5.386v5.387h5.376a5.381 5.381 0 0 0 5.376-5.387m-14.336 0V5.52A5.381 5.381 0 0 0 34.048.133a5.381 5.381 0 0 0-5.376 5.387v14.364a5.381 5.381 0 0 0 5.376 5.387 5.381 5.381 0 0 0 5.376-5.387" fill="black"/>
                  <path d="M34.048 54a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386h-5.376v5.386A5.381 5.381 0 0 0 34.048 54m0-14.365h14.336a5.381 5.381 0 0 0 5.376-5.386 5.381 5.381 0 0 0-5.376-5.387H34.048a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386" fill="black"/>
                  <path d="M0 34.249a5.381 5.381 0 0 0 5.376 5.386 5.381 5.381 0 0 0 5.376-5.386v-5.387H5.376A5.381 5.381 0 0 0 0 34.25m14.336-.001v14.364A5.381 5.381 0 0 0 19.712 54a5.381 5.381 0 0 0 5.376-5.387V34.249a5.381 5.381 0 0 0-5.376-5.387 5.381 5.381 0 0 0-5.376 5.387" fill="black"/>
                </svg>
                <span className="fw-semibold">slack</span>
              </span>
            </Col>
            <Col xs={6} sm={3} className="d-flex justify-content-center brand-logo">
              <span className="d-flex align-items-center gap-2">
                <svg width="22" height="22" viewBox="0 0 528 462" fill="none">
                  <path d="M132 0L0 84l132 84L264 84 132 0zm264 0L264 84l132 84 132-84L396 0zM0 252l132 84 132-84-132-84L0 252zm396-84l-132 84 132 84 132-84-132-84zM132 366l132 96 132-96-132-84-132 84z" fill="black"/>
                </svg>
                <span className="fw-semibold">Dropbox</span>
              </span>
            </Col>
            <Col xs={6} sm={3} className="d-flex justify-content-center brand-logo">
              <span className="fw-bold" style={{ fontSize: "1.35rem", color: "black" }}>zoom</span>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}