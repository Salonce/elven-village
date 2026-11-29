import { state, addMessage } from './state'

const GATHER_COOLDOWN = 5000

let nextGatherTime = 0

export function gatherPlants(): boolean {
  if (Date.now() < nextGatherTime) {
    return false
  }

  state.resources.plants += 1

  addMessage('You gather a handful of wild plants.')

  nextGatherTime = Date.now() + GATHER_COOLDOWN

  if (
    state.resources.plants >= 3 &&
    !state.discoveries.fire
  ) {
    state.discoveries.fire = true

    addMessage(
      'You have gathered enough plants. The sun is beginning to set. Perhaps you could make a fire before nightfall.'
    )
  }

  return true
}

export function getGatherProgress(): number {
  if (nextGatherTime === 0) return 1

  const remaining = Math.max(
    0,
    nextGatherTime - Date.now()
  )

  return 1 - remaining / GATHER_COOLDOWN
}

export function isGatheringAvailable(): boolean {
  return Date.now() >= nextGatherTime
}

export function lightFire(): void {
  if (state.resources.plants < 3) return
  if (state.world.fireLit) return

  state.resources.plants -= 3
  state.world.fireLit = true

  addMessage(
    'A small fire begins to burn. Its warmth offers some comfort against the open plains.'
  )

  addMessage(
    'The darkness slowly approaches, but at least you have a source of light.'
  )
}