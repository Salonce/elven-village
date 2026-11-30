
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

  unlocks: {
    explorePlains: false,
  },

  discoveries: {
    fire: false,
  },

  world: {
    fireLit: false,
  },

  exploration: {
    plainsAttempted: false,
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
  const message: GameMessage = {
    id: nextMessageId++,
    text,
    important,
  }

  state.messages.unshift(message)

  const normalMessages = state.messages.filter(
    message => !message.important
  )

  if (normalMessages.length > MAX_MESSAGES) {
    const oldestNormalMessage = [...state.messages]
      .reverse()
      .find(message => !message.important)

    if (oldestNormalMessage) {
      const index = state.messages.findIndex(
        message => message.id === oldestNormalMessage.id
      )

      if (index !== -1) {
        state.messages.splice(index, 1)
      }
    }
  }
}

// Eating plants

export function eatPlants(): boolean {
  const EAT_COST = 3

  if (!decreaseResource('plants', EAT_COST)) {
    return false
  }

  if (!state.unlocks.explorePlains) {
    state.unlocks.explorePlains = true
    addMessage('You munch on blueberries. Endless plains are quiet.', true)
  }

  return true
}

// Exploration

export function explorePlains(): boolean {
  const EXPLORE_COST = 5

  if (!state.unlocks.explorePlains) {
    return false
  }

  if (!decreaseResource('plants', EXPLORE_COST)) {
    return false
  }

  // First exploration attempt

  if (!state.exploration.plainsAttempted) {
  state.exploration.plainsAttempted = true

  addMessage(
      "You've wandered around but found nothing. The plains really are endless.",
      true
    )

    return true
  }

  // Existing forest discovery

  const forestWasLocked = !state.locations.forest.allowed

  if (forestWasLocked) {
    unlockLocation('forest')

    addMessage(
      'You walk the plains. A couple of white trees appear on the horizon.',
      true
    )
  } else {
    addMessage(
      'You explore the plains, but find nothing new.'
    )
  }

  return true
}

export function startGame() {
  addMessage(
    'You wake up in the middle of nowhere. Endless plains stretch out in every direction. You don’t remember how you got here.',
    true
  )
}