import { IAlgorithm, Bar, BarStatus, Operation } from '@/utils'

export default class CocktailSort implements IAlgorithm {
  public sort(arr: Bar[]): Operation[] {
    const ops: Operation[] = []
    const values = arr.map(bar => bar.value)
    let start = 0
    let end = values.length - 1

    while (start < end) {
      // Forward pass: bubble the max to the end
      for (let i = start; i < end; i++) {
        ops.push({ type: 'compare', indices: [i, i + 1] })
        if (values[i] > values[i + 1]) {
          ops.push({ type: 'swap', indices: [i, i + 1] })
          ;[values[i], values[i + 1]] = [values[i + 1], values[i]]
        }
      }
      ops.push({ type: 'mark', indices: [end], status: BarStatus.SORTED })
      end--

      // Backward pass: bubble the min to the start
      for (let i = end; i > start; i--) {
        ops.push({ type: 'compare', indices: [i - 1, i] })
        if (values[i - 1] > values[i]) {
          ops.push({ type: 'swap', indices: [i - 1, i] })
          ;[values[i - 1], values[i]] = [values[i], values[i - 1]]
        }
      }
      ops.push({ type: 'mark', indices: [start], status: BarStatus.SORTED })
      start++
    }

    ops.push({
      type: 'mark',
      indices: Array.from({ length: values.length }, (_, i) => i),
      status: BarStatus.SORTED
    })

    return ops
  }
}
