
import {
  state,
  hasGatheringBoost,
  getBoostTimeRemaining,
} from '../engine/state'

import {
  getGatherProgress,
  isGatheringAvailable,
} from '../engine/events'

const styles = `
  /* Main actions panel */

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

  /* Buttons */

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

  /* Gathering buttons */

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

  /* Eat plants button */

  .secondary-action {
    width: 130px;
    max-width: 100%;
    min-height: 34px;
    font-size: 11px;
  }

  /* Gathering progress */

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

  /* Mobile */

  @media (max-width: 850px) {
    .actions {
      width: 100%;
      max-width: 280px;
      height: auto;
    }
  }

  /* Accessibility */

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
