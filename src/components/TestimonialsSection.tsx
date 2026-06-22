import { useState } from "react";
import { Container } from "react-bootstrap";

const testimonials = [
  { id: 1, name: "James Wilson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James&backgroundColor=ffd5dc&radius=50", text: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Nunc Ullamcorper Scelerisque Mi, In Malesuada Felis Malesuada Vel." },
  { id: 2, name: "Andrew Rathore", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Andrew&backgroundColor=ffd5dc&radius=50", text: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Nunc Ullamcorper Scelerisque Mi, In Malesuada Felis Malesuada Vel." },
  { id: 3, name: "Vera Duncan", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vera&backgroundColor=ffd5dc&radius=50", text: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Nunc Ullamcorper Scelerisque Mi, In Malesuada Felis Malesuada Vel." },
  { id: 4, name: "Mark Smith", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mark&backgroundColor=d1c4e9&radius=50", text: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Nunc Ullamcorper Scelerisque Mi, In Malesuada Felis Malesuada Vel." },
  { id: 5, name: "Sofia Martinez", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia&backgroundColor=c8e6c9&radius=50", text: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Nunc Ullamcorper Scelerisque Mi, In Malesuada Felis Malesuada Vel." },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const desktopStart = Math.min(Math.max(0, activeIndex - 1), 2);

  return (
    <section className="py-5" id="testimonials" style={{ backgroundColor: "#f8fafc" }}>
      <Container>
        <div className="text-center mb-5">
          <p className="section-label mb-2">Testimonials</p>
          <h2 className="fw-bold" style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", color: "#1a202c" }}>
            Read What Other<br />Have To Say
          </h2>
        </div>

        <div className="d-none d-md-block">
          <div className="slider-track">
            <div className="slider-cards-wrapper" style={{ transform: `translateX(-${desktopStart * (100 / 3)}%)` }}>
              {testimonials.map((t) => (
                <div className="slider-card-item" key={t.id}>
                  <div className="testimonial-card p-4 h-100">
                    <img src={t.avatar} alt={t.name} className="testimonial-avatar mb-3" />
                    <p className="fw-semibold mb-3" style={{ fontSize: "0.95rem" }}>{t.name}</p>
                    <p className="text-center" style={{ color: "#4a5568", fontSize: "0.875rem", lineHeight: 1.7 }}>{t.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="d-flex align-items-center justify-content-center gap-3 mt-4">
           
            <div className="d-flex gap-2">
              {[0, 1, 2].map((i) => (
                <button key={i} className={`slider-dot ${desktopStart === i ? "active" : ""}`} onClick={() => setActiveIndex(i + 1)} />
              ))}
            </div>
           
          </div>
        </div>

        <div className="d-md-none">
          <div className="slider-track">
            <div className="slider-cards-wrapper" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
              {testimonials.map((t) => (
                <div className="slider-card-item" key={t.id}>
                  <div className="testimonial-card p-4">
                    <img src={t.avatar} alt={t.name} className="testimonial-avatar mb-3" />
                    <p className="fw-semibold mb-3" style={{ fontSize: "0.95rem" }}>{t.name}</p>
                    <p className="text-center" style={{ color: "#4a5568", fontSize: "0.875rem", lineHeight: 1.7 }}>{t.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="d-flex justify-content-center gap-2 mt-4">
            {testimonials.map((_, i) => (
              <button key={i} className={`slider-dot ${activeIndex === i ? "active" : ""}`} onClick={() => setActiveIndex(i)} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}