import {
  IAlgorithm,
  Bar,
  BarStatus
} from '@/utils'

const { ACTIVE, SORTED, UNSORTED, GREATER, LESSER, SWAPPING } = BarStatus

export default class BubbleSort implements IAlgorithm {
  private steps: Bar[][] = []
  private colorMode: boolean

  constructor(colorMode: boolean) {
    this.colorMode = colorMode
  }

  private pushStep(arr: Bar[]): void {
    // Deep copy the array to preserve current state
    this.steps.push(arr.map(bar => ({ ...bar })))
  }

  private setStatus(arr: Bar[], value: number, status: BarStatus): void {
    const index = arr.findIndex(bar => bar.value === value)
    if (index !== -1) {
      arr[index] = { ...arr[index], status }
    }
  }

  private swap(arr: Bar[], value1: number, value2: number): void {
    const index1 = arr.findIndex(bar => bar.value === value1)
    const index2 = arr.findIndex(bar => bar.value === value2)
    const temp = arr[index1]
    arr[index1] = arr[index2]
    arr[index2] = temp
  }

  public sort(arr: Bar[]): Bar[][] {
    // Initialize with deep copy
    let current = arr.map(bar => ({ ...bar }))
    this.steps = []
    this.pushStep(current)
    this.pushStep(current)

    let length = current.length

    while (length) {
      let firstIdx = 0

      for (let j = 1; j < length; j++) {
        const firstValue = current[firstIdx].value
        const secondValue = current[j].value

        if (this.colorMode) {
          // Step 1: Mark as ACTIVE (being compared)
          this.setStatus(current, firstValue, ACTIVE)
          this.setStatus(current, secondValue, ACTIVE)
          this.pushStep(current)
        }

        if (firstValue > secondValue) {
          if (this.colorMode) {
            // Step 2: Show comparison result (greater/lesser)
            this.setStatus(current, firstValue, GREATER)
            this.setStatus(current, secondValue, LESSER)
            this.pushStep(current)

            // Step 3: Mark as SWAPPING (lift up)
            this.setStatus(current, firstValue, SWAPPING)
            this.setStatus(current, secondValue, SWAPPING)
            this.pushStep(current)
          }

          // Step 4: Swap positions (bars still have SWAPPING status, so still lifted)
          this.swap(current, firstValue, secondValue)
          this.pushStep(current)

          if (this.colorMode) {
            // Step 5: Reset to UNSORTED (drop down in new positions)
            this.setStatus(current, firstValue, UNSORTED)
            this.setStatus(current, secondValue, UNSORTED)
            this.pushStep(current)
          }
          
          // firstIdx stays the same since the smaller value is now there
        } else {
          if (this.colorMode) {
            // Step 2: Show comparison result (no swap needed)
            this.setStatus(current, firstValue, LESSER)
            this.setStatus(current, secondValue, GREATER)
            this.pushStep(current)

            // Step 3: Reset to UNSORTED
            this.setStatus(current, firstValue, UNSORTED)
            this.setStatus(current, secondValue, UNSORTED)
            this.pushStep(current)
          } else {
            this.pushStep(current)
          }

          // Move to next position
          firstIdx = j
        }
      }

      // Mark the last element of this pass as sorted
      this.setStatus(current, current[length - 1].value, SORTED)
      this.pushStep(current)
      length--
    }

    return this.steps
  }
}
