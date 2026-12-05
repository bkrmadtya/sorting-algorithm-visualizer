import { IAlgorithm, Bar, BarStatus, Operation } from '@/utils'

export default class BubbleSort implements IAlgorithm {
  public sort(arr: Bar[]): Operation[] {
    const ops: Operation[] = []
    const values = arr.map(bar => bar.value)
    const n = values.length

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - 1 - i; j++) {
        ops.push({ type: 'compare', indices: [j, j + 1] })

        if (values[j] > values[j + 1]) {
          ops.push({ type: 'swap', indices: [j, j + 1] })
          ;[values[j], values[j + 1]] = [values[j + 1], values[j]]
        }
      }

      ops.push({ type: 'mark', indices: [n - 1 - i], status: BarStatus.SORTED })
    }

    ops.push({ type: 'mark', indices: [0], status: BarStatus.SORTED })

    return ops
  }
}
