import { Messages } from './Messages'
import { Locations } from './Locations'
import { Resources } from './Resources'

export function Layout(): string {
  return `
    <main class="game">

      ${Messages()}

      ${Locations()}

      ${Resources()}

    </main>
  `
}