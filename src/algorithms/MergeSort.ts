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

  private setStatus(index: number, status: BarStatus): void {
    if (index >= 0 && index < this.current.length) {
      this.current[index] = { ...this.current[index], status }
    }
  }

  public sort(arr: Bar[]): Bar[][] {
    this.current = arr.map(bar => ({ ...bar }))
    this.steps = []
    this.pushStep()
    this.pushStep()

    this.mergeSort(0, arr.length - 1)

    // Mark all as sorted at the end
    for (let i = 0; i < this.current.length; i++) {
      this.current[i] = { ...this.current[i], status: SORTED }
    }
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
    // Create temporary arrays
    const leftArr: Bar[] = []
    const rightArr: Bar[] = []

    for (let i = left; i <= mid; i++) {
      leftArr.push({ ...this.current[i] })
    }
    for (let i = mid + 1; i <= right; i++) {
      rightArr.push({ ...this.current[i] })
    }

    let i = 0
    let j = 0
    let k = left

    while (i < leftArr.length && j < rightArr.length) {
      if (this.colorMode) {
        this.setStatus(k, ACTIVE)
        this.pushStep()
      }

      if (leftArr[i].value <= rightArr[j].value) {
        if (this.colorMode) {
          this.setStatus(k, LESSER)
          this.pushStep()
          this.setStatus(k, SWAPPING)
          this.pushStep()
        }

        this.current[k] = { ...leftArr[i], status: UNSORTED }
        this.pushStep()
        i++
      } else {
        if (this.colorMode) {
          this.setStatus(k, GREATER)
          this.pushStep()
          this.setStatus(k, SWAPPING)
          this.pushStep()
        }

        this.current[k] = { ...rightArr[j], status: UNSORTED }
        this.pushStep()
        j++
      }
      k++
    }

    while (i < leftArr.length) {
      if (this.colorMode) {
        this.setStatus(k, ACTIVE)
        this.pushStep()
        this.setStatus(k, SWAPPING)
        this.pushStep()
      }

      this.current[k] = { ...leftArr[i], status: UNSORTED }
      this.pushStep()
      i++
      k++
    }

    while (j < rightArr.length) {
      if (this.colorMode) {
        this.setStatus(k, ACTIVE)
        this.pushStep()
        this.setStatus(k, SWAPPING)
        this.pushStep()
      }

      this.current[k] = { ...rightArr[j], status: UNSORTED }
      this.pushStep()
      j++
      k++
    }
  }
}
