import { EventService } from '../../services/event.service';
import { VenueService, type VenueOption } from '../../services/venue.service';
import { type Event, EventStatus, EventType } from '../../models';

type EventFormRawValues = {
  name: string;
  venueId: string;
  venueName: string;
  type: EventType;
  status: EventStatus;
  recitalLink: string;
  startDate: string;
  endDate: string;
  minTicketPrice: string;
  maxTicketPrice: string;
  bands: string[];
};

type ValidationErrors = Partial<Record<keyof EventFormRawValues, string>>;

type NewEventFormSaveCallback = (event: Event) => void | Promise<void>;

export class NewEventForm {
  private readonly root: HTMLElement;
  private readonly overlay: HTMLElement;
  private readonly onSave: NewEventFormSaveCallback;
  private venues: VenueOption[] = [];
  private loadingVenues = false;

  constructor(root: HTMLElement, onSave: NewEventFormSaveCallback) {
    this.root = root;
    this.onSave = onSave;
    this.overlay = this.createOverlay();
    this.root.appendChild(this.overlay);
    this.attachListeners();
  }

  show(): void {
    this.overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    void this.ensureVenuesLoaded();
  }

  hide(): void {
    this.overlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  private createOverlay(): HTMLElement {
    const overlay = document.createElement('div');
    overlay.className = 'new-event-overlay hidden';
    overlay.innerHTML = `
      <div class="new-event-card" role="dialog" aria-modal="true" aria-labelledby="new-event-title">
        <div class="new-event-header">
          <div>
            <h2 id="new-event-title" class="new-event-title">Agregar nuevo evento</h2>
            <p class="text-sm text-gray-400">Llena los datos del concierto y presiona Guardar.</p>
          </div>
          <button type="button" class="new-event-close" aria-label="Cerrar formulario">×</button>
        </div>

        <div class="new-event-body">
          <form class="new-event-form" novalidate>
            <div class="new-event-field">
              <label class="new-event-label" for="event-name">Nombre del evento</label>
              <input id="event-name" name="name" class="new-event-input" type="text" placeholder="Ej. Ritual Infernal" />
              <span class="new-event-error" data-error-for="name"></span>
            </div>

            <div class="new-event-row">
              <div class="new-event-field new-event-field-half">
                <label class="new-event-label" for="event-venue-id">Venue</label>
                <select id="event-venue-id" name="venueId" class="new-event-select">
                  <option value="">Cargando venues...</option>
                </select>
                <span class="new-event-error" data-error-for="venueId"></span>
              </div>

              <div class="new-event-field new-event-field-half">
                <label class="new-event-label" for="event-type">Tipo de evento</label>
                <select id="event-type" name="type" class="new-event-select">
                  <option value="NATIONAL">Nacional</option>
                  <option value="INTERNATIONAL">Internacional</option>
                  <option value="FESTIVAL">Festival</option>
                </select>
                <span class="new-event-error" data-error-for="type"></span>
              </div>
            </div>

            <div class="new-event-row">
              <div class="new-event-field new-event-field-half">
                <label class="new-event-label" for="event-status">Estado</label>
                <select id="event-status" name="status" class="new-event-select">
                  <option value="UPCOMING">Próximo</option>
                  <option value="PAST">Pasado</option>
                  <option value="SOLD_OUT">Sold out</option>
                  <option value="POSTPONED">Postergado</option>
                  <option value="CANCELED">Cancelado</option>
                </select>
                <span class="new-event-error" data-error-for="status"></span>
              </div>

              <div class="new-event-field new-event-field-half">
                <label class="new-event-label" for="event-recital-link">Link del recital (opcional)</label>
                <input id="event-recital-link" name="recitalLink" class="new-event-input" type="url" placeholder="https://..." />
                <span class="new-event-error" data-error-for="recitalLink"></span>
              </div>
            </div>

            <div class="new-event-row">
              <div class="new-event-field new-event-field-half">
                <label class="new-event-label" for="event-start-date">Fecha de inicio</label>
                <input id="event-start-date" name="startDate" class="new-event-input" type="date" />
                <span class="new-event-error" data-error-for="startDate"></span>
              </div>

              <div class="new-event-field new-event-field-half">
                <label class="new-event-label" for="event-end-date">Fecha de fin (opcional)</label>
                <input id="event-end-date" name="endDate" class="new-event-input" type="date" />
                <span class="new-event-error" data-error-for="endDate"></span>
              </div>
            </div>

            <div class="new-event-row">
              <div class="new-event-field new-event-field-half">
                <label class="new-event-label" for="event-min-price">Precio mínimo</label>
                <input id="event-min-price" name="minTicketPrice" class="new-event-input" type="number" min="0" step="1" placeholder="0" />
                <span class="new-event-error" data-error-for="minTicketPrice"></span>
              </div>

              <div class="new-event-field new-event-field-half">
                <label class="new-event-label" for="event-max-price">Precio máximo</label>
                <input id="event-max-price" name="maxTicketPrice" class="new-event-input" type="number" min="0" step="1" placeholder="0" />
                <span class="new-event-error" data-error-for="maxTicketPrice"></span>
              </div>
            </div>

            <div class="new-event-field">
              <label class="new-event-label" for="event-bands">Bandas</label>
              <textarea id="event-bands" name="bands" class="new-event-textarea" placeholder="Ingresa las bandas separadas por comas"></textarea>
              <span class="new-event-error" data-error-for="bands"></span>
            </div>

            <div class="new-event-actions">
              <button type="button" class="button-secondary" data-action="cancel">Cancelar</button>
              <button type="submit" class="button-primary">Guardar evento</button>
            </div>
            <span class="new-event-error" data-error-for="submit"></span>
          </form>
        </div>
      </div>
    `;
    return overlay;
  }

  private attachListeners(): void {
    const closeButton = this.overlay.querySelector<HTMLButtonElement>('.new-event-close');
    const cancelButton = this.overlay.querySelector<HTMLButtonElement>('[data-action="cancel"]');
    const form = this.overlay.querySelector<HTMLFormElement>('.new-event-form');
    const inputs = Array.from(this.overlay.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input[name], select[name], textarea[name]'));

    closeButton?.addEventListener('click', () => this.hide());
    cancelButton?.addEventListener('click', () => this.hide());
    this.overlay.addEventListener('click', (event) => {
      if (event.target === this.overlay) {
        this.hide();
      }
    });

    inputs.forEach((input) => {
      input.addEventListener('input', () => this.clearError(input.name as keyof EventFormRawValues));
    });

    form?.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form) {
        return;
      }

      const data = this.collectFormData();
      const errors = this.validate(data);

      if (Object.keys(errors).length > 0) {
        this.showErrors(errors);
        return;
      }

      this.setSubmitError('');
      this.setSubmittingState(true);

      try {
        const newEvent = this.createEvent(data);
        const savedEvent = await EventService.createEvent(newEvent);
        await this.onSave(savedEvent);
        this.showSuccessToast('Evento guardado exitosamente.');
        this.hide();
        this.clearAllErrors();
        form.reset();
      } catch (error) {
        const message = error instanceof Error ? error.message : 'No se pudo guardar el evento.';
        this.setSubmitError(message);
      } finally {
        this.setSubmittingState(false);
      }
    });
  }

  private collectFormData(): EventFormRawValues {
    const nameInput = this.overlay.querySelector('[name="name"]') as HTMLInputElement | null;
    const venueSelect = this.overlay.querySelector('[name="venueId"]') as HTMLSelectElement | null;
    const typeSelect = this.overlay.querySelector('[name="type"]') as HTMLSelectElement | null;
    const statusSelect = this.overlay.querySelector('[name="status"]') as HTMLSelectElement | null;
    const recitalLinkInput = this.overlay.querySelector('[name="recitalLink"]') as HTMLInputElement | null;
    const startDateInput = this.overlay.querySelector('[name="startDate"]') as HTMLInputElement | null;
    const endDateInput = this.overlay.querySelector('[name="endDate"]') as HTMLInputElement | null;
    const minPriceInput = this.overlay.querySelector('[name="minTicketPrice"]') as HTMLInputElement | null;
    const maxPriceInput = this.overlay.querySelector('[name="maxTicketPrice"]') as HTMLInputElement | null;
    const bandsInput = this.overlay.querySelector('[name="bands"]') as HTMLTextAreaElement | null;

    if (
      nameInput === null ||
      venueSelect === null ||
      typeSelect === null ||
      statusSelect === null ||
      recitalLinkInput === null ||
      startDateInput === null ||
      endDateInput === null ||
      minPriceInput === null ||
      maxPriceInput === null ||
      bandsInput === null
    ) {
      throw new Error('No se pudieron leer todos los campos del formulario.');
    }

    const selectedVenueName = venueSelect.options[venueSelect.selectedIndex]?.text ?? '';

    return {
      name: nameInput.value.trim(),
      venueId: venueSelect.value,
      venueName: selectedVenueName,
      type: typeSelect.value as EventType,
      status: statusSelect.value as EventStatus,
      recitalLink: recitalLinkInput.value.trim(),
      startDate: startDateInput.value,
      endDate: endDateInput.value,
      minTicketPrice: minPriceInput.value.trim(),
      maxTicketPrice: maxPriceInput.value.trim(),
      bands: bandsInput.value
        .split(',')
        .map((band) => band.trim())
        .filter(Boolean),
    };
  }

  private validate(data: EventFormRawValues): ValidationErrors {
    const errors: ValidationErrors = {};
    const currentDate = new Date();
    const maxDate = new Date(currentDate.getFullYear() + 50, currentDate.getMonth(), currentDate.getDate());
    const startDate = data.startDate ? new Date(data.startDate) : null;
    const endDate = data.endDate ? new Date(data.endDate) : null;
    const minPrice = data.minTicketPrice !== '' ? Number(data.minTicketPrice) : null;
    const maxPrice = data.maxTicketPrice !== '' ? Number(data.maxTicketPrice) : null;

    if (!data.name) {
      errors.name = 'El nombre del evento es requerido.';
    }

    if (!data.venueId || Number.isNaN(Number(data.venueId))) {
      errors.venueId = 'Debes seleccionar un venue válido.';
    }

    if (!data.type) {
      errors.type = 'El tipo de evento es requerido.';
    }

    if (!data.status) {
      errors.status = 'El estado del recital es requerido.';
    }

    if (data.recitalLink) {
      try {
        const url = new URL(data.recitalLink);
        if (!/^https?:$/.test(url.protocol)) {
          errors.recitalLink = 'El link debe comenzar con http:// o https://.';
        }
      } catch {
        errors.recitalLink = 'El link del recital no es válido.';
      }
    }

    if (!data.startDate) {
      errors.startDate = 'La fecha de inicio es requerida.';
    } else if (!startDate || Number.isNaN(startDate.getTime())) {
      errors.startDate = 'La fecha de inicio no es válida.';
    } else if (startDate.getFullYear() <= 1900) {
      errors.startDate = 'La fecha de inicio debe ser mayor a 1900.';
    }

    if (data.endDate) {
      if (!endDate || Number.isNaN(endDate.getTime())) {
        errors.endDate = 'La fecha de fin no es válida.';
      } else if (startDate && endDate < startDate) {
        errors.endDate = 'La fecha de fin debe ser igual o posterior a la fecha de inicio.';
      } else if (endDate >= maxDate) {
        errors.endDate = 'La fecha de fin debe ser menor a 50 años desde hoy.';
      }
    }

    if (data.minTicketPrice === '') {
      errors.minTicketPrice = 'El precio mínimo es requerido.';
    } else if (minPrice === null || Number.isNaN(minPrice)) {
      errors.minTicketPrice = 'El precio mínimo debe ser un número válido.';
    } else if (minPrice <= 0) {
      errors.minTicketPrice = 'El precio mínimo debe ser mayor que 0.';
    }

    if (data.maxTicketPrice !== '') {
      if (maxPrice === null || Number.isNaN(maxPrice)) {
        errors.maxTicketPrice = 'El precio máximo debe ser un número válido.';
      } else if (minPrice !== null && maxPrice < minPrice) {
        errors.maxTicketPrice = 'El precio máximo debe ser mayor o igual al precio mínimo.';
      }
    }

    if (!data.bands || data.bands.length === 0) {
      errors.bands = 'Debes ingresar al menos una banda.';
    }

    return errors;
  }

  private showErrors(errors: ValidationErrors): void {
    this.clearAllErrors();

    Object.entries(errors).forEach(([field, message]) => {
      const errorElement = this.overlay.querySelector<HTMLSpanElement>(`[data-error-for="${field}"]`);
      const inputElement = this.overlay.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(`[name="${field}"]`);

      if (errorElement) {
        errorElement.textContent = message ?? '';
      }
      if (inputElement) {
        inputElement.classList.add('invalid');
      }
    });
  }

  private clearError(fieldName: keyof EventFormRawValues): void {
    const errorElement = this.overlay.querySelector<HTMLSpanElement>(`[data-error-for="${fieldName}"]`);
    const inputElement = this.overlay.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(`[name="${fieldName}"]`);

    if (errorElement) {
      errorElement.textContent = '';
    }
    if (inputElement) {
      inputElement.classList.remove('invalid');
    }
  }

  private clearAllErrors(): void {
    const errorElements = Array.from(this.overlay.querySelectorAll<HTMLSpanElement>('.new-event-error'));
    errorElements.forEach((errorEl) => {
      errorEl.textContent = '';
    });
    const invalidFields = Array.from(this.overlay.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('.invalid'));
    invalidFields.forEach((field) => field.classList.remove('invalid'));
  }

  private createEvent(data: EventFormRawValues): Event {
    return {
      id: '',
      name: data.name,
      venueId: Number(data.venueId),
      venue: data.venueName,
      type: data.type,
      status: data.status,
      recitalLink: data.recitalLink || undefined,
      startDate: new Date(data.startDate),
      endDate: data.endDate ? new Date(data.endDate) : undefined,
      minTicketPrice: Number(data.minTicketPrice),
      maxTicketPrice: data.maxTicketPrice !== '' ? Number(data.maxTicketPrice) : undefined,
      bands: data.bands,
    };
  }

  private async ensureVenuesLoaded(): Promise<void> {
    if (this.loadingVenues || this.venues.length > 0) {
      return;
    }

    this.loadingVenues = true;
    this.setSubmitError('');

    try {
      this.venues = await VenueService.getVenues();
      this.renderVenueOptions();
    } catch (error) {
      console.error('Error loading venues:', error);
      this.renderVenueOptions();
      this.setSubmitError('No se pudieron cargar los venues. Revisa la conexión con la API.');
    } finally {
      this.loadingVenues = false;
    }
  }

  private renderVenueOptions(): void {
    const venueSelect = this.overlay.querySelector<HTMLSelectElement>('[name="venueId"]');
    if (!venueSelect) {
      return;
    }

    if (this.venues.length === 0) {
      venueSelect.innerHTML = '<option value="">No hay venues disponibles</option>';
      return;
    }

    const options = this.venues
      .map((venue) => `<option value="${venue.id}">${venue.name}${venue.city ? ` - ${venue.city}` : ''}</option>`)
      .join('');

    venueSelect.innerHTML = `<option value="">Selecciona un venue</option>${options}`;
  }

  private setSubmitError(message: string): void {
    const errorElement = this.overlay.querySelector<HTMLSpanElement>('[data-error-for="submit"]');
    if (errorElement) {
      errorElement.textContent = message;
    }
  }

  private setSubmittingState(isSubmitting: boolean): void {
    const form = this.overlay.querySelector<HTMLFormElement>('.new-event-form');
    const submitButton = form?.querySelector<HTMLButtonElement>('button[type="submit"]');

    if (!form || !submitButton) {
      return;
    }

    submitButton.disabled = isSubmitting;
    submitButton.textContent = isSubmitting ? 'Guardando...' : 'Guardar evento';

    const controls = form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | HTMLButtonElement>('input, select, textarea, button');
    controls.forEach((control) => {
      if (control === submitButton) {
        return;
      }
      control.disabled = isSubmitting;
    });
  }

  private showSuccessToast(message: string): void {
    const toast = document.createElement('div');
    toast.className = 'new-event-success';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('visible'));

    window.setTimeout(() => {
      toast.classList.remove('visible');
      window.setTimeout(() => toast.remove(), 300);
    }, 2200);
  }
}
