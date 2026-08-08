import './index.css';
import './styles.scss';
import { type Event } from './models';
import { MainEventsView } from './views/mainEvents.view';

const appContainer = document.querySelector<HTMLElement>('#app');

const loadEvents = async (): Promise<Event[]> => {
  const response = await fetch('/data/events.json');
  const eventsData = (await response.json()) as Array<Omit<Event, 'startDate' | 'endDate'> & { startDate: string; endDate?: string }>;

  return eventsData.map((event) => ({
    ...event,
    startDate: new Date(event.startDate),
    endDate: event.endDate ? new Date(event.endDate) : undefined,
  }));
};

if (appContainer) {
  const view = new MainEventsView(appContainer);
  view.showLoadingState();

  void loadEvents().then((events) => {
    view.render(events);
  });
}
