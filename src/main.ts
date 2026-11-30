
import './style.css'

import {
  addMessage,
  selectLocation,
  eatPlants,
  hasGatheringBoost,
  getBoostTimeRemaining,
} from './engine/state'

import {
  gatherPlants,
  gatherWood,
  getGatherProgress,
  isGatheringAvailable,
} from './engine/events'

import { render } from './render'

// Initial story messages

// Initial story messages

addMessage('You wake up in the middle of nowhere.', true)

addMessage('Endless plains stretch out in every direction.', true)

addMessage(
  'The wind moves gently through the tall grass. You don’t remember how you got here.',
  true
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

  let actionSucceeded = false

  switch (action) {
    case 'gather':
      actionSucceeded = gatherPlants()
      break

    case 'gather-wood':
      actionSucceeded = gatherWood()
      break

    case 'eat':
      actionSucceeded = eatPlants()
      break

    default:
      return
  }

  if (actionSucceeded) {
    render()
  }
})

// Track boost state

let previousBoostedState = hasGatheringBoost()

// Update progress and temporary effects

setInterval(() => {
  // Update gathering buttons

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
