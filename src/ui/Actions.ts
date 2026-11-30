
import {
  state,
  hasGatheringBoost,
  getBoostTimeRemaining,
} from '../engine/state'

import {
  getGatherProgress,
  isGatheringAvailable,
} from '../engine/events'

export function Actions(): string {
  const progress = getGatherProgress() * 100
  const disabled = !isGatheringAvailable()

  const boosted = hasGatheringBoost()

  const boostRemaining = Math.ceil(
    getBoostTimeRemaining() / 1000
  )

  const actionButtons =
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
      ${actionButtons}
    </section>
  `
}
