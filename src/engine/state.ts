
export interface GameMessage {
  id: number
  text: string
  type: 'normal' | 'event'
}

export type LocationId = 'plains' | 'forest'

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

export function selectLocation(location: LocationId): void {
  state.currentLocation = location
}

export function addMessage(
  text: string,
  type: 'normal' | 'event' = 'normal'
): void {
  state.messages.push({
    id: nextMessageId++,
    text,
    type,
  })

  const maxMessages = 5

  if (state.messages.length > maxMessages) {
    state.messages.shift()
  }
}
