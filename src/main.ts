import './index.css';
import './styles.scss';
import { type Event } from './models';
import eventsData from './events.json';

const appContainer = document.querySelector<HTMLElement>('#app');

const eventsList: Event[] = (eventsData as Array<Omit<Event, 'startDate' | 'endDate'> & { startDate: string; endDate?: string }>).map((event) => ({
  ...event,
  startDate: new Date(event.startDate),
  endDate: event.endDate ? new Date(event.endDate) : undefined,
}));

const dateFormatter = new Intl.DateTimeFormat('es-CL', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

const currencyFormatter = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0,
});

const formatDate = (date: Date): string => dateFormatter.format(date);
const formatCurrency = (value: number): string => currencyFormatter.format(value);

const getEventDateRange = (event: Event): string =>
  event.endDate ? `${formatDate(event.startDate)} — ${formatDate(event.endDate)}` : formatDate(event.startDate);

const getTicketPriceRange = (event: Event): string => {
  if (event.minTicketPrice == null && event.maxTicketPrice == null) {
    return 'A pedido';
  }

  const minLabel = event.minTicketPrice != null ? formatCurrency(event.minTicketPrice) : '';
  const maxLabel = event.maxTicketPrice != null ? ` — ${formatCurrency(event.maxTicketPrice)}` : '';

  return `${minLabel}${maxLabel}`.trim();
};

const renderBandBadges = (bands: string[]): string =>
  bands
    .map((band) => `<span class="event-band-badge">${band}</span>`)
    .join('');

const createEventCard = (event: Event): HTMLElement => {
  const card = document.createElement('article');
  card.className = 'event-card';
  card.innerHTML = `
    <div>
      <div class="event-card-header">
        <p class="event-card-type">${event.type}</p>
        <span class="event-card-venue">${event.venue}</span>
      </div>

      <h2 class="event-card-title">${event.name}</h2>

      <div class="event-card-details">
        <div>
          <p class="event-detail-label">Fechas</p>
          <p>${getEventDateRange(event)}</p>
        </div>
        <div>
          <p class="event-detail-label">Entradas</p>
          <p>${getTicketPriceRange(event)}</p>
        </div>
      </div>

      <div class="event-band-list">
        ${renderBandBadges(event.bands)}
      </div>
    </div>
  `;

  return card;
};

const createHeader = (): HTMLElement => {
  const header = document.createElement('header');
  header.className = 'event-header';
  header.innerHTML = `
    <p class="event-eyebrow">Invocación gótica / circuito nocturno</p>
    <h1 class="event-title">Próximos eventos de metal</h1>
    <p class="event-subtitle">
      Una procesión de color rojo sangre, salones medievales y escenas llenas de furia.
    </p>
  `;

  return header;
};

const createEventsGrid = (events: Event[]): HTMLElement => {
  const section = document.createElement('section');
  section.className = 'event-grid';

  events.forEach((event) => section.appendChild(createEventCard(event)));
  return section;
};

const renderApp = (container: HTMLElement, events: Event[]): void => {
  const appWrapper = document.createElement('div');
  appWrapper.className = 'event-shell';

  const main = document.createElement('main');
  main.className = 'event-main';

  main.append(createHeader(), createEventsGrid(events));
  appWrapper.append(main);
  container.append(appWrapper);
};

if (appContainer) {
  renderApp(appContainer, eventsList);
}
