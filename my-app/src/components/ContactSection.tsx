"use client";

import type { FormEvent } from "react";
import { business, getWhatsAppUrl } from "@/data/business";

export default function ContactSection() {
  const handleRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const details = new FormData(event.currentTarget);
    const field = (name: string) => String(details.get(name) ?? "").trim();
    const appliance = field("Appliance");
    const message = [
      `Hello Classic Service Point, I would like to enquire about ${appliance} service in Indore.`,
      `Name: ${field("Name")}`,
      `Contact number: ${field("Phone")}`,
      `Appliance: ${appliance}`,
      `Issue: ${field("Issue") || "Not specified"}`,
    ].join("\n");

    window.location.assign(getWhatsAppUrl(message));
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="site-container contact-layout">
        <div className="contact-details">
          <p className="eyebrow"><span /> Contact us</p>
          <h2>Tell us what needs a repair.</h2>
          <p className="contact-intro">Call us or send your appliance details on WhatsApp. We serve homes in Indore.</p>
          <a className="contact-detail-card" href={`tel:${business.phone}`}>
            <span className="contact-detail-icon" aria-hidden="true">☎</span>
            <span><small>Call us</small><strong>{business.phoneDisplay}</strong></span>
            <span className="contact-detail-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="contact-detail-card" href={business.whatsappUrl} target="_blank" rel="noopener noreferrer">
            <span className="contact-detail-icon whatsapp-detail-icon" aria-hidden="true">WA</span>
            <span><small>WhatsApp enquiry</small><strong>{business.phoneDisplay}</strong></span>
            <span className="contact-detail-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="contact-detail-card" href={`mailto:${business.email}`}>
            <span className="contact-detail-icon" aria-hidden="true">@</span>
            <span><small>Email</small><strong>{business.email}</strong></span>
            <span className="contact-detail-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="contact-detail-card" href={business.mapUrl} target="_blank" rel="noreferrer">
            <span className="contact-detail-icon pin-icon" aria-hidden="true">⌖</span>
            <span><small>Location</small><strong>{business.location}</strong></span>
            <span className="contact-detail-arrow" aria-hidden="true">↗</span>
          </a>
          <div className="map-card">
            <iframe
              title="Map showing Classic Service Point location in Indore"
              src={business.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={business.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="request-card" id="service-request">
          <div className="request-card-heading">
            <span className="request-card-kicker">Service request</span>
            <h3>How can we help?</h3>
            <p>Complete the details below. This opens WhatsApp with your enquiry ready to send.</p>
          </div>
          <form className="request-form" onSubmit={handleRequest}>
            <label htmlFor="request-name">Your name</label>
            <input id="request-name" name="Name" type="text" autoComplete="name" required placeholder="Enter your name" />
            <label htmlFor="request-phone">Contact number</label>
            <input id="request-phone" name="Phone" type="tel" autoComplete="tel" required placeholder="Enter your phone number" />
            <label htmlFor="request-service">Appliance</label>
            <select id="request-service" name="Appliance" defaultValue="" required>
              <option value="" disabled>Select an appliance</option>
              <option>LED TV</option>
              <option>Washing machine</option>
              <option>Air conditioner</option>
              <option>Microwave</option>
              <option>Refrigerator</option>
              <option>Other / not sure</option>
            </select>
            <label htmlFor="request-message">What’s happening?</label>
            <textarea id="request-message" name="Issue" rows={4} placeholder="Describe the issue briefly" />
            <button className="button request-submit" type="submit">Continue to WhatsApp <span aria-hidden="true">↗</span></button>
            <p className="form-note">Prefer to talk? <a href={`tel:${business.phone}`}>Call {business.phoneDisplay}</a></p>
          </form>
        </div>
      </div>
    </section>
  );
}
