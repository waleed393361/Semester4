import { useState } from "react";

export default function Carousel() {
  const slides = ["Slide 1", "Slide 2", "Slide 3"];
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((index + 1) % slides.length);
  const prevSlide = () => setIndex((index - 1 + slides.length) % slides.length);

  return (
    <section className="carousel" id="home">
      <div className="slides" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((slide, i) => (
          <div className={`slide slide${i + 1}`} key={i}>
            {slide}
          </div>
        ))}
      </div>
      <button className="prev" onClick={prevSlide}>❮</button>
      <button className="next" onClick={nextSlide}>❯</button>
    </section>
  );
}
