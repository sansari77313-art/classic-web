import Link from "next/link";
import Logo from "@/components/Logo";
import { business } from "@/data/business";
import { navigation } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-main">
        <div className="footer-brand">
          <Link href="/#home" className="brand-link"><Logo /></Link>
          <p>Thoughtful home appliance repair, with service centered on your home and your time.</p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <nav aria-label="Footer navigation">
            {navigation.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        </div>
        <div className="footer-column footer-contact">
          <h2>Get in touch</h2>
          <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <a href={business.mapUrl} target="_blank" rel="noreferrer">{business.location} <span aria-hidden="true">↗</span></a>
          <a className="footer-contact-cta" href={business.whatsappUrl} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="site-container footer-bottom">
        <span>© {new Date().getFullYear()} Classic Service Point</span>
        <span>Appliance care for everyday homes.</span>
      </div>
    </footer>
  );
}
