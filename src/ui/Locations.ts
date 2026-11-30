import { state, hasGatheringBoost, getBoostTimeRemaining } from '../engine/state'

import {
  getGatherProgress,
  isGatheringAvailable,
} from '../engine/events'

export function Locations(): string {
  const progress = getGatherProgress() * 100
  const disabled = !isGatheringAvailable()

  const boosted = hasGatheringBoost()

  const boostRemaining = Math.ceil(
    getBoostTimeRemaining() / 1000
  )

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

  return `
    <section class="actions">
      ${locationActions}
    </section>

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
  `
}