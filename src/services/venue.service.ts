import type { VenueResponseDto } from './api.types';

export type VenueOption = {
  id: number;
  name: string;
  city: string;
  region: string;
};

export class VenueService {
  private static readonly API_BASE_URL = 'http://localhost:8080/api/v1/venues';

  private static toQueryString(params: { region?: string; city?: string }): string {
    const query = new URLSearchParams();

    if (params.region) {
      query.set('region', params.region);
    }

    if (params.city) {
      query.set('city', params.city);
    }

    const queryString = query.toString();
    return queryString ? `?${queryString}` : '';
  }

  static async getVenues(filters: { region?: string; city?: string } = {}): Promise<VenueOption[]> {
    const queryString = VenueService.toQueryString(filters);
    const response = await fetch(`${VenueService.API_BASE_URL}${queryString}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch venues: ${response.statusText}`);
    }

    const rawData = await response.json();
    const venues = Array.isArray(rawData)
      ? rawData
      : ((rawData as { data?: unknown; items?: unknown; venues?: unknown }).data
        ?? (rawData as { data?: unknown; items?: unknown; venues?: unknown }).items
        ?? (rawData as { data?: unknown; items?: unknown; venues?: unknown }).venues);

    if (!Array.isArray(venues)) {
      throw new Error('Invalid data format: expected an array of venues');
    }

    return (venues as VenueResponseDto[]).map((venue) => ({
      id: Number(venue.id),
      name: String(venue.name ?? 'Recinto sin nombre'),
      city: String(venue.city ?? ''),
      region: String(venue.region ?? ''),
    }));
  }
}
