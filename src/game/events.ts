
import { state, addMessage } from './state'
import { getGatheringCooldown } from './upgrades'

let nextGatherTime = 0
let currentGatherCooldown = 5000

function canGather(): boolean {
  return Date.now() >= nextGatherTime
}

function startGathering(): void {
  currentGatherCooldown = getGatheringCooldown()
  nextGatherTime = Date.now() + currentGatherCooldown
}

export function gatherPlants(): boolean {
  if (!canGather()) {
    return false
  }

  state.resources.plants += 1

  addMessage(
    'You gather a handful of wild plants.',
    'action'
  )

  startGathering()

  return true
}

export function gatherWood(): boolean {
  if (!canGather()) {
    return false
  }

  state.resources.wood += 1

  addMessage(
    'You gather a piece of wood.',
    'action'
  )

  startGathering()

  return true
}

export function getGatherProgress(): number {
  if (nextGatherTime === 0) return 1

  const remaining = Math.max(
    0,
    nextGatherTime - Date.now()
  )

  return Math.min(
    1,
    1 - remaining / currentGatherCooldown
  )
}

export function isGatheringAvailable(): boolean {
  return canGather()
}
