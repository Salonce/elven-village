
export interface GameMessage {
  id: number
  text: string
  important: boolean
}

export type LocationId = 'plains' | 'forest'
export type ResourceType = 'plants' | 'wood'

const MAX_MESSAGES = 20
const DIGGING_STICK_WOOD_COST = 3

export const state = {
  resources: {
    plants: 0,
    wood: 0,
  },

  currentLocation: 'plains' as LocationId,

  locations: {
    plains: {
      visible: false,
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

  equipment: {
    diggingStick: false,
  },

  discoveries: {
    fire: false,
    diggingStick: false,
  },

  world: {
    fireLit: false,
  },

  exploration: {
    plainsAttempted: false,
    plainsExplorationCount: 0,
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

  // Discover the digging stick idea after collecting 3 wood.

  if (
    resource === 'wood' &&
    newAmount >= DIGGING_STICK_WOOD_COST &&
    !state.discoveries.diggingStick &&
    !state.equipment.diggingStick
  ) {
    state.discoveries.diggingStick = true

    addMessage(
      '...Perhaps you could make a digging tool out of the branches?',
      true
    )
  }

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
    state.locations.plains.visible = true

    addMessage(
      'You munch on blueberries and recover strength. The meadow seems to be endless.',
      true
    )
  }

  return true
}


// Equipment: Digging stick


export function constructDiggingStick(): boolean {
  if (state.currentLocation !== 'plains') return false
  if (!state.discoveries.diggingStick) return false
  if (state.equipment.diggingStick) return false

  if (!decreaseResource('wood', DIGGING_STICK_WOOD_COST)) {
    return false
  }

  state.equipment.diggingStick = true

  addMessage(
  "You run around and scream 'Eureka!' as you successfully 'construct' a digging stick! No one can hear you, for the plains are still empty.",
  true
)

  return true
}


// Gathering amount

export function getPlantGatherAmount(): number {
  return state.equipment.diggingStick ? 2 : 1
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

  state.exploration.plainsExplorationCount++
  state.exploration.plainsAttempted = true

  // First exploration

  if (state.exploration.plainsExplorationCount === 1) {
    addMessage(
      "You've wandered around and found more of nothing.",
      true
    )

    return true
  }

  // Second exploration: discover the forest

  if (state.exploration.plainsExplorationCount === 2) {
    if (!state.locations.forest.allowed) {
      unlockLocation('forest')

      addMessage(
        'A couple of white trees appear on the horizon.',
        true
      )
    }

    return true
  }

  // Further explorations

  addMessage(
    'You explore the plains, but find nothing new.'
  )

  return true
}


// Start game

export function startGame(): void {
  addMessage(
    'You wake up on a meadow. You don’t remember how you got here.',
    true
  )
}
