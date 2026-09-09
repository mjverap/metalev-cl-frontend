export enum EventType {
    NATIONAL = 'NATIONAL',
    INTERNATIONAL = 'INTERNATIONAL',
    FESTIVAL = 'FESTIVAL',
}

export enum EventStatus {
    PAST = 'PAST',
    SOLD_OUT = 'SOLD_OUT',
    POSTPONED = 'POSTPONED',
    CANCELED = 'CANCELED',
    UPCOMING = 'UPCOMING',
}

export interface Event {
    id: string;
    name: string;
    startDate: Date;
    endDate?: Date;
    minTicketPrice: number;
    maxTicketPrice?: number;
    venueId: number;
    venue: string;
    bands: string[];
    type: EventType;
    status: EventStatus;
    recitalLink?: string;
}