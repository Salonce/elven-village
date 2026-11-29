
import './style.css'

import {
  addMessage,
  selectLocation,
} from './game/state'

import {
  gatherPlants,
  gatherWood,
  getGatherProgress,
  isGatheringAvailable,
} from './game/events'

import {
  eatPlants,
  hasGatheringBoost,
  getBoostTimeRemaining,
} from './game/upgrades'

import { render } from './ui/render'

// Initial story messages
addMessage(
  'You wake up in the middle of nowhere.',
  'main'
)

addMessage(
  'Endless plains stretch out in every direction.',
  'main'
)

addMessage(
  'The wind moves gently through the tall grass. You don’t remember how you got here.',
  'main'
)

// Initial render
render()

// Handle clicks
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return

  const button = event.target.closest<HTMLButtonElement>(
    'button'
  )

  if (!button || button.disabled) return

  // Location selection
  const location = button.dataset.location

  if (location === 'plains' || location === 'forest') {
    selectLocation(location)
    render()
    return
  }

  // Action selection
  const action = button.dataset.action

  switch (action) {
    case 'gather':
      gatherPlants()
      break

    case 'gather-wood':
      gatherWood()
      break

    case 'eat':
      eatPlants()
      break

    default:
      return
  }

  render()
})

// Track boost state
let previousBoostedState = hasGatheringBoost()

// Update progress and temporary effects
setInterval(() => {
  const gatherButtons = document.querySelectorAll<HTMLButtonElement>(
    '[data-action="gather"], [data-action="gather-wood"]'
  )

  const progress = getGatherProgress() * 100
  const disabled = !isGatheringAvailable()

  gatherButtons.forEach(button => {
    button.style.setProperty(
      '--progress',
      `${progress}%`
    )

    button.disabled = disabled
  })

  // Refresh interface when boost expires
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
      getBoostTimeRemaining() / 1000
    )

    const cost = eatButton.querySelector('.action-cost')

    if (cost) {
      cost.textContent = `${remaining}s remaining`
    }
  }
}, 100)
