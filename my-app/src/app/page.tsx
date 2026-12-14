import Image from "next/image";
import ServiceGrid from "@/components/ServiceGrid";
import ContactSection from "@/components/ContactSection";
import Logo from "@/components/Logo";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import { business } from "@/data/business";

const steps = [
  {
    number: "01",
    title: "Tell us what needs attention",
    copy: "Choose your appliance and describe the issue in a few words.",
  },
  {
    number: "02",
    title: "Arrange a home visit",
    copy: "We’ll follow up to understand the fault and discuss a convenient visit.",
  },
  {
    number: "03",
    title: "Get it checked and repaired",
    copy: "A technician checks the appliance and explains the next step.",
  },
];

export default function Home() {
  const feedbackUrl = `mailto:${business.email}?subject=${encodeURIComponent("My experience with Classic Service Point")}`;

  return (
    <>
      <section className="hero-section" id="home">
        <div className="site-container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Local appliance care in Indore</p>
            <h1>Repairs that bring <span>home</span> back to normal.</h1>
            <p className="hero-description">
              Home appliance service for the everyday essentials you rely on. Tell us what’s wrong and we’ll help you plan the next step.
            </p>
            <div className="hero-actions">
              <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer" className="button">Enquire on WhatsApp <span aria-hidden="true">↗</span></a>
              <a href={`tel:${business.phone}`} className="text-link">Call {business.phoneDisplay} <span aria-hidden="true">→</span></a>
            </div>
            <div className="hero-points" aria-label="Service details">
              <div><span className="point-icon" aria-hidden="true">01</span><span>Home appliance<br />specialists</span></div>
              <div><span className="point-icon" aria-hidden="true">02</span><span>Service across<br />Indore</span></div>
              <div><span className="point-icon" aria-hidden="true">03</span><span>Talk directly<br />with our team</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <Image
              src="/images/appliance-technician.png"
              alt="Technician inspecting a refrigerator at home"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 52vw"
              className="hero-image"
            />
            <div className="photo-label"><span className="photo-label-dot" /> Careful checks. Clear next steps.</div>
            <div className="hero-stamp" aria-hidden="true"><span>HOME</span><span>REPAIR</span><small>INDORE</small></div>
          </div>
        </div>
      </section>

      <section className="section services-preview" id="services">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> Our services</p>
              <h2>One call for the appliances you count on.</h2>
            </div>
            <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-link">Ask about a repair <span aria-hidden="true">→</span></a>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <section className="process-section">
        <div className="site-container process-layout">
          <div className="process-intro">
            <p className="eyebrow eyebrow-light"><span /> Simple from the start</p>
            <h2>Getting help should feel straightforward.</h2>
            <p>We keep the first steps clear, so you know what to expect when you reach out.</p>
            <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer" className="button button-light">Get started <span aria-hidden="true">↗</span></a>
          </div>
          <div className="process-steps">
            {steps.map((step) => (
              <article className="process-step" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.copy}</p></div>
                <span className="step-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-about section" id="about">
        <div className="site-container home-about-inner">
          <div className="about-brand" aria-hidden="true"><Logo /></div>
          <div className="home-about-copy">
            <p className="eyebrow"><span /> About Classic Service Point</p>
            <h2>A dependable local team for your home.</h2>
            <p>From the first conversation to the appliance check, we aim to make service feel clear, respectful, and easy to arrange.</p>
            <div className="about-highlights">
              <span>Careful diagnosis</span>
              <span>Clear next steps</span>
              <span>Respect for your home</span>
            </div>
          </div>
          <div className="home-about-contact">
            <span className="contact-kicker">Need help with an appliance?</span>
            <p>Start with a short message. We’ll take it from there.</p>
            <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer" className="button">Contact us <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="home-testimonials section" id="testimonials">
        <div className="site-container testimonial-home-layout">
          <div>
            <p className="eyebrow eyebrow-light"><span /> Testimonials</p>
            <h2>Every home has a story to tell.</h2>
            <p>We’re collecting real experiences from Classic Service Point customers. If we’ve helped with an appliance at your home, we’d love to hear from you.</p>
            <a className="button button-light" href={feedbackUrl}>Share your experience <span aria-hidden="true">↗</span></a>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      <ContactSection />
    </>
  );
}
