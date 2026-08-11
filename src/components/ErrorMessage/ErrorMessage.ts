export function createErrorMessage(message: string): HTMLElement {
	const container = document.createElement('div');
	container.className = 'error-message col-span-full flex w-full flex-col items-center justify-center rounded-2xl border border-red-400/40 bg-red-950/30 px-6 py-12 text-center text-red-50 shadow-lg shadow-red-950/20';

	const title = document.createElement('p');
	title.className = 'text-sm font-semibold uppercase tracking-[0.3em] text-red-300';
	title.textContent = 'Error';

	const subtitle = document.createElement('h2');
	subtitle.className = 'mt-3 text-2xl font-bold text-red-50';
	subtitle.textContent = 'No se pudieron cargar los eventos';

	const description = document.createElement('p');
	description.className = 'mt-2 max-w-md text-sm leading-6 text-red-100/80';
	description.textContent = message.trim() || 'Ocurrió un error inesperado. Intenta nuevamente en unos segundos.';

	container.append(title, subtitle, description);
	return container;
}
