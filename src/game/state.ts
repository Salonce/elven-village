export interface GameMessage {
  id: number
  text: string
}

export const state = {
  resources: {
    wood: 0,
  },

  discoveries: {
    fire: false,
  },

  world: {
    fireLit: false,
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

  // Remove oldest messages when there are more than 5
  if (state.messages.length > MAX_MESSAGES) {
    state.messages.shift()
  }
}