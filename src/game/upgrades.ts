
import { state, addMessage } from './state'

const EAT_COST = 2
const BOOST_DURATION = 30_000
const NORMAL_GATHER_COOLDOWN = 5000
const BOOSTED_GATHER_COOLDOWN = 2500

export function eatPlants(): boolean {
  if (state.resources.plants < EAT_COST) {
    return false
  }

  state.resources.plants -= EAT_COST

  state.effects.gatheringBoostUntil =
    Date.now() + BOOST_DURATION

  addMessage(
    'You eat some wild plants. You feel energized and can gather faster.',
    'action'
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
