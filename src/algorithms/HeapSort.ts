import { IAlgorithm, Bar, BarStatus, Operation } from '@/utils'

export default class HeapSort implements IAlgorithm {
  private ops: Operation[] = []
  private values: number[] = []

  public sort(arr: Bar[]): Operation[] {
    this.ops = []
    this.values = arr.map(bar => bar.value)
    const n = this.values.length

    // Build a max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      this.heapify(n, i)
    }

    // Repeatedly move the max to the end
    for (let end = n - 1; end > 0; end--) {
      this.swap(0, end)
      this.ops.push({ type: 'mark', indices: [end], status: BarStatus.SORTED })
      this.heapify(end, 0)
    }

    this.ops.push({
      type: 'mark',
      indices: Array.from({ length: n }, (_, i) => i),
      status: BarStatus.SORTED
    })

    return this.ops
  }

  private heapify(size: number, root: number): void {
    let largest = root
    const left = 2 * root + 1
    const right = 2 * root + 2

    if (left < size) {
      this.ops.push({ type: 'compare', indices: [largest, left] })
      if (this.values[left] > this.values[largest]) largest = left
    }
    if (right < size) {
      this.ops.push({ type: 'compare', indices: [largest, right] })
      if (this.values[right] > this.values[largest]) largest = right
    }

    if (largest !== root) {
      this.swap(root, largest)
      this.heapify(size, largest)
    }
  }

  private swap(i: number, j: number): void {
    this.ops.push({ type: 'swap', indices: [i, j] })
    ;[this.values[i], this.values[j]] = [this.values[j], this.values[i]]
  }
}
