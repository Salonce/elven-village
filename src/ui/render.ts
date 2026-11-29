
import { state } from '../game/state'
import { NarrativeMessage } from './NarrativeMessage/NarrativeMessage'

import {
  getGatherProgress,
  isGatheringAvailable,
} from '../game/events'

import {
  hasGatheringBoost,
  getBoostTimeRemaining,
} from '../game/upgrades'

export function render(): void {
  const app = document.querySelector<HTMLDivElement>('#app')

  if (!app) return

  const mainMessages = state.mainMessages
    .map(message => NarrativeMessage(message.text))
    .join('')

  const actionMessages = state.actionMessages
    .map(message => NarrativeMessage(message.text))
    .join('')

  const progress = getGatherProgress() * 100
  const disabled = !isGatheringAvailable()

  const boosted = hasGatheringBoost()

  const boostRemaining = Math.ceil(
    getBoostTimeRemaining() / 1000
  )

  // Actions available in the selected location
  const locationActions =
    state.currentLocation === 'plains'
      ? `
        <button
          class="action-button primary-action gather-button"
          data-action="gather"
          style="--progress: ${progress}%"
          ${disabled ? 'disabled' : ''}
        >
          <span class="button-progress"></span>

          <span class="action-content">
            <span class="action-name">
              Gather plants
            </span>
          </span>
        </button>

        <button
          class="action-button secondary-action"
          data-action="eat"
          ${state.resources.plants < 2 ? 'disabled' : ''}
        >
          <span>
            ${boosted ? 'Eat again' : 'Eat plants'}
          </span>

          <span class="action-cost">
            ${boosted
              ? `${boostRemaining}s remaining`
              : '2 plants'}
          </span>
        </button>
      `
      : state.currentLocation === 'forest'
        ? `
          <button
            class="action-button primary-action gather-button"
            data-action="gather-wood"
            style="--progress: ${progress}%"
            ${disabled ? 'disabled' : ''}
          >
            <span class="button-progress"></span>

            <span class="action-content">
              <span class="action-name">
                Gather wood
              </span>
            </span>
          </button>
        `
        : ''

  app.innerHTML = `
    <main class="game">

      <!-- Story messages -->

      <section class="main-messages narrative">
        ${mainMessages}
      </section>

      <!-- Location actions -->

      <section class="actions">
        ${locationActions}
      </section>

      <!-- Location selector -->

      <aside class="locations narrative">

        <div class="location-list">

          <button
            class="location-button ${
              state.currentLocation === 'plains' ? 'selected' : ''
            }"
            data-location="plains"
            aria-pressed="${state.currentLocation === 'plains'}"
          >
            Plains
          </button>

          <button
            class="location-button ${
              state.currentLocation === 'forest' ? 'selected' : ''
            }"
            data-location="forest"
            aria-pressed="${state.currentLocation === 'forest'}"
          >
            Forest
          </button>

        </div>

      </aside>

      <!-- Recent action messages -->

      <section class="action-messages narrative">
        ${actionMessages}
      </section>

      <!-- Resources -->

      <footer class="resources">

        <div class="resource-item">
          <span class="resource-icon">🌿</span>
          <span class="resource-name">Plants</span>
          <span class="resource-value">${state.resources.plants}</span>
        </div>

        <div class="resource-item">
          <span class="resource-icon">🪵</span>
          <span class="resource-name">Wood</span>
          <span class="resource-value">${state.resources.wood}</span>
        </div>

      </footer>

    </main>
  `
}
