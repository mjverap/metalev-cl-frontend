import { type Event } from '../models';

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

export const formatEventDateRange = (event: Event): string =>
  event.endDate ? `${formatDate(event.startDate)} — ${formatDate(event.endDate)}` : formatDate(event.startDate);

export const formatEventTicketPriceRange = (event: Event): string => {
  if (event.minTicketPrice == null && event.maxTicketPrice == null) {
    return 'A pedido';
  }

  const minLabel = event.minTicketPrice != null ? formatCurrency(event.minTicketPrice) : '';
  const maxLabel = event.maxTicketPrice != null ? ` — ${formatCurrency(event.maxTicketPrice)}` : '';

  return `${minLabel}${maxLabel}`.trim();
};

const formatDate = (date: Date): string => dateFormatter.format(date);
const formatCurrency = (value: number): string => currencyFormatter.format(value);
