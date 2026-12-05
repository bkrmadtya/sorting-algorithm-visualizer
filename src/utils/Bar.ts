export enum BarStatus {
  ACTIVE = 'ACTIVE',
  LESSER = 'LESSER',
  GREATER = 'GREATER',
  SWAPPING = 'SWAPPING',
  SORTED = 'SORTED',
  UNSORTED = 'UNSORTED',
  PIVOT = 'PIVOT'
}

export type Bar = {
  value: number
  status: BarStatus
}

export const BarColors = {
  [BarStatus.ACTIVE]: '#ff9e2c', // orange - being compared
  [BarStatus.LESSER]: '#4ecd9d', // green - smaller value
  [BarStatus.GREATER]: '#ff6b6b', // red - larger value
  [BarStatus.SWAPPING]: '#ff6b6b', // red - being swapped
  [BarStatus.SORTED]: '#4e97cd', // blue - in final position
  [BarStatus.UNSORTED]: 'black',
  [BarStatus.PIVOT]: '#eeee78' // yellow - pivot element
}
