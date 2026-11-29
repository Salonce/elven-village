
import './NarrativeMessage.css'

export function NarrativeMessage(text: string): string {
  const safeText = text.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }

    return entities[char]
  })

  return `
    <div class="narrative-message">
      <p class="narrative-message__text">${safeText}</p>
    </div>
  `
}
