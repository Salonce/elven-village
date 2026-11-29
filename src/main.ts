
import './style.css'

import { addMessage } from './game/state'
import { gatherWood, lightFire } from './game/events'
import { render } from './ui/render'

// Initial story message
addMessage(`
  You wake up in the middle of nowhere.

  Endless plains stretch out in every direction.
  The wind moves gently through the tall grass.

  You don't remember how you got here.
`)

// Display the initial game screen
render()

// Handle game button clicks
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return

  const button = event.target.closest<HTMLButtonElement>('[data-action]')

  if (!button) return

  const action = button.dataset.action

  switch (action) {
    case 'gather':
      gatherWood()
      break

    case 'fire':
      lightFire()
      break
  }

  render()
})
