
import { state, getVisibleLocations } from '../engine/state'

const styles = `
  .locations {
    box-sizing: border-box;
    width: 210px;
    height: 220px;

    display: flex;
    flex-direction: column;

    background-color: #ffffff;
    border: 1px solid #e8e8e8;
    border-radius: 25px;
    padding: 8px 12px;
    gap: 0;
    overflow: hidden;
  }

  .location-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .location-button {
    width: 100%;
    padding: 10px 8px;

    border: 1px solid transparent;
    border-radius: 4px;

    background: transparent;
    color: #777777;

    font-family: Georgia, serif;
    font-size: 13px;
    text-align: left;

    cursor: pointer;

    transition:
      background 0.2s ease,
      border-color 0.2s ease,
      color 0.2s ease;
  }

  .location-button:hover {
    background: #f4f6f1;
  }

  .location-button.selected {
    background: #e2e9dc;
    border-color: #d7e0d0;
    color: #555d50;
  }

  @media (max-width: 850px) {
    .locations {
      width: 100%;
      max-width: 420px;
      height: 120px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .location-button {
      transition: none;
    }
  }
`

const styleElement = document.createElement('style')
styleElement.textContent = styles
document.head.appendChild(styleElement)

export function Locations(): string {
  const visibleLocations = getVisibleLocations()

  const locationNames: Record<string, string> = {
    equipment: 'Equipment',
    plains: 'Endless plains',
    forest: 'White grove',
    quarry: 'Rocky outcrop',
  }

  return `
    <aside class="locations">
      <div class="location-list">
        ${visibleLocations.map((location) => `
          <button
            class="location-button ${
              state.currentLocation === location ? 'selected' : ''
            }"
            data-location="${location}"
            aria-pressed="${state.currentLocation === location}"
          >
            ${locationNames[location] ?? location}
          </button>
        `).join('')}
      </div>
    </aside>
  `
}
