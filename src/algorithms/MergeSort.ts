import { IAlgorithm, Bar, BarStatus } from '@/utils'

const { ACTIVE, UNSORTED, SORTED, GREATER, LESSER, SWAPPING } = BarStatus

export default class MergeSort implements IAlgorithm {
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

  private getIndex(value: number): number {
    return this.current.findIndex(bar => bar.value === value)
  }

  private moveElement(value: number, toIndex: number): void {
    const fromIndex = this.getIndex(value)
    if (fromIndex === -1 || fromIndex === toIndex) return
    
    const element = this.current[fromIndex]
    this.current.splice(fromIndex, 1)
    this.current.splice(toIndex, 0, element)
  }

  public sort(arr: Bar[]): Bar[][] {
    this.current = arr.map(bar => ({ ...bar }))
    this.steps = []
    this.pushStep()
    this.pushStep()
    
    this.mergeSort(0, arr.length - 1)
    
    // Mark all as sorted at the end
    this.current.forEach(bar => {
      bar.status = SORTED
    })
    this.pushStep()
    
    return this.steps
  }

  private mergeSort(left: number, right: number): void {
    if (left >= right) return

    const mid = Math.floor((left + right) / 2)
    this.mergeSort(left, mid)
    this.mergeSort(mid + 1, right)
    this.merge(left, mid, right)
  }

  private merge(left: number, mid: number, right: number): void {
    const leftArr: number[] = []
    const rightArr: number[] = []

    // Collect values from left and right subarrays
    for (let i = left; i <= mid; i++) {
      leftArr.push(this.current[i].value)
    }
    for (let i = mid + 1; i <= right; i++) {
      rightArr.push(this.current[i].value)
    }

    let i = 0
    let j = 0
    let k = left

    while (i < leftArr.length && j < rightArr.length) {
      const leftVal = leftArr[i]
      const rightVal = rightArr[j]

      if (this.colorMode) {
        // Step 1: Mark as ACTIVE
        this.setStatus(leftVal, ACTIVE)
        this.setStatus(rightVal, ACTIVE)
        this.pushStep()

        // Step 2: Show comparison result
        if (leftVal <= rightVal) {
          this.setStatus(leftVal, LESSER)
          this.setStatus(rightVal, GREATER)
        } else {
          this.setStatus(leftVal, GREATER)
          this.setStatus(rightVal, LESSER)
        }
        this.pushStep()
      }

      if (leftVal <= rightVal) {
        if (this.colorMode) {
          // Step 3: Mark as SWAPPING (the one being moved)
          this.setStatus(leftVal, SWAPPING)
          this.pushStep()
        }

        // Move left element to position k
        this.moveElement(leftVal, k)
        this.pushStep()

        if (this.colorMode) {
          // Reset status
          this.setStatus(leftVal, UNSORTED)
          this.setStatus(rightVal, UNSORTED)
          this.pushStep()
        }

        i++
      } else {
        if (this.colorMode) {
          // Step 3: Mark as SWAPPING (the one being moved)
          this.setStatus(rightVal, SWAPPING)
          this.pushStep()
        }

        // Move right element to position k
        this.moveElement(rightVal, k)
        this.pushStep()

        if (this.colorMode) {
          // Reset status
          this.setStatus(leftVal, UNSORTED)
          this.setStatus(rightVal, UNSORTED)
          this.pushStep()
        }

        j++
      }
      k++
    }

    // Remaining elements are already in place, just mark them if in color mode
    while (i < leftArr.length) {
      if (this.colorMode) {
        this.setStatus(leftArr[i], ACTIVE)
        this.pushStep()
        this.setStatus(leftArr[i], UNSORTED)
        this.pushStep()
      }
      i++
      k++
    }

    while (j < rightArr.length) {
      if (this.colorMode) {
        this.setStatus(rightArr[j], ACTIVE)
        this.pushStep()
        this.setStatus(rightArr[j], UNSORTED)
        this.pushStep()
      }
      j++
      k++
    }
  }
}
