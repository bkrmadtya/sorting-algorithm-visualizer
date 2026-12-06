import { IAlgorithm, Bar, BarStatus, Operation } from '@/utils'

export default class InsertionSort implements IAlgorithm {
  public sort(arr: Bar[]): Operation[] {
    const ops: Operation[] = []
    const values = arr.map(bar => bar.value)
    const n = values.length

    for (let i = 1; i < n; i++) {
      // Move the element at i left until it is in place
      for (let j = i; j > 0; j--) {
        ops.push({ type: 'compare', indices: [j - 1, j] })
        if (values[j - 1] > values[j]) {
          ops.push({ type: 'swap', indices: [j - 1, j] })
          ;[values[j - 1], values[j]] = [values[j], values[j - 1]]
        } else {
          break
        }
      }
    }

    ops.push({
      type: 'mark',
      indices: Array.from({ length: n }, (_, i) => i),
      status: BarStatus.SORTED
    })

    return ops
  }
}
