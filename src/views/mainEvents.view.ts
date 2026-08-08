import { type Event } from '../models';
import { formatEventDateRange, formatEventTicketPriceRange } from '../utils/eventFormatting';

export class MainEventsView {
    private readonly rootContainer: HTMLElement | null;
    private headerContainer: HTMLElement | null = null;
    private eventsContainer: HTMLElement | null = null;

    constructor(rootContainer: HTMLElement | null) {
        this.rootContainer = rootContainer;
    }

    showLoadingState(): void {
        if (!this.rootContainer) {
            return;
        }

        this.rootContainer.innerHTML = `
            <div class="event-shell">
                <main class="event-main">
                    <div class="event-header">
                        <p>Loading header...</p>
                    </div>
                    <section class="event-grid">
                        <p>Loading events...</p>
                    </section>
                </main>
            </div>
        `;

        this.headerContainer = this.rootContainer.querySelector<HTMLElement>('.event-header');
        this.eventsContainer = this.rootContainer.querySelector<HTMLElement>('.event-grid');
    }

    render(events: Event[]): void {
        if (!this.rootContainer) {
            return;
        }

        this.rootContainer.innerHTML = '';

        const appWrapper = document.createElement('div');
        appWrapper.className = 'event-shell';

        const main = document.createElement('main');
        main.className = 'event-main';
        main.style.paddingTop = '6rem';

        const navbar = this.renderNavbar();

        this.headerContainer = document.createElement('header');
        this.headerContainer.className = 'event-header';
        this.renderTitleBanner();

        this.eventsContainer = document.createElement('section');
        this.eventsContainer.className = 'event-grid';
        this.eventsContainer.append(...events.map((event) => this.createEventCard(event)));

        main.append(navbar, this.headerContainer, this.eventsContainer);
        appWrapper.append(main);
        this.rootContainer.append(appWrapper);
    }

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

    renderTitleBanner(): void {
        if (!this.headerContainer) {
            return;
        }

        this.headerContainer.innerHTML = `
            <div class="mt-2">
                <p class="event-eyebrow">Invocación gótica / circuito nocturno</p>
                <h1 class="event-title">Próximos eventos de metal</h1>
                <p class="event-subtitle">
                    Una procesión de color rojo sangre, salones medievales y escenas llenas de furia.
                </p>
            </div>
        `;
    }

    createEventCard(event: Event): HTMLElement {
        const card = document.createElement('article');
        card.className = 'event-card';
        card.innerHTML = `
            <div>
                <div class="event-card-header">
                    <p class="event-card-type">${event.type}</p>
                    <span class="event-card-venue">${event.venue}</span>
                </div>

                <h2 class="event-card-title">${event.name}</h2>

                <div class="event-card-details">
                    <div>
                        <p class="event-detail-label">Fechas</p>
                        <p>${formatEventDateRange(event)}</p>
                    </div>
                    <div>
                        <p class="event-detail-label">Entradas</p>
                        <p>${formatEventTicketPriceRange(event)}</p>
                    </div>
                </div>

                <div class="event-band-list">
                    ${this.renderBandBadges(event.bands)}
                </div>
            </div>
        `;

        return card;
    }

    private renderBandBadges(bands: string[]): string {
        return bands.map((band) => `<span class="event-band-badge">${band}</span>`).join('');
    }

}