
export interface GameMessage {
  id: number
  text: string
}

export const state = {
  resources: {
    plants: 0,
  },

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

const MAX_MESSAGES = 5

export function addMessage(text: string): void {
  state.messages.push({
    id: nextMessageId++,
    text,
  })

  if (state.messages.length > MAX_MESSAGES) {
    state.messages.shift()
  }
}
