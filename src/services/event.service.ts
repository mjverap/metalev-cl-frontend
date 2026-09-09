import { EventStatus, EventType, type Event } from '../models';
import type { RecitalRequestDto, RecitalResponseDto, RecitalUpdateRequestDto } from './api.types';

export class EventService {
  private static readonly API_BASE_URL = 'http://localhost:8080/api/v1/recitals';

  private static parseDateOnly(value?: string): Date | undefined {
    if (!value) {
      return undefined;
    }

    const [year, month, day] = value.split('-').map(Number);
    if (!year || !month || !day) {
      return undefined;
    }

    return new Date(year, month - 1, day);
  }

  private static toDateOnlyString(date?: Date): string | undefined {
    if (!date || Number.isNaN(date.getTime())) {
      return undefined;
    }

    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private static mapDtoToEvent(dto: RecitalResponseDto): Event {
    return {
      id: String(dto.id),
      name: String(dto.name ?? 'Evento sin nombre'),
      venueId: Number(dto.venue?.id ?? 0),
      venue: String(dto.venue?.name ?? 'Recinto sin nombre'),
      startDate: EventService.parseDateOnly(dto.startDate) ?? new Date(),
      endDate: EventService.parseDateOnly(dto.endDate),
      minTicketPrice: Number(dto.minPrice ?? 0),
      maxTicketPrice: dto.maxPrice != null ? Number(dto.maxPrice) : undefined,
      bands: Array.isArray(dto.bands) ? dto.bands.map((band) => String(band)) : [],
      type: (Object.values(EventType) as string[]).includes(dto.type) ? (dto.type as EventType) : EventType.NATIONAL,
      status: (Object.values(EventStatus) as string[]).includes(dto.status) ? (dto.status as EventStatus) : EventStatus.UPCOMING,
      recitalLink: dto.recitalLink ? String(dto.recitalLink) : undefined,
    };
  }

  private static mapEventToCreateDto(event: Event): RecitalRequestDto {
    return {
      name: event.name,
      minPrice: event.minTicketPrice,
      maxPrice: event.maxTicketPrice,
      startDate: EventService.toDateOnlyString(event.startDate) ?? '',
      endDate: EventService.toDateOnlyString(event.endDate),
      venueId: event.venueId,
      bands: event.bands,
      type: event.type,
      status: event.status,
      recitalLink: event.recitalLink,
    };
  }

  private static mapEventToPatchDto(event: Partial<Event>): RecitalUpdateRequestDto {
    return {
      bands: event.bands,
      minPrice: event.minTicketPrice,
      maxPrice: event.maxTicketPrice,
      startDate: EventService.toDateOnlyString(event.startDate),
      endDate: EventService.toDateOnlyString(event.endDate),
      status: event.status,
      recitalLink: event.recitalLink,
    };
  }

  private static async parseRecitalsResponse(response: Response): Promise<RecitalResponseDto[]> {
    const rawData = await response.json();

    if (Array.isArray(rawData)) {
      return rawData as RecitalResponseDto[];
    }

    const candidateArray = (rawData as { data?: unknown; items?: unknown; recitals?: unknown }).data
      ?? (rawData as { data?: unknown; items?: unknown; recitals?: unknown }).items
      ?? (rawData as { data?: unknown; items?: unknown; recitals?: unknown }).recitals;

    if (Array.isArray(candidateArray)) {
      return candidateArray as RecitalResponseDto[];
    }

    throw new Error('Invalid data format: expected an array of recitals');
  }

  private static async request<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
    const response = await fetch(input, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
    });

    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return response.json() as Promise<T>;
  }

  static async getAllEvents(): Promise<Event[]> {
    try {
      const response = await fetch(EventService.API_BASE_URL);

      if (!response.ok) {
        throw new Error(`Failed to fetch recitals: ${response.statusText}`);
      }

      const dtoList = await EventService.parseRecitalsResponse(response);
      return dtoList.map((item) => EventService.mapDtoToEvent(item));
    } catch (error) {
      console.error('Error fetching events:', error);
      throw new Error('No se pudieron cargar los eventos. Intenta nuevamente.');
    }
  }

  static async createEvent(event: Event): Promise<Event> {
    try {
      const payload = EventService.mapEventToCreateDto(event);
      const dto = await EventService.request<RecitalResponseDto>(EventService.API_BASE_URL, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      return EventService.mapDtoToEvent(dto);
    } catch (error) {
      console.error('Error creating event:', error);
      throw new Error('No se pudo guardar el evento. Revisa los datos e intenta nuevamente.');
    }
  }

  static async getEventById(id: string): Promise<Event> {
    const dto = await EventService.request<RecitalResponseDto>(`${EventService.API_BASE_URL}/${id}`);
    return EventService.mapDtoToEvent(dto);
  }

  static async patchEvent(id: string, event: Partial<Event>): Promise<Event> {
    const payload = EventService.mapEventToPatchDto(event);
    const dto = await EventService.request<RecitalResponseDto>(`${EventService.API_BASE_URL}/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
    return EventService.mapDtoToEvent(dto);
  }

  static async deleteEvent(id: string): Promise<void> {
    await EventService.request<void>(`${EventService.API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
  }
}