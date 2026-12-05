# Eventos cargados a mano

Mientras la web no esté conectada a TicketPro, los próximos shows salen de `eventos.json`.
Lo editan los agentes (AS Productor de Eventos / AS Web Dev) en una rama, con preview de Vercel y OK del Jefe antes de pasar a `main`.

Cada evento es un objeto con estos campos (mismos nombres que la API pública de TicketPro, para que el cambio a la conexión real sea directo):

| Campo | Obligatorio | Ejemplo | Notas |
|---|---|---|---|
| `id` | sí | `"2026-12-19-hard-rock-puerto-madero"` | Único. Fecha + sede |
| `title` | sí | `"The Aspen Sound · Tributo a los clásicos de Radio Aspen"` | Como figura en TicketPro |
| `eventDateStart` | sí | `"2026-12-19"` | Formato `AAAA-MM-DD` |
| `eventTimeStart` | sí | `"21:00"` | Hora de ingreso, `HH:MM` |
| `locationName` | sí | `"Hard Rock Café Puerto Madero"` | Nombre de la sede |
| `location` | no | `"Puerto Madero, CABA"` | Zona / dirección corta |
| `ticketUrl` | sí | `"https://e-ticketpro.com/event/..."` | Link de reservas de TicketPro (o link de promotor con nombre neutro) |
| `show` | no | `"radio-aspen"` o `"beatles"` | Tipo de show (default `radio-aspen`) |
| `imageSrc` | no | `"/images/eventos/2026-12-19.jpg"` | Flyer o foto. Si falta, se usa una foto de la banda |
| `soldOut` | no | `true` | Muestra "Agotado" y saca el botón |

Ejemplo:

```json
[
  {
    "id": "2026-12-19-hard-rock-puerto-madero",
    "title": "The Aspen Sound · Tributo a los clásicos de Radio Aspen",
    "eventDateStart": "2026-12-19",
    "eventTimeStart": "21:00",
    "locationName": "Hard Rock Café Puerto Madero",
    "location": "Puerto Madero, CABA",
    "ticketUrl": "https://e-ticketpro.com/event/XXXXXXXX",
    "show": "radio-aspen"
  }
]
```

Reglas:
- Las fechas pasadas se ocultan solas (hora de Buenos Aires); no hace falta borrarlas el mismo día.
- No se publican precios en la web (el precio exacto está en TicketPro).
- Nunca datos de Nico Furman.
- Cuando la web se conecte a TicketPro, solo cambia `lib/eventos.ts` (función `getEventos`): los componentes no se tocan.
