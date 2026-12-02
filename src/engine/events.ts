
import {
  increaseResource,
  addMessage,
  getPlantGatherAmount,
} from './state'

const GATHER_COOLDOWN = import.meta.env.DEV ? 50 : 5000

let nextGatherTime = 0

function canGather(): boolean {
  return Date.now() >= nextGatherTime
}

function startGathering(): void {
  nextGatherTime = Date.now() + GATHER_COOLDOWN
}

export function gatherPlants(): boolean {
  if (!canGather()) {
    return false
  }

  const amount = getPlantGatherAmount()

  increaseResource('plants', amount)

  if (amount === 2) {
    addMessage('You gather two handfuls of wild plants.')
  } else {
    addMessage('You gather a handful of wild plants.')
  }

  startGathering()

  return true
}

export function gatherWood(): boolean {
  if (!canGather()) {
    return false
  }

  increaseResource('wood', 1)

  addMessage('You pick a few sticks from the ground.')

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
    1 - remaining / GATHER_COOLDOWN
  )
}

export function isGatheringAvailable(): boolean {
  return canGather()
}
