export interface VenueResponseDto {
  id: number;
  name: string;
  street: string;
  cityId: number;
  city: string;
  region: string;
}

export interface RecitalResponseDto {
  id: number;
  name: string;
  minPrice: number;
  maxPrice?: number;
  startDate: string;
  endDate?: string;
  venue: VenueResponseDto;
  bands: string[];
  type: 'NATIONAL' | 'INTERNATIONAL' | 'FESTIVAL';
  status: 'PAST' | 'SOLD_OUT' | 'POSTPONED' | 'CANCELED' | 'UPCOMING';
  recitalLink?: string;
}

export interface RecitalRequestDto {
  name: string;
  minPrice: number;
  maxPrice?: number;
  startDate: string;
  endDate?: string;
  venueId: number;
  bands: string[];
  type?: 'NATIONAL' | 'INTERNATIONAL' | 'FESTIVAL';
  status?: 'PAST' | 'SOLD_OUT' | 'POSTPONED' | 'CANCELED' | 'UPCOMING';
  recitalLink?: string;
}

export interface RecitalUpdateRequestDto {
  bands?: string[];
  minPrice?: number;
  maxPrice?: number;
  startDate?: string;
  endDate?: string;
  status?: 'PAST' | 'SOLD_OUT' | 'POSTPONED' | 'CANCELED' | 'UPCOMING';
  recitalLink?: string;
}
