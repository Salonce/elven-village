
export interface GameMessage {
  id: number
  text: string
  important: boolean
}

export type LocationId = 'plains' | 'forest'
export type ResourceType = 'plants' | 'wood'

const MAX_MESSAGES = 20

export const state = {
  resources: {
    plants: 0,
    wood: 0,
  },

  currentLocation: 'plains' as LocationId,

  locations: {
    plains: {
      visible: true,
      allowed: true,
    },
    forest: {
      visible: false,
      allowed: false,
    },
  },

  discoveries: {
    fire: false,
  },

  world: {
    fireLit: false,
  },

  messages: [] as GameMessage[],
}

let nextMessageId = 0

// Resources

export function modifyResource(
  resource: ResourceType,
  amount: number
): boolean {
  if (!Number.isFinite(amount) || amount === 0) {
    return false
  }

  const newAmount = state.resources[resource] + amount

  if (newAmount < 0) {
    return false
  }

  state.resources[resource] = newAmount

  return true
}

export function increaseResource(
  resource: ResourceType,
  amount: number = 1
): boolean {
  if (!Number.isFinite(amount) || amount <= 0) {
    return false
  }

  return modifyResource(resource, amount)
}

export function decreaseResource(
  resource: ResourceType,
  amount: number = 1
): boolean {
  if (!Number.isFinite(amount) || amount <= 0) {
    return false
  }

  return modifyResource(resource, -amount)
}

// Locations

export function selectLocation(location: LocationId): boolean {
  if (!state.locations[location].allowed) {
    return false
  }

  state.currentLocation = location
  return true
}

export function unlockLocation(location: LocationId): void {
  state.locations[location].visible = true
  state.locations[location].allowed = true
}

export function getVisibleLocations(): LocationId[] {
  return (Object.keys(state.locations) as LocationId[]).filter(
    (location) => state.locations[location].visible
  )
}

// Messages

export function addMessage(
  text: string,
  important: boolean = false
): void {
  state.messages.unshift({
    id: nextMessageId++,
    text,
    important,
  })

  if (state.messages.length > MAX_MESSAGES) {
    state.messages.pop()
  }
}

// Eating

export function eatPlants(): boolean {
  const EAT_COST = 10

  if (!decreaseResource('plants', EAT_COST)) {
    return false
  }

  const forestWasLocked = !state.locations.forest.allowed

  if (forestWasLocked) {
    unlockLocation('forest')

    addMessage(
      "You've eaten food and took a trip to look for new areas. You've found a forest.",
      true
    )
  } else {
    addMessage('You eat some wild plants.')
  }

  return true
}
