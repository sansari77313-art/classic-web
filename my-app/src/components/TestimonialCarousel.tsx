"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    title: "Real feedback belongs here.",
    description: "Customer comments will appear here when they are shared with permission.",
    label: "CUSTOMER STORIES · INDORE",
  },
  {
    title: "Had a recent repair?",
    description: "Tell us what worked well and what we could do better next time.",
    label: "YOUR EXPERIENCE MATTERS",
  },
  {
    title: "Help other local homes.",
    description: "Your honest experience can help neighbours know what to expect.",
    label: "CLASSIC SERVICE POINT",
  },
];

export default function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goTo = (next: number) => setActive((next + slides.length) % slides.length);

  return (
    <div
      className="testimonial-carousel"
      aria-roledescription="carousel"
      aria-label="Customer feedback information"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="testimonial-carousel-viewport">
        <div className="testimonial-carousel-track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {slides.map((slide, index) => (
            <article className="testimonial-home-card" key={slide.title} aria-hidden={active !== index}>
              <span className="testimonial-home-quote" aria-hidden="true">“</span>
              <h3>{slide.title}</h3>
              <p>{slide.description}</p>
              <span className="testimonial-home-line" aria-hidden="true" />
              <small>{slide.label}</small>
            </article>
          ))}
        </div>
      </div>
      <div className="testimonial-carousel-controls">
        <button type="button" className="testimonial-arrow" onClick={() => goTo(active - 1)} aria-label="Previous message">←</button>
        <div className="testimonial-dots" aria-label="Choose a message">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.title}
              className={active === index ? "is-active" : ""}
              onClick={() => goTo(index)}
              aria-label={`Show message ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
            />
          ))}
        </div>
        <button type="button" className="testimonial-arrow" onClick={() => goTo(active + 1)} aria-label="Next message">→</button>
      </div>
    </div>
  );
}
