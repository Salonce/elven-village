
import { state } from '../engine/state'

const styles = `
  /* Main messages panel */

  .main-messages {
    width: 100%;
    height: 100%;
    min-height: 0;
    min-width: 0;
    box-sizing: border-box;

    display: flex;
    flex-direction: column;
    justify-content: flex-start;

    overflow: hidden;

    background: #ffffff;
    border: 1px solid #eeeeee;
    border-radius: 25px;
    padding: 8px 14px;
    gap: 0;
  }

  /* Recent action messages panel */

  .action-messages {
    display: flex;
    flex-direction: column;

    width: 210px;
    height: 130px;
  }

  /* Individual messages */

  .narrative-message {
    width: 100%;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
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
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;

    margin: 0;
    color: #777777;
    font-family: Georgia, serif;
    font-size: 13px;
    font-weight: 400;
    line-height: 1.65;

    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: normal;
  }

  /* Important messages */

  .narrative-message--important .narrative-message__text {
    color: #963f3f;
  }

  /* Animation */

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

  /* Mobile */

  @media (max-width: 850px) {
    .action-messages {
      width: 100%;
      max-width: 420px;
      height: 100px;
    }
  }

  /* Accessibility */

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
  important: boolean
): string {
  const safeText = escapeHTML(text)

  const importantClass =
    important ? 'narrative-message--important' : ''

  return `
    <div class="narrative-message ${importantClass}">
      <p class="narrative-message__text">${safeText}</p>
    </div>
  `
}

export function Messages(): string {
  const messages = state.messages
    .map(message =>
      NarrativeMessage(message.text, message.important)
    )
    .join('')

  return `
    <section class="main-messages">
      ${messages}
    </section>
  `
}
