
import { state, addMessage } from './state'

export function gatherWood(): void {
  state.resources.wood += 1

  addMessage('You gather a handful of dry branches.')

  if (state.resources.wood === 3 && !state.discoveries.fire) {
    state.discoveries.fire = true

    addMessage(
      'You have gathered enough wood. The sun is beginning to set. Perhaps you could make a fire before nightfall.'
    )
  }
}

export function lightFire(): void {
  if (state.resources.wood < 3) return
  if (state.world.fireLit) return

  state.resources.wood -= 3
  state.world.fireLit = true

  addMessage(
    'A small fire begins to burn. Its warmth offers some comfort against the open plains.'
  )

  addMessage(
    'The darkness slowly approaches, but at least you have a source of light.'
  )
}
