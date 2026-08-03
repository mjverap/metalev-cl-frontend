export enum EventType {
    NATIONAL = 'NATIONAL',
    INTERNATIONAL = 'INTERNATIONAL',
    FESTIVAL = 'FESTIVAL',
}

export interface Event {
    id: string;
    name: string;
    startDate: Date;
    endDate?: Date;
    minTicketPrice?: number;
    maxTicketPrice?: number;
    venue: string;
    bands: string[];
    type: EventType;
}