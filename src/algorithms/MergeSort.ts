import { IAlgorithm, Bar, BarStatus, Operation } from '@/utils'

export default class MergeSort implements IAlgorithm {
  private ops: Operation[] = []
  private values: number[] = []

  public sort(arr: Bar[]): Operation[] {
    this.ops = []
    this.values = arr.map(bar => bar.value)

    this.mergeSort(0, this.values.length - 1)

    // Mark all as sorted at the end
    const allIndices = Array.from({ length: this.values.length }, (_, i) => i)
    this.ops.push({ type: 'mark', indices: allIndices, status: BarStatus.SORTED })

    return this.ops
  }

  private mergeSort(left: number, right: number): void {
    if (left >= right) return

    const mid = Math.floor((left + right) / 2)
    this.mergeSort(left, mid)
    this.mergeSort(mid + 1, right)
    this.merge(left, mid, right)
  }

  private merge(left: number, mid: number, right: number): void {
    const leftArr = this.values.slice(left, mid + 1)
    const rightArr = this.values.slice(mid + 1, right + 1)

    let i = 0
    let j = 0
    let k = left

    while (i < leftArr.length && j < rightArr.length) {
      // Compare elements from left and right subarrays
      // Note: We use left+i and mid+1+j as conceptual indices for comparison visualization
      this.ops.push({ type: 'compare', indices: [left + i, mid + 1 + j] })

      if (leftArr[i] <= rightArr[j]) {
        this.ops.push({ type: 'set', index: k, value: leftArr[i] })
        this.values[k] = leftArr[i]
        i++
      } else {
        this.ops.push({ type: 'set', index: k, value: rightArr[j] })
        this.values[k] = rightArr[j]
        j++
      }
      k++
    }

    while (i < leftArr.length) {
      this.ops.push({ type: 'set', index: k, value: leftArr[i] })
      this.values[k] = leftArr[i]
      i++
      k++
    }

    while (j < rightArr.length) {
      this.ops.push({ type: 'set', index: k, value: rightArr[j] })
      this.values[k] = rightArr[j]
      j++
      k++
    }
  }
}
