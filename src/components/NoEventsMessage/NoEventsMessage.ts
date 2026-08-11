export function createNoEventsMessage(): HTMLElement {
	const container = document.createElement('div');
	container.className = 'no-events-message col-span-full flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-amber-400/40 bg-amber-950/30 px-6 py-12 text-center text-amber-50 shadow-lg shadow-amber-950/20';

	container.innerHTML = `
		<p class="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
			Sin eventos
		</p>
		<h2 class="mt-3 text-2xl font-bold text-amber-50">
			No existen eventos registrados
		</h2>
		<p class="mt-2 max-w-md text-sm leading-6 text-amber-100/80">
			Cuando agregues eventos nuevos, aparecerán aquí para que puedas verlos y administrarlos.
		</p>
	`;

	return container;
}