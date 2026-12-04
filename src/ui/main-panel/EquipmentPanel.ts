
import { state } from '../../engine/state'

const styles = `
  .equipment-panel {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .equipment-title {
    margin: 0;
    color: #555555;

    font-family: Georgia, serif;
    font-size: 15px;
    font-weight: 400;
  }

  .equipment-grid {
    display: flex;
    flex-direction: column;
    gap: 8px;

    width: 100%;
  }

  .equipment-item {
    box-sizing: border-box;
    min-height: 48px;
    padding: 10px 12px;

    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    gap: 7px;

    border: 1px solid #e8e8e8;
    border-radius: 7px;

    background: #f0f3ed;
    border-color: #d7e0d0;
    color: #555555;
  }

  .equipment-item-name {
    font-family: Georgia, serif;
    font-size: 12px;
    text-align: left;
  }
`

const styleElement = document.createElement('style')
styleElement.textContent = styles
document.head.appendChild(styleElement)

export function EquipmentPanel(): string {
  const equipmentItems = [
    {
      id: 'diggingStick',
      name: 'Digging stick',
      owned: state.equipment.diggingStick,
    },
    {
      id: 'woodenClub',
      name: 'Wooden club',
      owned: state.equipment.woodenClub,
    },
  ]

  const ownedEquipment = equipmentItems.filter(
    (item) => item.owned
  )

  return `
    <div class="equipment-panel">
      <h3 class="equipment-title">
        Equipment
      </h3>

      <div class="equipment-grid">
        ${ownedEquipment.map((item) => `
          <div class="equipment-item">
            <span class="equipment-item-name">
              ${item.name}
            </span>
          </div>
        `).join('')}
      </div>
    </div>
  `
}
