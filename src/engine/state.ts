
export interface GameMessage {
  id: number
  text: string
  type: 'normal' | 'event'
}

export type LocationId = 'plains' | 'forest'
export type ResourceType = 'plants' | 'wood'

const EAT_COST = 2

const BOOST_DURATION = 30_000

const NORMAL_GATHER_COOLDOWN = 5000
const BOOSTED_GATHER_COOLDOWN = 2500

const MAX_MESSAGES = 5

export const state = {
  resources: {
    plants: 0,
    wood: 0,
  },

  currentLocation: 'plains' as LocationId,

  discoveries: {
    fire: false,
  },

  world: {
    fireLit: false,
  },

  effects: {
    gatheringBoostUntil: 0,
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
  if (amount <= 0) {
    return false
  }

  return modifyResource(resource, amount)
}

export function decreaseResource(
  resource: ResourceType,
  amount: number = 1
): boolean {
  if (amount <= 0) {
    return false
  }

  return modifyResource(resource, -amount)
}

// Locations

export function selectLocation(location: LocationId): void {
  state.currentLocation = location
}

// Messages

export function addMessage(
  text: string,
  type: 'normal' | 'event' = 'normal'
): void {
  state.messages.unshift({
    id: nextMessageId++,
    text,
    type,
  })

  if (state.messages.length > MAX_MESSAGES) {
    state.messages.pop()
  }
}

// Upgrades and effects

export function eatPlants(): boolean {
  if (!decreaseResource('plants', EAT_COST)) {
    return false
  }

  state.effects.gatheringBoostUntil =
    Date.now() + BOOST_DURATION

  addMessage(
    'You eat some wild plants. You feel energized and can gather faster.'
  )

  return true
}

export function hasGatheringBoost(): boolean {
  return Date.now() < state.effects.gatheringBoostUntil
}

export function getGatheringCooldown(): number {
  return hasGatheringBoost()
    ? BOOSTED_GATHER_COOLDOWN
    : NORMAL_GATHER_COOLDOWN
}

export function getBoostTimeRemaining(): number {
  return Math.max(
    0,
    state.effects.gatheringBoostUntil - Date.now()
  )
}
