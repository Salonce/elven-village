
export interface GameMessage {
  id: number
  text: string
  important: boolean
}

export type LocationId =
  | 'equipment'
  | 'plains'
  | 'forest'
  | 'quarry'

export type ResourceType = 'plants' | 'wood' | 'stone'

const MAX_MESSAGES = 20
const DIGGING_STICK_WOOD_COST = 3
const WOODEN_CLUB_WOOD_COST = 10

export const state = {
  resources: {
    plants: 0,
    wood: 0,
    stone: 0,
  },

  totalPlantsCollected: 0,
  puddlesMessageShown: false,

  currentLocation: 'plains' as LocationId,

  locations: {
    equipment: {
      visible: false,
      allowed: false,
    },
    plains: {
      visible: false,
      allowed: true,
    },
    forest: {
      visible: false,
      allowed: false,
    },
    quarry: {
      visible: false,
      allowed: false,
    },
  },

  unlocks: {
    explorePlains: false,
  },

  equipment: {
    diggingStick: false,
    woodenClub: false,
  },

  discoveries: {
    fire: false,
    diggingStick: false,
    woodenClub: false,
    trees: false,
    quarry: false,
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

  if (resource === 'plants' && amount > 0) {
    state.totalPlantsCollected += amount

    if (
      state.totalPlantsCollected >= 5 &&
      !state.puddlesMessageShown
    ) {
      state.puddlesMessageShown = true

      addMessage(
        "You've found puddles of water. They should keep you alive for a while",
        true
      )
    }
  }

  if (
    resource === 'wood' &&
    newAmount >= DIGGING_STICK_WOOD_COST &&
    !state.discoveries.diggingStick &&
    !state.equipment.diggingStick
  ) {
    state.discoveries.diggingStick = true
    state.discoveries.woodenClub = true

    addMessage(
      '...Perhaps you could craft wooden tools?',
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
  const hasCraftedEquipment =
    state.equipment.diggingStick ||
    state.equipment.woodenClub

  if (hasCraftedEquipment) {
    state.locations.equipment.visible = true
    state.locations.equipment.allowed = true
  }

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
    "You run in circles and scream 'Eureka!' after successful construction of a digging stick.",
    true
  )

  return true
}


// Equipment: Wooden club

export function constructWoodenClub(): boolean {
  if (state.currentLocation !== 'plains') return false
  if (!state.discoveries.woodenClub) return false
  if (state.equipment.woodenClub) return false

  if (!decreaseResource('wood', WOODEN_CLUB_WOOD_COST)) {
    return false
  }

  state.equipment.woodenClub = true

  addMessage(
    'You craft a sturdy wooden club.',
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
  if (!state.unlocks.explorePlains) {
    return false
  }

  const explorationCount =
    state.exploration.plainsExplorationCount

  // Four explorations in total.

  if (explorationCount >= 4) {
    return false
  }

  // First and second: 5 plants.
  // Third: 15 plants.
  // Fourth: 50 plants.

  const explorationCosts = [5, 5, 15, 50]
  const cost = explorationCosts[explorationCount]

  if (!decreaseResource('plants', cost)) {
    return false
  }

  state.exploration.plainsExplorationCount++
  state.exploration.plainsAttempted = true

  // First exploration: nothing found.

  if (explorationCount === 0) {
    addMessage(
      "You've wandered around and found more of nothing.",
      true
    )

    return true
  }

  // Third exploration: discover the forest.

  if (explorationCount === 1) {
    state.discoveries.trees = true

    unlockLocation('forest')

    addMessage(
      'A couple of white trees appear on the horizon.',
      true
    )

    return true
  }

  // Fourth exploration: discover the quarry.

  if (explorationCount === 2) {
    state.discoveries.quarry = true

    unlockLocation('quarry')

    addMessage(
      'In the distance, you notice a rocky outcrop emerging from the grass.',
      true
    )

    return true
  }

  return false
}


// Start game

export function startGame(): void {
  addMessage(
    'You wake up on a meadow. You don’t remember how you got here.',
    true
  )
}
