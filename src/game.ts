
export const state = {
  wood: 0,
  food: 0,
  metal: 0,
  hasForagingHut: false,
}

// Gathering resources
export function gather(resource: 'wood' | 'food' | 'metal') {
  state[resource] += 1
}

// Purchase a building
export function buildForagingHut() {
  if (state.hasForagingHut) return false

  if (state.wood < 10 || state.metal < 5) {
    return false
  }

  state.wood -= 10
  state.metal -= 5
  state.hasForagingHut = true

  return true
}

// Passive production
export function produceResources() {
  if (state.hasForagingHut) {
    state.food += 1
  }
}
