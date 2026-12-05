import { IAlgorithm, Bar, BarStatus } from '@/utils'

const { ACTIVE, SORTED, UNSORTED, GREATER, LESSER, SWAPPING } = BarStatus

export default class BubbleSort implements IAlgorithm {
  private steps: Bar[][] = []
  private colorMode: boolean

  constructor(colorMode: boolean) {
    this.colorMode = colorMode
  }

  private pushStep(arr: Bar[]): void {
    this.steps.push(arr.map(bar => ({ ...bar })))
  }

  private setStatus(arr: Bar[], index: number, status: BarStatus): void {
    arr[index] = { ...arr[index], status }
  }

  private swap(arr: Bar[], index1: number, index2: number): void {
    const temp = arr[index1]
    arr[index1] = arr[index2]
    arr[index2] = temp
  }

  public sort(arr: Bar[]): Bar[][] {
    const current = arr.map(bar => ({ ...bar }))
    this.steps = []
    this.pushStep(current)
    this.pushStep(current)

    const n = current.length

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - 1 - i; j++) {
        if (this.colorMode) {
          // Step 1: Mark as ACTIVE (being compared)
          this.setStatus(current, j, ACTIVE)
          this.setStatus(current, j + 1, ACTIVE)
          this.pushStep(current)
        }

        if (current[j].value > current[j + 1].value) {
          if (this.colorMode) {
            // Step 2: Show comparison result (greater/lesser)
            this.setStatus(current, j, GREATER)
            this.setStatus(current, j + 1, LESSER)
            this.pushStep(current)

            // Step 3: Mark as SWAPPING (lift up)
            this.setStatus(current, j, SWAPPING)
            this.setStatus(current, j + 1, SWAPPING)
            this.pushStep(current)
          }

          // Step 4: Swap positions
          this.swap(current, j, j + 1)
          this.pushStep(current)

          if (this.colorMode) {
            // Step 5: Reset to UNSORTED (drop down in new positions)
            this.setStatus(current, j, UNSORTED)
            this.setStatus(current, j + 1, UNSORTED)
            this.pushStep(current)
          }
        } else {
          if (this.colorMode) {
            // Step 2: Show comparison result (no swap needed)
            this.setStatus(current, j, LESSER)
            this.setStatus(current, j + 1, GREATER)
            this.pushStep(current)

            // Step 3: Reset to UNSORTED
            this.setStatus(current, j, UNSORTED)
            this.setStatus(current, j + 1, UNSORTED)
            this.pushStep(current)
          }
        }
      }

      // Mark the last unsorted element as sorted after each pass
      this.setStatus(current, n - 1 - i, SORTED)
      this.pushStep(current)
    }

    // Mark the first element as sorted
    this.setStatus(current, 0, SORTED)
    this.pushStep(current)

    return this.steps
  }
}
