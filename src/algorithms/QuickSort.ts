import { IAlgorithm, Bar, BarStatus } from '@/utils'

const { ACTIVE, SORTED, UNSORTED, PIVOT, GREATER, LESSER, SWAPPING } = BarStatus

export default class QuickSort implements IAlgorithm {
  private steps: Bar[][] = []
  private colorMode: boolean
  private current: Bar[] = []

  constructor(colorMode: boolean) {
    this.colorMode = colorMode
  }

  private pushStep(): void {
    this.steps.push(this.current.map(bar => ({ ...bar })))
  }

  private setStatus(value: number, status: BarStatus): void {
    const index = this.current.findIndex(bar => bar.value === value)
    if (index !== -1) {
      this.current[index] = { ...this.current[index], status }
    }
  }

  private swap(index1: number, index2: number): void {
    if (index1 === index2) return
    const temp = this.current[index1]
    this.current[index1] = this.current[index2]
    this.current[index2] = temp
  }

  public sort(arr: Bar[]): Bar[][] {
    this.current = arr.map(bar => ({ ...bar }))
    this.steps = []
    this.pushStep()
    this.pushStep()

    this.quickSort(0, arr.length - 1)

    // Mark all as sorted at the end
    this.current.forEach(bar => {
      bar.status = SORTED
    })
    this.pushStep()

    return this.steps
  }

  private quickSort(low: number, high: number): void {
    if (low < high) {
      const pivotIndex = this.partition(low, high)
      this.quickSort(low, pivotIndex - 1)
      this.quickSort(pivotIndex + 1, high)
    } else if (low === high) {
      // Single element is sorted
      if (this.colorMode) {
        this.setStatus(this.current[low].value, SORTED)
        this.pushStep()
      }
    }
  }

  private partition(low: number, high: number): number {
    const pivotValue = this.current[high].value

    if (this.colorMode) {
      this.setStatus(pivotValue, PIVOT)
      this.pushStep()
    }

    let i = low - 1

    for (let j = low; j < high; j++) {
      const currentValue = this.current[j].value

      if (this.colorMode) {
        // Step 1: Mark current element as ACTIVE
        this.setStatus(currentValue, ACTIVE)
        this.pushStep()
      }

      if (this.current[j].value < pivotValue) {
        i++
        
        if (i !== j) {
          const swapValue = this.current[i].value

          if (this.colorMode) {
            // Step 2: Show comparison result
            this.setStatus(currentValue, LESSER)
            this.setStatus(swapValue, GREATER)
            this.pushStep()

            // Step 3: Mark as SWAPPING
            this.setStatus(currentValue, SWAPPING)
            this.setStatus(swapValue, SWAPPING)
            this.pushStep()
          }

          // Step 4: Swap
          this.swap(i, j)
          this.pushStep()

          if (this.colorMode) {
            // Step 5: Reset
            this.setStatus(currentValue, UNSORTED)
            this.setStatus(swapValue, UNSORTED)
            this.pushStep()
          }
        } else {
          if (this.colorMode) {
            // No swap needed, just show it's less than pivot
            this.setStatus(currentValue, LESSER)
            this.pushStep()
            this.setStatus(currentValue, UNSORTED)
            this.pushStep()
          }
        }
      } else {
        if (this.colorMode) {
          // Show it's greater than or equal to pivot
          this.setStatus(currentValue, GREATER)
          this.pushStep()
          this.setStatus(currentValue, UNSORTED)
          this.pushStep()
        }
      }
    }

    // Place pivot in correct position
    const pivotFinalIndex = i + 1
    
    if (pivotFinalIndex !== high) {
      const swapValue = this.current[pivotFinalIndex].value

      if (this.colorMode) {
        // Mark for swapping
        this.setStatus(pivotValue, SWAPPING)
        this.setStatus(swapValue, SWAPPING)
        this.pushStep()
      }

      this.swap(pivotFinalIndex, high)
      this.pushStep()

      if (this.colorMode) {
        this.setStatus(swapValue, UNSORTED)
      }
    }

    // Pivot is now sorted
    if (this.colorMode) {
      this.setStatus(pivotValue, SORTED)
      this.pushStep()
    }

    return pivotFinalIndex
  }
}
