import { createEventCardElement } from '../components/EventCard/EventCard';
import { createLoadingConcertCards } from '../components/LoadingElements/LoadingConcertCards';
import { type Event } from '../models';
import { NewEventForm } from '../components/NewEventForm/NewEventForm';

export class MainEventsView {
  private headerContainer: HTMLElement | null = null;
  private eventsContainer: HTMLElement | null = null;
  private eventFormRoot: HTMLElement | null = null;
  private newEventForm: NewEventForm | null = null;

  constructor() {
    this.headerContainer = document.getElementById('event-header');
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

  //Opcional por ser estáticos
  /*
  renderNavbar(): HTMLElement {
    const navbar = document.createElement('nav');
    navbar.className = 'fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#111111] px-4 py-3 sm:px-6 lg:px-8';
    navbar.innerHTML = `
      <div class="mx-auto flex max-w-7xl items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="flex h-9 w-9 items-center justify-center rounded-full bg-red-700 text-sm font-bold text-white">
            M
          </div>
          <span class="text-sm font-semibold uppercase tracking-[0.25em] text-gray-200">
            Metal Events
          </span>
        </div>

        <button
          type="button"
          class="rounded-md border border-red-700 bg-red-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-800"
        >
          Agregar Evento
        </button>
      </div>
    `;
    return navbar;
  }
  */

  //Opcional por ser estáticos
  /*
  renderTitleBanner(): void {
    if (!this.headerContainer) {
      return;
    }

    this.headerContainer.innerHTML = `
      <div class="mt-2">
        <p class="event-eyebrow">Invocación gótica / circuito nocturno</p>
        <h1 class="event-title">Próximos eventos de metal</h1>
        <p class="event-subtitle">
          Descubre los eventos de metal más esperados en tu ciudad. Desde conciertos hasta festivales, mantente al tanto de las fechas y lugares para no perderte la acción. ¡Prepárate para vivir la experiencia del metal en vivo!
        </p>
      </div>
  `;
  }*/

  showNoEventsMessage(): void {
    if (this.eventsContainer) {
      this.eventsContainer.replaceChildren();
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