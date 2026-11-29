import { state } from '../game/state'
import { NarrativeMessage } from './NarrativeMessage/NarrativeMessage'

export function render(): void {
  const app = document.querySelector<HTMLDivElement>('#app')

  if (!app) return

  const messages = state.messages
    .map(message => NarrativeMessage(message.text))
    .join('')

  const fireButton = state.discoveries.fire && !state.world.fireLit
    ? `
      <button class="action-button" data-action="fire">
        Light a fire (3 wood)
      </button>
    `
    : ''

  app.innerHTML = `
    <main class="game">
      <h1 class="game-title">Untitled</h1>
      <div class="title-divider"></div>

      <div class="narrative">
        ${messages}
      </div>

      <div class="resources">
        Wood: ${state.resources.wood}
      </div>

      <button class="action-button" data-action="gather">
        Gather wood
      </button>

      ${fireButton}
    </main>
  `
}