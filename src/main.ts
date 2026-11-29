
import './style.css'

import { addMessage } from './game/state'

import {
  gatherPlants,
  lightFire,
  getGatherProgress,
  isGatheringAvailable,
} from './game/events'

import {
  eatPlants,
  getBoostTimeRemaining,
  hasGatheringBoost,
} from './game/upgrades'

import { render } from './ui/render'

// Initial story message
addMessage(`
  You wake up in the middle of nowhere.

  Endless plains stretch out in every direction.
  The wind moves gently through the tall grass.

  You don't remember how you got here.
`)

// Initial render
render()

// Handle button clicks
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return

  const button = event.target.closest<HTMLButtonElement>(
    '[data-action]'
  )

  if (!button || button.disabled) return

  const action = button.dataset.action

  switch (action) {
    case 'gather':
      gatherPlants()
      break

    case 'eat':
      eatPlants()
      break

    case 'fire':
      lightFire()
      break
  }

  render()
})

// Update progress and temporary effects
setInterval(() => {
  const gatherButton = document.querySelector<HTMLButtonElement>(
    '[data-action="gather"]'
  )

  if (gatherButton) {
    const progress = getGatherProgress() * 100

    gatherButton.style.setProperty(
      '--progress',
      `${progress}%`
    )

    gatherButton.disabled = !isGatheringAvailable()
  }

  // Refresh the interface when the boost expires
  const boosted = hasGatheringBoost()

  if (boosted !== previousBoostedState) {
    previousBoostedState = boosted
    render()
  }

  // Update remaining boost time
  const eatButton = document.querySelector<HTMLButtonElement>(
    '[data-action="eat"]'
  )

  if (eatButton && boosted) {
    const remaining = Math.ceil(
      (getBoostTimeRemaining()) / 1000
    )

    const cost = eatButton.querySelector('.action-cost')

    if (cost) {
      cost.textContent = `${remaining}s remaining`
    }
  }
}, 100)

let previousBoostedState = hasGatheringBoost()
