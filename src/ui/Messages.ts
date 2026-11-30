
import { state } from '../engine/state'

const styles = `
  .main-messages {
    width: 100%;
    height: 100%;
    min-height: 0;
    box-sizing: border-box;

    display: flex;
    flex-direction: column;
    justify-content: flex-start;

    overflow-y: auto;

    background: #f7f7f7;
    border: 1px solid #eeeeee;
    border-radius: 6px;
    padding: 8px 14px;
    gap: 0;
  }

  .narrative-message {
    width: 100%;
    max-width: 420px;
    flex-shrink: 0;

    margin: 0;
    padding: 12px 4px;

    background: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;

    animation: narrativeAppear 0.3s ease both;
  }

  .narrative-message__text {
    margin: 0;
    color: #777777;
    font-family: Georgia, serif;
    font-size: 13px;
    font-weight: 400;
    line-height: 1.65;
    white-space: pre-line;
  }

  .narrative-message--event {
    background: #f0eee6;
    border: 1px solid #e5e0d2;
    border-radius: 5px;
    padding: 12px 10px;
    margin: 6px 0;
  }

  .narrative-message--event .narrative-message__text {
    color: #655b43;
  }

  @keyframes narrativeAppear {
    from {
      opacity: 0;
      transform: translateY(3px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .narrative-message {
      animation: none;
    }
  }
`

const styleElement = document.createElement('style')
styleElement.textContent = styles
document.head.appendChild(styleElement)

function escapeHTML(text: string): string {
  return text.replace(/[&<>"']/g, char => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }

    return entities[char]
  })
}

function NarrativeMessage(
  text: string,
  type: 'normal' | 'event'
): string {
  const safeText = escapeHTML(text)

  const eventClass =
    type === 'event' ? 'narrative-message--event' : ''

  return `
    <div class="narrative-message ${eventClass}">
      <p class="narrative-message__text">${safeText}</p>
    </div>
  `
}

export function Messages(): string {
  const messages = state.messages
    .map(message =>
      NarrativeMessage(message.text, message.type)
    )
    .join('')

  return `
    <section class="main-messages">
      ${messages}
    </section>
  `
}
