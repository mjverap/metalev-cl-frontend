import { type Event } from "../../models";
import { formatEventDateRange } from "../../utils/eventFormatting";
import { formatEventTicketPriceRange } from "../../utils/eventFormatting";

const STATUS_LABELS: Record<string, string> = {
  UPCOMING: 'Proximo',
  PAST: 'Pasado',
  SOLD_OUT: 'Sold out',
  POSTPONED: 'Postergado',
  CANCELED: 'Cancelado',
};

export function renderBandBadges(bands: string[]): string {
        return bands.map((band) => `<span class="event-band-badge">${band}</span>`).join('');
    }

export function createEventHTML(currentEvent: Event): string {
  if(!currentEvent) {
      //TODO cambiar
      console.error('Event object is undefined or null.');
      return '';
  }
  const formattedDateRange = formatEventDateRange(currentEvent);
  const formattedTicketPriceRange = formatEventTicketPriceRange(currentEvent);

  const name = currentEvent.name || 'Nombre del evento no disponible';
  const venue = currentEvent.venue || 'Lugar no disponible';
  const bands = currentEvent.bands && currentEvent.bands.length > 0 ? renderBandBadges(currentEvent.bands) : 'Bandas no disponibles';
  const eventType = currentEvent.type || 'Tipo de evento no disponible';
  const eventStatus = STATUS_LABELS[currentEvent.status] ?? currentEvent.status;
  const recitalLink = currentEvent.recitalLink
    ? `<a class="event-recital-link" href="${currentEvent.recitalLink}" target="_blank" rel="noopener noreferrer">Ver recital</a>`
    : '';

  return `
    <div class="event-card">
      <div class="event-card-header">
        <p class="event-card-type">${eventType}</p>
        <span class="event-card-venue">${venue}</span>
      </div>

      <p class="event-card-status">Estado: ${eventStatus}</p>

      <h2 class="event-card-title">${name}</h2>

      <div class="event-card-details">
        <div>
          <p class="event-detail-label">Fechas</p>
          <p>${formattedDateRange}</p>
        </div>
        <div>
          <p class="event-detail-label">Entradas</p>
          <p>${formattedTicketPriceRange}</p>
        </div>
      </div>

      <div class="event-band-list">
        ${bands}
      </div>

      ${recitalLink}
    </div>
  `;
}

export function createEventCardElement(currentEvent: Event): HTMLElement {
    try {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = createEventHTML(currentEvent).trim();
        const element = tempDiv.firstChild as HTMLElement | null;

        if(!element) {
            throw new Error('Failed to create event card element.');
        }
        return element;
    } catch (error) {
      let concertId = 'unknown';
      try {
        concertId = currentEvent?.id || 'unknown';
      } catch (error) {
        console.error('Error accessing currentEvent.id:', error);
      }
      console.error(`Error creating event card for concert ID ${concertId}:`, error);
      const fallbackElement = document.createElement('div');
      fallbackElement.textContent = 'Error al cargar el evento.';
      return fallbackElement;
    }
}