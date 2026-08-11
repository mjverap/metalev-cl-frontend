import { EventType, type Event } from "../models";

export class EventService {
  private static readonly API_BASE_URL = 'http://localhost:3000/api/v1/events';

  static async getAllEvents(): Promise<Event[]> {
    try {
      const response = await fetch(EventService.API_BASE_URL);

      if (!response.ok) {
        throw new Error(`Failed to fetch events: ${response.statusText}`);
      }

      const rawData = await response.json();
      console.log('Raw event data:', rawData);

      if (!Array.isArray(rawData)) {
        throw new Error('Invalid data format: expected an array of events');
      }

      return rawData.map((item: any): Event => {
        return {
          id: String(item.id),
          name: String(item.name || 'Evento sin nombre'),
          venue: String(item.venue || 'Recinto sin nombre'),
          startDate: item.startDate ? new Date(item.startDate) : new Date(),
          endDate: item.endDate ? new Date(item.endDate) : undefined,
          minTicketPrice: item.minTicketPrice != null ? Number(item.minTicketPrice) : 0,
          maxTicketPrice: item.maxTicketPrice != null && item.maxTicketPrice !== '' ? Number(item.maxTicketPrice) : undefined,
          bands: Array.isArray(item.bands) ? item.bands.map((band: any) => String(band)) : [],
          type: (Object.values(EventType) as string[]).includes(item.type) ? (item.type as EventType) : EventType.NATIONAL,
        };
      });
    } catch (error) {
      console.error('Error fetching events:', error);
      throw new Error('No se pudieron cargar los eventos. Intenta nuevamente.');
    }
  }
}