
import { state } from '../engine/state'

import { EquipmentPanel } from './main-panel/EquipmentPanel'
import { PlainsPanel } from './main-panel/PlainsPanel'
import { ForestPanel } from './main-panel/ForestPanel'
import { QuarryPanel } from './main-panel/QuarryPanel'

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
  let panelContent = ''

  switch (state.currentLocation) {
    case 'equipment':
      panelContent = EquipmentPanel()
      break

    case 'plains':
      panelContent = PlainsPanel()
      break

    case 'forest':
      panelContent = ForestPanel()
      break

    case 'quarry':
      panelContent = QuarryPanel()
      break
  }

  return `
    <section class="main-panel">
      ${panelContent}
    </section>
  `
}
