
import './style.css'

import {
  startGame,
  selectLocation,
  eatPlants,
  explorePlains,
  constructDiggingStick,
  constructWoodenClub,
} from './engine/state'

import {
  gatherPlants,
  gatherWood,
  gatherStone,
  getGatherProgress,
  isGatheringAvailable,
} from './engine/events'

import { render } from './render'

// Start game

startGame()

// Initial render

render()

// Handle clicks

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return

  const button = event.target.closest<HTMLButtonElement>(
    'button'
  )

  if (!button || button.disabled) return

  // Location and equipment selection

  const location = button.dataset.location

  if (
    location === 'equipment' ||
    location === 'plains' ||
    location === 'forest' ||
    location === 'quarry'
  ) {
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

    case 'gather-stone':
      actionSucceeded = gatherStone()
      break

    case 'eat-plants':
      actionSucceeded = eatPlants()
      break

    case 'explore-plains':
      actionSucceeded = explorePlains()
      break

    case 'construct-digging-stick':
      actionSucceeded = constructDiggingStick()
      break

    case 'construct-wooden-club':
      actionSucceeded = constructWoodenClub()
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
    '[data-action="gather"], [data-action="gather-wood"], [data-action="gather-stone"]'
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
