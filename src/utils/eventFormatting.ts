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

const isValidDate = (date?: Date): date is Date => date instanceof Date && !Number.isNaN(date.getTime());

export const formatEventDateRange = (event: Event): string => {
  if (!isValidDate(event.startDate)) {
    return 'Fecha no disponible';
  }

  if (!isValidDate(event.endDate)) {
    return formatDate(event.startDate);
  }

  const startDateString = event.startDate.toDateString();
  const endDateString = event.endDate.toDateString();

  if (startDateString === endDateString) {
    return formatDate(event.startDate);
  }

  return `${formatDate(event.startDate)} — ${formatDate(event.endDate)}`;
};

export const formatEventTicketPriceRange = (event: Event): string => {
  if (event.minTicketPrice == null || Number.isNaN(event.minTicketPrice)) {
    return 'Precio no disponible';
  }

  if (event.minTicketPrice === 0) {
    return 'Gratis';
  }

  const minLabel = formatCurrency(event.minTicketPrice);
  const hasMax = event.maxTicketPrice != null && !Number.isNaN(event.maxTicketPrice);

  if (!hasMax || event.maxTicketPrice === event.minTicketPrice) {
    return minLabel;
  }

  if (event.maxTicketPrice == null || Number.isNaN(event.maxTicketPrice)) {
    return minLabel;
  }

  return `${minLabel} — ${formatCurrency(event.maxTicketPrice)}`;
};

const formatDate = (date: Date): string => dateFormatter.format(date);
const formatCurrency = (value: number): string => currencyFormatter.format(value);
