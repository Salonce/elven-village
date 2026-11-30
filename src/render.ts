
import { Layout } from './ui/Layout'

export function render(): void {
  const app = document.querySelector<HTMLDivElement>('#app')

  if (!app) return

  app.innerHTML = Layout()
}
