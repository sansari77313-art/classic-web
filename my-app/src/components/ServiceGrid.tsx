import Image from "next/image";
import { services } from "@/data/services";
import { getWhatsAppUrl } from "@/data/business";
import ServiceIcon from "@/components/ServiceIcon";

export default function ServiceGrid() {
  return (
    <div className="service-grid">
      {services.map((service, index) => (
        <article className="service-card" key={service.title}>
          <div className="service-card-image">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(max-width: 480px) 100vw, (max-width: 760px) 50vw, 33vw"
            />
          </div>
          <div className="service-card-body">
            <div className="service-card-top">
              <ServiceIcon type={service.icon} />
              <span className="service-index">0{index + 1}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a
              href={getWhatsAppUrl(`Hello, I would like to enquire about ${service.title} in Indore.`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${service.title} on WhatsApp`}
            >
              Enquire on WhatsApp <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
