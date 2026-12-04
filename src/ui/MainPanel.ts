
import {
  state,
} from '../engine/state'

import {
  getGatherProgress,
  isGatheringAvailable,
} from '../engine/events'

const styles = `
  .main-panel {
    box-sizing: border-box;
    padding: 12px;
    border: 1px solid #eeeeee;
    border-radius: 25px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;

    width: 280px;
    height: 220px;
    text-align: center;
  }

  .main-panel-button {
    position: relative;
    overflow: hidden;

    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;

    width: 100%;
    min-height: 36px;
    padding: 7px 10px;

    border: 1px solid #e8e8e8;
    border-radius: 5px;

    background: #ffffff;
    color: #555555;

    font-family: inherit;
    font-size: 12px;
    cursor: pointer;

    transition:
      border-color 0.2s ease,
      background 0.2s ease,
      opacity 0.2s ease;
  }

  .main-panel-button:hover:not(:disabled) {
    border-color: #cccccc;
    background: #fafafa;
  }

  .main-panel-button:disabled {
    cursor: not-allowed;
    color: #aaaaaa;
    opacity: 0.55;
  }

  .main-panel-primary-button {
    min-height: 40px;
  }

  .main-panel-gather-button {
    width: 130px;
    max-width: 100%;
  }

  .main-panel-button-content {
    position: relative;
    z-index: 1;

    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    text-align: center;
  }

  .main-panel-button-name {
    font-size: 12px;
    font-weight: 400;
  }

  .main-panel-button-cost {
    color: #aaaaaa;
    font-size: 10px;
  }

  .main-panel-secondary-button {
    width: 130px;
    max-width: 100%;
    min-height: 34px;
    font-size: 11px;
  }

  .main-panel-gather-button .main-panel-button-progress {
    position: absolute;
    inset: 0 auto 0 0;

    width: var(--progress, 100%);
    background: #f0f3ed;

    transition: width 0.05s linear;
  }

  .main-panel-gather-button .main-panel-button-content {
    position: relative;
    z-index: 1;
  }

  @media (max-width: 850px) {
    .main-panel {
      width: 100%;
      max-width: 280px;
      height: auto;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .main-panel-button {
      transition: none;
    }
  }
`

const styleElement = document.createElement('style')
styleElement.textContent = styles
document.head.appendChild(styleElement)

export function MainPanel(): string {
  const progress = getGatherProgress() * 100
  const gatheringDisabled = !isGatheringAvailable()

  let panelContent = ''

  if (state.currentLocation === 'plains') {
    const explorationCount = state.exploration.plainsExplorationCount

    const explorationCosts = [5, 5, 15, 50]
    const canExplore = explorationCount < 4
    const explorationCost = explorationCosts[explorationCount]

    panelContent = `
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
  } else if (state.currentLocation === 'forest') {
    panelContent = `
      <button
        class="main-panel-button main-panel-primary-button main-panel-gather-button"
        data-action="gather-wood"
        style="--progress: ${progress}%"
        ${gatheringDisabled ? 'disabled' : ''}
      >
        <span class="main-panel-button-progress"></span>

        <span class="main-panel-button-content">
          <span class="main-panel-button-name">
            Collect wood
          </span>
        </span>
      </button>
    `
  } else if (state.currentLocation === 'quarry') {
    panelContent = `
      <button
        class="main-panel-button main-panel-primary-button main-panel-gather-button"
        data-action="gather-stone"
        style="--progress: ${progress}%"
        ${gatheringDisabled ? 'disabled' : ''}
      >
        <span class="main-panel-button-progress"></span>

        <span class="main-panel-button-content">
          <span class="main-panel-button-name">
            Gather stones
          </span>
        </span>
      </button>
    `
  }

  return `
    <section class="main-panel">
      ${panelContent}
    </section>
  `
}
