const phone = "9754388944";

export const getWhatsAppUrl = (message: string) =>
  `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;

export const business = {
  name: "Classic Service Point",
  email: "sansari77313@gmail.com",
  phone,
  phoneDisplay: "97543 88944",
  whatsappUrl: getWhatsAppUrl("Hello, I need appliance service in Indore."),
  location: "Indore, Madhya Pradesh",
  mapUrl:
    "https://www.google.com/maps/place/22%C2%B043'08.5%22N+75%C2%B054'21.1%22E/@22.7190285,75.903286,17z/data=!3m1!4b1!4m4!3m3!8m2!3d22.7190285!4d75.9058609?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  mapEmbedUrl: "https://www.google.com/maps?q=22.7190285,75.9058609&output=embed",
};
