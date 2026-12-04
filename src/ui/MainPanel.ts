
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

  /* Main panel buttons */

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

  /* Equipment inventory */

  .equipment-panel {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .equipment-title {
    margin: 0;
    color: #555555;

    font-family: Georgia, serif;
    font-size: 15px;
    font-weight: 400;
  }

  .equipment-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;

    width: 100%;
  }

  .equipment-item {
    box-sizing: border-box;
    min-height: 78px;
    padding: 10px 6px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 7px;

    border: 1px solid #e8e8e8;
    border-radius: 7px;

    background: #ffffff;
    color: #555555;
  }

  .equipment-item-name {
    font-family: Georgia, serif;
    font-size: 12px;
    text-align: center;
  }

  .equipment-item-status {
    font-size: 10px;
    color: #999999;
  }

  .equipment-item.owned {
    background: #f0f3ed;
    border-color: #d7e0d0;
  }

  .equipment-item.owned .equipment-item-status {
    color: #68755f;
  }

  .equipment-empty {
    padding: 18px 8px;

    color: #999999;
    font-family: Georgia, serif;
    font-size: 12px;
    line-height: 1.5;
    text-align: center;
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
  let panelContent = ''

  // Equipment inventory

  if (state.currentLocation === 'equipment') {
    const equipmentItems = [
      {
        id: 'diggingStick',
        name: 'Digging stick',
        discovered: state.discoveries.diggingStick,
        owned: state.equipment.diggingStick,
      },
      {
        id: 'woodenClub',
        name: 'Wooden club',
        discovered: state.discoveries.woodenClub,
        owned: state.equipment.woodenClub,
      },
    ]

    const visibleEquipment = equipmentItems.filter(
      (item) => item.discovered
    )

    panelContent = `
      <div class="equipment-panel">
        <h3 class="equipment-title">
          Equipment
        </h3>

        ${
          visibleEquipment.length > 0
            ? `
              <div class="equipment-grid">
                ${visibleEquipment.map((item) => `
                  <div class="equipment-item ${
                    item.owned ? 'owned' : ''
                  }">
                    <span class="equipment-item-name">
                      ${item.name}
                    </span>

                    <span class="equipment-item-status">
                      ${item.owned ? 'Crafted' : 'Not crafted'}
                    </span>
                  </div>
                `).join('')}
              </div>
            `
            : `
              <div class="equipment-empty">
                You haven't discovered any equipment yet.
              </div>
            `
        }
      </div>
    `
  }

  // Plains

  else if (state.currentLocation === 'plains') {
    const progress = getGatherProgress() * 100
    const gatheringDisabled = !isGatheringAvailable()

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
  }

  // Forest

  else if (state.currentLocation === 'forest') {
    const progress = getGatherProgress() * 100
    const gatheringDisabled = !isGatheringAvailable()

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
  }

  // Quarry

  else if (state.currentLocation === 'quarry') {
    const progress = getGatherProgress() * 100
    const gatheringDisabled = !isGatheringAvailable()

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
