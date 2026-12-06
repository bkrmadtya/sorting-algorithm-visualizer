import { IAlgorithm, Bar, BarStatus, Operation } from '@/utils'

export default class SelectionSort implements IAlgorithm {
  public sort(arr: Bar[]): Operation[] {
    const ops: Operation[] = []
    const values = arr.map(bar => bar.value)
    const n = values.length

    for (let i = 0; i < n - 1; i++) {
      let min = i
      for (let j = i + 1; j < n; j++) {
        ops.push({ type: 'compare', indices: [min, j] })
        if (values[j] < values[min]) {
          min = j
        }
      }

      if (min !== i) {
        ops.push({ type: 'swap', indices: [i, min] })
        ;[values[i], values[min]] = [values[min], values[i]]
      }

      ops.push({ type: 'mark', indices: [i], status: BarStatus.SORTED })
    }

    if (n > 0) {
      ops.push({ type: 'mark', indices: [n - 1], status: BarStatus.SORTED })
    }

    return ops
  }
}
