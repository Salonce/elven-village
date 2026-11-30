
import { Messages } from './Messages'
import { Actions } from './Actions'
import { Locations } from './Locations'
import { Resources } from './Resources'

const styles = `
  .game {
    width: 100%;
    height: 100%;
    min-height: 0;
    box-sizing: border-box;
    padding: 24px;

    display: flex;
    align-items: center;
    justify-content: center;
  }

  .game-container {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(180px, 1fr) minmax(140px, 220px);
    grid-template-rows: minmax(0, 1fr) auto;

    grid-template-areas:
      "messages actions locations"
      "messages empty resources";

    gap: 20px;

    width: 100%;
    max-width: 1100px;
    height: 100%;
    max-height: 650px;
    min-height: 0;

    margin: auto;
  }

  .main-messages {
    grid-area: messages;
  }

  .actions {
    grid-area: actions;
  }

  .locations {
    grid-area: locations;
  }

  .resources {
    grid-area: resources;
    justify-self: end;
    align-self: end;
  }

  @media (max-width: 700px) {
    .game-container {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      grid-template-rows: minmax(200px, 1fr) auto auto;

      grid-template-areas:
        "messages messages"
        "actions locations"
        "resources resources";

      max-height: none;
    }
  }
`

const styleElement = document.createElement('style')
styleElement.textContent = styles
document.head.appendChild(styleElement)

export function Layout(): string {
  return `
    <main class="game">
      <div class="game-container">
        ${Messages()}
        ${Actions()}
        ${Locations()}
        ${Resources()}
      </div>
    </main>
  `
}
