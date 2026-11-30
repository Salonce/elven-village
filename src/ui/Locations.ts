
import { state } from '../engine/state'

export function Locations(): string {
  return `
    <aside class="locations">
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
