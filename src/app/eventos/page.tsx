import type { Metadata } from "next";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ProximosEventos from "../../../components/ProximosEventos";

// Regenera cada hora para que las fechas pasadas se oculten solas
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Próximos shows | The Aspen Sound",
  description:
    "Fechas de The Aspen Sound en vivo: tributo a los clásicos de Radio Aspen y show tributo a The Beatles. Reservá tu entrada.",
  alternates: { canonical: "/eventos" },
};

export default function EventosPage() {
  return (
    <>
      <Navbar />
      <main className="mt-16">
        <ProximosEventos />
      </main>
      <Footer />
    </>
  );
}
