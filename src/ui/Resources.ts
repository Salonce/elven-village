import { state } from '../engine/state'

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

    </footer>
  `
}