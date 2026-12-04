
import { state } from '../engine/state'

const styles = `
  .resources {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 18px;

    width: 280px;
    min-height: 40px;
  }

  .resource-item {
    display: flex;
    align-items: center;
    gap: 7px;
  }

  .resource-icon {
    display: inline;
    font-size: 16px;
  }

  .resource-name {
    color: #888888;
    font-size: 12px;
  }

  .resource-value {
    color: #333333;
    font-family: monospace;
    font-size: 13px;
    font-weight: 600;
  }

  @media (max-width: 850px) {
    .resources {
      width: 100%;
      max-width: 420px;
      justify-content: flex-end;
    }
  }
`

const styleElement = document.createElement('style')
styleElement.textContent = styles
document.head.appendChild(styleElement)

export function Resources(): string {
  return `
    <footer class="resources">
      <div class="resource-item">
        <span class="resource-icon">🌿</span>
        <span class="resource-name">Plants</span>
        <span class="resource-value">${state.resources.plants}</span>
      </div>

      <div class="resource-item">
        <span class="resource-icon">🪵</span>
        <span class="resource-name">Wood</span>
        <span class="resource-value">${state.resources.wood}</span>
      </div>

      <div class="resource-item">
        <span class="resource-icon">🪨</span>
        <span class="resource-name">Stone</span>
        <span class="resource-value">${state.resources.stone}</span>
      </div>
    </footer>
  `
} 
