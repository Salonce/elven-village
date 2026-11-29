import './style.css'

import { addMessage } from './game/state'

import {
  gatherPlants,
  lightFire,
  getGatherProgress,
  isGatheringAvailable,
} from './game/events'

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

    case 'fire':
      lightFire()
      break
  }

  render()
})

// Update gathering progress without rebuilding the interface
setInterval(() => {
  const button = document.querySelector<HTMLButtonElement>(
    '[data-action="gather"]'
  )

  if (!button) return

  const progress = getGatherProgress() * 100

  button.style.setProperty(
    '--progress',
    `${progress}%`
  )

  button.disabled = !isGatheringAvailable()
}, 50)