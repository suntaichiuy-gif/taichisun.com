/**
 * Datos de contacto de la escuela, en un solo lugar (pie de página, Contacto, Clases y traducciones).
 * Si cambia el horario, la dirección o una red social, se cambia acá.
 */
import { UI, type Locale } from "@/i18n";

export const WHATSAPP_NUMERO = "+59892781471";
export const whatsappLink = (locale: Locale = "es") =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(UI.whatsappText[locale])}`;

const DIAS = {
  martes: { es: "Martes", pt: "Terça-feira", fr: "Mardi", en: "Tuesday" },
  jueves: { es: "Jueves", pt: "Quinta-feira", fr: "Jeudi", en: "Thursday" },
} as const;
export const horario = (locale: Locale = "es") => [
  { dia: DIAS.martes[locale], hora: "18:00 - 19:15 hs" },
  { dia: DIAS.jueves[locale], hora: "18:00 - 19:15 hs" },
];

export const DIRECCION = { calle: "Francisco Araúcho 1186", ciudad: "11300 Montevideo, Uruguay" };
export const MAPA_EMBED =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3271.942199728451!2d-56.1621!3d-34.9079!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959f81a64eb90071%3A0x9d3cbd8467faaa44!2sFrancisco%20Ara%C3%BAcho%201186%2C%2011300%20Montevideo%2C%20Departamento%20de%20Montevideo!5e0!3m2!1ses!2suy!4v1735508632852!5m2!1ses!2suy";
export const MAPA_LINK =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Francisco Araúcho 1186, Montevideo, Uruguay");

export const REDES = [
  { nombre: "YouTube", href: "https://www.youtube.com/@jorge60304", icono: "fa-brands fa-youtube" },
  { nombre: "Facebook", href: "https://www.facebook.com/profile.php?id=61555820975594&mibextid=ZbWKwL", icono: "fa-brands fa-facebook" },
  { nombre: "Instagram", href: "https://www.instagram.com/suntaichisudamerica/", icono: "fa-brands fa-instagram" },
];

export const TEXTOS = {
  horario: { es: "Horario de Clases", pt: "Horário das aulas", fr: "Horaires des cours", en: "Class schedule" },
  ubicacion: { es: "Ubicación", pt: "Localização", fr: "Adresse", en: "Location" },
  contacto: { es: "Contacto y redes", pt: "Contato e redes", fr: "Contact et réseaux", en: "Contact & social media" },
  comoLlegar: { es: "Cómo llegar", pt: "Como chegar", fr: "Itinéraire", en: "Get directions" },
  mapa: { es: "Mapa de la ubicación de la escuela", pt: "Mapa da localização da escola", fr: "Plan d'accès à l'école", en: "Map of the school's location" },
  derechos: { es: "Todos los derechos reservados.", pt: "Todos os direitos reservados.", fr: "Tous droits réservés.", en: "All rights reserved." },
  credito: { es: "Diseñado y desarrollado por", pt: "Design e desenvolvimento:", fr: "Conception et développement :", en: "Designed and developed by" },
} as const;

/** Bajada de la portada (sobre la foto). Es la frase de «Quiénes somos» y de sus traducciones aprobadas:
 *  la escuela se presenta por lo que la distingue a nivel internacional, no por la ciudad. */
export const BAJADA_PORTADA = {
  es: "Primera filial fuera de China de la Asociación de Artes Marciales de Sun Lutang de Dingxing",
  pt: "Primeira filial fora da China da Associação de Artes Marciais Sun Lutang de Dingxing",
  fr: "Première filiale hors de Chine de l'Association des arts martiaux Sun Lutang de Dingxing",
  en: "First branch outside China of the Dingxing Sun Lutang Martial Arts Association",
} as const;
