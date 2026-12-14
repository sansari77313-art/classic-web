import Image from "next/image";

export default function Logo() {
  return (
    <span className="brand-lockup">
      <Image
        className="brand-logo-image"
        src="/images/classic-appliance-service-logo-transparent.png"
        alt="Classic Service Point"
        width={2170}
        height={725}
      />
    </span>
  );
}
