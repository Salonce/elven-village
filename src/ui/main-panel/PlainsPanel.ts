
import { state } from '../../engine/state'

import {
  getGatherProgress,
  isGatheringAvailable,
} from '../../engine/events'

export function PlainsPanel(): string {
  const progress = getGatherProgress() * 100
  const gatheringDisabled = !isGatheringAvailable()

  const explorationCount = state.exploration.plainsExplorationCount

  const explorationCosts = [5, 5, 15, 50]
  const canExplore = explorationCount < 4
  const explorationCost = explorationCosts[explorationCount]

  return `
    <button
      class="main-panel-button main-panel-primary-button main-panel-gather-button"
      data-action="gather"
      style="--progress: ${progress}%"
      ${gatheringDisabled ? 'disabled' : ''}
    >
      <span class="main-panel-button-progress"></span>

      <span class="main-panel-button-content">
        <span class="main-panel-button-name">
          Gather plants
        </span>
      </span>
    </button>

    ${!state.unlocks.explorePlains ? `
      <button
        class="main-panel-button main-panel-secondary-button"
        data-action="eat-plants"
        ${state.resources.plants < 3 ? 'disabled' : ''}
      >
        <span>Recover</span>
        <span class="main-panel-button-cost">3 plants</span>
      </button>
    ` : ''}

    ${state.unlocks.explorePlains && canExplore ? `
      <button
        class="main-panel-button main-panel-secondary-button"
        data-action="explore-plains"
        ${state.resources.plants < explorationCost ? 'disabled' : ''}
      >
        <span>Explore the plains</span>

        <span class="main-panel-button-cost">
          ${explorationCost} plants
        </span>
      </button>
    ` : ''}

    ${
      state.discoveries.diggingStick &&
      !state.equipment.diggingStick
        ? `
          <button
            class="main-panel-button main-panel-secondary-button"
            data-action="construct-digging-stick"
            ${state.resources.wood < 3 ? 'disabled' : ''}
          >
            <span>Digging stick</span>
            <span class="main-panel-button-cost">3 wood</span>
          </button>
        `
        : ''
    }

    ${
      state.discoveries.woodenClub &&
      !state.equipment.woodenClub
        ? `
          <button
            class="main-panel-button main-panel-secondary-button"
            data-action="construct-wooden-club"
            ${state.resources.wood < 10 ? 'disabled' : ''}
          >
            <span>Wooden club</span>
            <span class="main-panel-button-cost">10 wood</span>
          </button>
        `
        : ''
    }
  `
}
