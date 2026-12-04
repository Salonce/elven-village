import {
  getGatherProgress,
  isGatheringAvailable,
} from '../../engine/events'

export function ForestPanel(): string {
  const progress = getGatherProgress() * 100
  const gatheringDisabled = !isGatheringAvailable()

  return `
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
