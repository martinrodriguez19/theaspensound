import Link from "next/link";
import { getProximosEventos, partesFecha, nombreShow, eventoJsonLd } from "../lib/eventos";

interface Props {
  /** Cantidad máxima a mostrar (sin límite si no se pasa). */
  limite?: number;
  /** Mostrar el link "Ver todas las fechas". */
  verTodas?: boolean;
}

export default async function ProximosEventos({ limite, verTodas = false }: Props) {
  const todos = await getProximosEventos();
  const eventos = limite ? todos.slice(0, limite) : todos;

  return (
    <section id="shows" className="py-20" style={{ backgroundColor: "#0a0a0a" }}>
      <div className="container-custom">
        <h2 className="headline-text text-center mb-4">PRÓXIMOS SHOWS</h2>
        <p className="text-center text-xl mb-12 text-gray-400">
          Banda completa en vivo: los clásicos de los 70s, 80s y 90s para cantar y bailar
        </p>

        {eventos.length === 0 ? (
          <div className="text-center text-gray-300 space-y-6">
            <p className="text-lg">Estamos confirmando las próximas fechas. Seguinos en Instagram para enterarte primero.</p>
            <Link href="https://instagram.com/theaspensound" className="btn-secondary">
              @THEASPENSOUND
            </Link>
          </div>
        ) : (
          <ul className="max-w-4xl mx-auto space-y-4">
            {eventos.map((e) => {
              const f = partesFecha(e);
              return (
                <li
                  key={e.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-4 p-6"
                  style={{ backgroundColor: "#000000", border: "1px solid #374151" }}
                >
                  <div className="flex sm:flex-col items-baseline sm:items-center gap-2 sm:gap-0 sm:w-20 text-center uppercase">
                    <span className="text-sm text-gray-400">{f.dia}</span>
                    <span className="text-3xl font-bold">{f.numero}</span>
                    <span className="text-sm text-gray-400">{f.mes}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{e.locationName}</h3>
                    <p className="text-gray-400">
                      {nombreShow(e)}
                      {e.location ? ` · ${e.location}` : ""} · Ingreso {e.eventTimeStart} hs
                    </p>
                  </div>
                  {e.soldOut ? (
                    <span className="text-sm uppercase tracking-wider text-gray-500">Agotado</span>
                  ) : (
                    <Link href={e.ticketUrl} className="btn-primary text-center">
                      RESERVAR
                    </Link>
                  )}
                  <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(eventoJsonLd(e)) }}
                  />
                </li>
              );
            })}
          </ul>
        )}

        {verTodas && todos.length > eventos.length && (
          <div className="text-center mt-10">
            <Link href="/eventos" className="btn-secondary">
              VER TODAS LAS FECHAS
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
