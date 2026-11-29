
export interface GameMessage {
  id: number
  text: string
}

export type LocationId = 'plains' | 'forest'

export const state = {
  resources: {
    plants: 0,
    wood: 0,
  },

  currentLocation: 'plains' as LocationId,

  effects: {
    gatheringBoostUntil: 0,
  },

  mainMessages: [] as GameMessage[],
  actionMessages: [] as GameMessage[],
}

let nextMessageId = 0

export function selectLocation(location: LocationId): void {
  state.currentLocation = location
}

export function addMessage(
  text: string,
  type: 'main' | 'action' = 'action'
): void {
  const message = {
    id: nextMessageId++,
    text,
  }

  const messages =
    type === 'main'
      ? state.mainMessages
      : state.actionMessages

  messages.push(message)

  const maxMessages = type === 'main' ? 3 : 2

  if (messages.length > maxMessages) {
    messages.shift()
  }
}
