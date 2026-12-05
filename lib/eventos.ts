import eventosManuales from "../data/eventos.json";

/**
 * Fuente única de los eventos de la web.
 *
 * Hoy: carga manual en data/eventos.json (la editan los agentes, ver data/README.md).
 * Mañana: la API pública de TicketPro. Los campos usan los mismos nombres que esa API
 * (PublicEvent), así que el cambio es solo dentro de getEventos().
 */
export interface Evento {
  id: string;
  title: string;
  eventDateStart: string; // AAAA-MM-DD
  eventTimeStart: string; // HH:MM (ingreso)
  locationName: string;
  location?: string;
  ticketUrl: string;
  show?: "radio-aspen" | "beatles";
  imageSrc?: string;
  soldOut?: boolean;
}

const TZ = "America/Argentina/Buenos_Aires";

function hoyEnBuenosAires(): string {
  // en-CA formatea como AAAA-MM-DD
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());
}

export async function getEventos(): Promise<Evento[]> {
  return eventosManuales as Evento[];
}

export async function getProximosEventos(): Promise<Evento[]> {
  const hoy = hoyEnBuenosAires();
  const eventos = await getEventos();
  return eventos
    .filter((e) => e.eventDateStart >= hoy)
    .sort((a, b) =>
      (a.eventDateStart + a.eventTimeStart).localeCompare(b.eventDateStart + b.eventTimeStart),
    );
}

function fechaLocal(e: Evento): Date {
  // Mediodía UTC para que el día no cambie por la zona horaria al formatear
  return new Date(`${e.eventDateStart}T12:00:00Z`);
}

export function partesFecha(e: Evento) {
  const d = fechaLocal(e);
  const f = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("es-AR", { timeZone: "UTC", ...o }).format(d).replace(/\./g, "");
  return { dia: f({ weekday: "short" }), numero: f({ day: "numeric" }), mes: f({ month: "short" }) };
}

export function nombreShow(e: Evento): string {
  return e.show === "beatles" ? "Show tributo a The Beatles" : "Tributo a los clásicos de Radio Aspen";
}

/** Datos estructurados (schema.org MusicEvent) para Google. */
export function eventoJsonLd(e: Evento) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: e.title,
    startDate: `${e.eventDateStart}T${e.eventTimeStart}:00-03:00`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: e.locationName,
      address: e.location ?? e.locationName,
    },
    performer: { "@type": "MusicGroup", name: "The Aspen Sound" },
    offers: {
      "@type": "Offer",
      url: e.ticketUrl,
      availability: e.soldOut ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
    },
  };
}
