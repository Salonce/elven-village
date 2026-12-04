
import {
  state,
} from '../engine/state'

import {
  getGatherProgress,
  isGatheringAvailable,
} from '../engine/events'

const styles = `
  .actions {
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

  .action-button {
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

  .action-button:hover:not(:disabled) {
    border-color: #cccccc;
    background: #fafafa;
  }

  .action-button:disabled {
    cursor: not-allowed;
    color: #aaaaaa;
    opacity: 0.55;
  }

  .primary-action {
    min-height: 40px;
  }

  .gather-button {
    width: 130px;
    max-width: 100%;
  }

  .action-content {
    position: relative;
    z-index: 1;

    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    text-align: center;
  }

  .action-name {
    font-size: 12px;
    font-weight: 400;
  }

  .action-cost {
    color: #aaaaaa;
    font-size: 10px;
  }

  .secondary-action {
    width: 130px;
    max-width: 100%;
    min-height: 34px;
    font-size: 11px;
  }

  .gather-button .button-progress {
    position: absolute;
    inset: 0 auto 0 0;

    width: var(--progress, 100%);
    background: #f0f3ed;

    transition: width 0.05s linear;
  }

  .gather-button .action-content {
    position: relative;
    z-index: 1;
  }

  @media (max-width: 850px) {
    .actions {
      width: 100%;
      max-width: 280px;
      height: auto;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .action-button {
      transition: none;
    }
  }
`

const styleElement = document.createElement('style')
styleElement.textContent = styles
document.head.appendChild(styleElement)

export function Actions(): string {
  const progress = getGatherProgress() * 100
  const gatheringDisabled = !isGatheringAvailable()

  let actionButtons = ''

  if (state.currentLocation === 'plains') {
    const explorationCount = state.exploration.plainsExplorationCount

    const explorationCosts = [5, 5, 15, 50]
    const canExplore = explorationCount < 4
    const explorationCost = explorationCosts[explorationCount]

    actionButtons = `
      <button
        class="action-button primary-action gather-button"
        data-action="gather"
        style="--progress: ${progress}%"
        ${gatheringDisabled ? 'disabled' : ''}
      >
        <span class="button-progress"></span>

        <span class="action-content">
          <span class="action-name">
            Gather plants
          </span>
        </span>
      </button>

      ${!state.unlocks.explorePlains ? `
        <button
          class="action-button secondary-action"
          data-action="eat-plants"
          ${state.resources.plants < 3 ? 'disabled' : ''}
        >
          <span>Recover</span>
          <span class="action-cost">3 plants</span>
        </button>
      ` : ''}

      ${state.unlocks.explorePlains && canExplore ? `
        <button
          class="action-button secondary-action"
          data-action="explore-plains"
          ${state.resources.plants < explorationCost ? 'disabled' : ''}
        >
          <span>Explore the plains</span>

          <span class="action-cost">
            ${explorationCost} plants
          </span>
        </button>
      ` : ''}

      ${
        state.discoveries.diggingStick &&
        !state.equipment.diggingStick
          ? `
            <button
              class="action-button secondary-action"
              data-action="construct-digging-stick"
              ${state.resources.wood < 3 ? 'disabled' : ''}
            >
              <span>Digging stick</span>
              <span class="action-cost">3 wood</span>
            </button>
          `
          : ''
      }
    `
  } else if (state.currentLocation === 'forest') {
    actionButtons = `
      <button
        class="action-button primary-action gather-button"
        data-action="gather-wood"
        style="--progress: ${progress}%"
        ${gatheringDisabled ? 'disabled' : ''}
      >
        <span class="button-progress"></span>

        <span class="action-content">
          <span class="action-name">
            Collect wood
          </span>
        </span>
      </button>
    `
  } else if (state.currentLocation === 'quarry') {
    actionButtons = `
      <button
        class="action-button primary-action gather-button"
        data-action="gather-stone"
        style="--progress: ${progress}%"
        ${gatheringDisabled ? 'disabled' : ''}
      >
        <span class="button-progress"></span>

        <span class="action-content">
          <span class="action-name">
            Gather stones
          </span>
        </span>
      </button>
    `
  }

  return `
    <section class="actions">
      ${actionButtons}
    </section>
  `
}
