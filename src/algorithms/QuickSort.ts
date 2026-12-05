import { IAlgorithm, Bar, BarStatus, Operation } from '@/utils'

export default class QuickSort implements IAlgorithm {
  private ops: Operation[] = []
  private values: number[] = []

  public sort(arr: Bar[]): Operation[] {
    this.ops = []
    this.values = arr.map(bar => bar.value)

    this.quickSort(0, this.values.length - 1)

    // Mark all as sorted at the end
    const allIndices = Array.from({ length: this.values.length }, (_, i) => i)
    this.ops.push({ type: 'mark', indices: allIndices, status: BarStatus.SORTED })

    return this.ops
  }

  private quickSort(low: number, high: number): void {
    if (low < high) {
      const pivotIndex = this.partition(low, high)
      this.quickSort(low, pivotIndex - 1)
      this.quickSort(pivotIndex + 1, high)
    } else if (low === high) {
      // Single element is sorted
      this.ops.push({ type: 'mark', indices: [low], status: BarStatus.SORTED })
    }
  }

  private partition(low: number, high: number): number {
    // Mark pivot
    this.ops.push({ type: 'mark', indices: [high], status: BarStatus.PIVOT })

    const pivotValue = this.values[high]
    let i = low - 1

    for (let j = low; j < high; j++) {
      this.ops.push({ type: 'compare', indices: [j, high] })

      if (this.values[j] < pivotValue) {
        i++
        if (i !== j) {
          this.ops.push({ type: 'swap', indices: [i, j] })
          ;[this.values[i], this.values[j]] = [this.values[j], this.values[i]]
        }
      }
    }

    // Place pivot in correct position
    const pivotFinalIndex = i + 1
    if (pivotFinalIndex !== high) {
      this.ops.push({ type: 'swap', indices: [pivotFinalIndex, high] })
      ;[this.values[pivotFinalIndex], this.values[high]] = [this.values[high], this.values[pivotFinalIndex]]
    }

    // Mark pivot as sorted
    this.ops.push({ type: 'mark', indices: [pivotFinalIndex], status: BarStatus.SORTED })

    return pivotFinalIndex
  }
}
