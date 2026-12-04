
import { Messages } from './Messages'
import { MainPanel } from './MainPanel'
import { Locations } from './Locations'
import { Resources } from './Resources'

const styles = `
  /* Center the game */

  .game {
    width: 100%;
    min-height: 100vh;
    box-sizing: border-box;
    padding: 24px;

    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Fixed-size game grid */

  .game-container {
    display: grid;

    grid-template-columns: 210px 280px 210px;
    grid-template-rows: 1fr 130px;

    grid-template-areas:
      "messages actions locations"
      "messages empty resources";

    column-gap: 20px;
    row-gap: 18px;

    width: 740px;
    height: 552px;
    flex: none;
  }

  /* Component positions */

  .main-messages {
    grid-area: messages;
    height: 100%;
    min-height: 0;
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

  /* Mobile */

  @media (max-width: 780px) {
    .game {
      align-items: flex-start;
      overflow-x: auto;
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
        ${MainPanel()}
        ${Locations()}
        ${Resources()}
      </div>
    </main>
  `
}
