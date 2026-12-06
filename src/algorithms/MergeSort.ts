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

  // In-place merge: the array is always a permutation of the input, so every
  // frame shows real bars moving instead of values being copied over.
  private merge(left: number, mid: number, right: number): void {
    let i = left
    let j = mid + 1

    while (i <= mid && j <= right) {
      this.ops.push({ type: 'compare', indices: [i, j] })

      if (this.values[i] <= this.values[j]) {
        // Left element is already in place
        i++
      } else {
        // Move the right element in front of the left run
        this.ops.push({ type: 'move', from: j, to: i })
        const [value] = this.values.splice(j, 1)
        this.values.splice(i, 0, value)
        i++
        mid++
        j++
      }
    }
  }
}
