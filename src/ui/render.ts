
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

  const messages = state.messages
    .map(message => NarrativeMessage(message.text))
    .join('')

  const progress = getGatherProgress() * 100
  const disabled = !isGatheringAvailable()

  const boosted = hasGatheringBoost()

  const boostRemaining = Math.ceil(
    getBoostTimeRemaining() / 1000
  )

  const fireButton =
    state.discoveries.fire && !state.world.fireLit
      ? `
        <button
          class="action-button secondary-action"
          data-action="fire"
        >
          <span class="action-icon">🔥</span>
          <span>Light a fire</span>
          <span class="action-cost">3 plants</span>
        </button>
      `
      : ''

  app.innerHTML = `
    <main class="game">

      <header class="game-header">
        <h1 class="game-title">Untitled</h1>
        <div class="title-divider"></div>
      </header>

      <section class="narrative">
        ${messages}
      </section>

      <section class="actions">

        <div class="actions-heading">
          <span class="actions-eyebrow">SURVIVAL</span>
          <h2>What will you do?</h2>
        </div>

        <button
          class="action-button primary-action gather-button"
          data-action="gather"
          style="--progress: ${progress}%"
          ${disabled ? 'disabled' : ''}
        >
          <span class="button-progress"></span>

          <span class="action-content">
            <span class="action-icon">🌿</span>

            <span class="action-name">
              Gather plants
            </span>

            <span class="action-description">
              Collect wild plants from the plains
            </span>
          </span>
        </button>

        <button
          class="action-button secondary-action"
          data-action="eat"
          ${state.resources.plants < 2 ? 'disabled' : ''}
        >
          <span class="action-icon">🍃</span>

          <span>
            ${boosted ? 'Eat again' : 'Eat plants'}
          </span>

          <span class="action-cost">
            ${boosted
              ? `${boostRemaining}s remaining`
              : '2 plants'}
          </span>
        </button>

        ${fireButton}

      </section>

      <footer class="resources">
        <div class="resource-item">
          <span class="resource-icon">🌿</span>
          <span class="resource-name">Plants</span>
          <span class="resource-value">
            ${state.resources.plants}
          </span>
        </div>
      </footer>

    </main>
  `
}
