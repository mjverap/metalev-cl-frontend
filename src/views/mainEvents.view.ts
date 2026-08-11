import { createEventCardElement } from '../components/EventCard/EventCard';
import { createLoadingConcertCards } from '../components/LoadingElements/LoadingConcertCards';
import { createNoEventsMessage } from '../components/NoEventsMessage/NoEventsMessage';
import { type Event } from '../models';
import { createErrorMessage } from '../components/ErrorMessage/ErrorMessage';
import { NewEventForm } from '../components/NewEventForm/NewEventForm';

export class MainEventsView {
  private eventsContainer: HTMLElement | null = null;
  private eventFormRoot: HTMLElement | null = null;
  private newEventForm: NewEventForm | null = null;

  constructor() {
    this.eventsContainer = document.getElementById('event-grid');
    this.initializeEventForm();
  }

  showLoadingState(): void {
    if (this.eventsContainer) {
      this.eventsContainer.replaceChildren(
        ...Array.from({length: 3 }, () => createLoadingConcertCards())
      );
    }
  }

  render(events: Event[]): void {
    if (!this.eventsContainer) {
      console.error('Containers not found in the DOM.');
      return;
    }
    // Renderizar conciertos
    const fragment = document.createDocumentFragment();
    events.forEach((event) => {
      try {
        const eventCard = createEventCardElement(event);
        fragment.appendChild(eventCard);
      } catch (error) {
        console.error('Error rendering event:', error);
      }
    });
    this.eventsContainer.replaceChildren(fragment);
  }

  showErrorMessage(message: string): void {
    if (this.eventsContainer) {
      this.eventsContainer.replaceChildren(createErrorMessage(message));
    }
  }

  showNoEventsMessage(): void {
    if (this.eventsContainer) {
      this.eventsContainer.replaceChildren(createNoEventsMessage());
    }
  }

  private initializeEventForm(): void {
    this.eventFormRoot = document.getElementById('event-form') ?? this.createEventFormRoot();
    this.newEventForm = this.eventFormRoot ? new NewEventForm(this.eventFormRoot, (event) => this.appendEvent(event)) : null;
    const openEventButton = document.getElementById('open-new-event-button');

    if (!this.eventFormRoot) {
      console.warn('No se pudo encontrar ni crear el contenedor #event-form. El modal no podrá abrirse.');
    }
    if (!openEventButton) {
      console.warn('No se encontró el botón Agregar Evento con id open-new-event-button.');
    }

    openEventButton?.addEventListener('click', () => {
      if (!this.newEventForm) {
        console.warn('NewEventForm no ha sido inicializado.');
        return;
      }
      this.newEventForm.show();
    });
  }

  private appendEvent(event: Event): void {
    if (!this.eventsContainer) {
      return;
    }
    try {
      const emptyState = this.eventsContainer.querySelector('.no-events-message');
      if (emptyState) {
        this.eventsContainer.replaceChildren();
      }

      const eventCard = createEventCardElement(event);
      this.eventsContainer.appendChild(eventCard);
    } catch (error) {
      console.error('Error agregando evento guardado a la UI:', error);
    }
  }

  private createEventFormRoot(): HTMLElement | null {
    const root = document.createElement('div');
    root.id = 'event-form';
    document.body.appendChild(root);
    return root;
  }
}
