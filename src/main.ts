
import './style.css'

import {
  addMessage,
  selectLocation,
  eatPlants,
  explorePlains,
} from './engine/state'

import {
  gatherPlants,
  gatherWood,
  getGatherProgress,
  isGatheringAvailable,
} from './engine/events'

import { render } from './render'

// Initial story message

addMessage(
  'You wake up in the middle of nowhere. Endless plains stretch out in every direction. The wind moves gently through the tall grass. You don’t remember how you got here.',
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

    case 'eat-plants':
      actionSucceeded = eatPlants()
      break

    case 'explore-plains':
      actionSucceeded = explorePlains()
      break

    default:
      return
  }

  if (actionSucceeded) {
    render()
  }
})

// Update gathering progress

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
}, 100)
