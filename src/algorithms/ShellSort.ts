import { IAlgorithm, Bar, BarStatus, Operation } from '@/utils'

export default class ShellSort implements IAlgorithm {
  public sort(arr: Bar[]): Operation[] {
    const ops: Operation[] = []
    const values = arr.map(bar => bar.value)
    const n = values.length

    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      // Gapped insertion sort
      for (let i = gap; i < n; i++) {
        for (let j = i; j >= gap; j -= gap) {
          ops.push({ type: 'compare', indices: [j - gap, j] })
          if (values[j - gap] > values[j]) {
            ops.push({ type: 'swap', indices: [j - gap, j] })
            ;[values[j - gap], values[j]] = [values[j], values[j - gap]]
          } else {
            break
          }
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
