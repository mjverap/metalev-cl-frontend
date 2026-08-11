import './styles/index.css';
import './styles/styles.scss';
import { MainEventsView } from './views/mainEvents.view';
import { EventService } from './services/event.service';

async function bootstrap(): Promise<void> {
  const view = new MainEventsView();

  try {
    view.showLoadingState();

    const events = await EventService.getAllEvents();

    if(events.length === 0) {
      view.showNoEventsMessage(); // Implement this method to show a message when there are no events
      console.warn('No events found.');
      return;
    }

    view.render(events);
    
  } catch (error) {
    console.error('Error fetching events:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred while fetching events.';
    //view.showErrorMessage(errorMessage); // Implement this method to show an error message in the UI
  }
}

await bootstrap();