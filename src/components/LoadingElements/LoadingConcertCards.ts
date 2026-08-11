export function createLoadingConcertCards(): HTMLElement {
  const loadingContainer = document.createElement('div');
  loadingContainer.className = 'concert-card skeleton';

  loadingContainer.innerHTML = `
      <div class="event-card-header">
        <div class="h-4 w-1/3 bg-white/10 rounded animate-pulse"></div>
        <div class="h-4 w-1/2 bg-white/10 rounded animate-pulse"></div>
      </div>
      <h2 class="event-card-title">
        <div class="h-6 w-3/4 bg-white/10 rounded animate-pulse"></div>
      </h2>
      <div class="event-card-details">
        <div>
          <p class="event-detail-label">
          <div class="h-3 w-12 bg-white/10 rounded animate-pulse"></div>
          </p>
          <p>
          <div class="h-4 w-24 bg-white/10 rounded animate-pulse"></div>
          </p>
        </div>
        <div>
          <p class="event-detail-label">
          <div class="h-3 w-12 bg-white/10 rounded animate-pulse"></div>
          </p>
          <p>
          <div class="h-4 w-20 bg-white/10 rounded animate-pulse"></div>
          </p>
        </div>
      </div>
      <div class="event-band-list">
        <div class="flex gap-2">
          <div class="h-7 w-20 bg-white/10 rounded-full animate-pulse"></div>
          <div class="h-7 w-24 bg-white/10 rounded-full animate-pulse"></div>
          <div class="h-7 w-16 bg-white/10 rounded-full animate-pulse"></div>
        </div>
      </div>
  `;

  return loadingContainer;
}