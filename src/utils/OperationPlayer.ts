import { Bar, BarStatus, Operation } from '@/utils'

/**
 * Expands semantic operations into visual frames for the UI.
 * Each operation may produce multiple frames to show the animation steps.
 */
export function expandOperationsToFrames(
  initialArray: Bar[],
  operations: Operation[],
  colorMode: boolean
): Bar[][] {
  const frames: Bar[][] = []
  const state = initialArray.map(bar => ({
    ...bar,
    status: BarStatus.UNSORTED
  }))

  // Initial frame
  frames.push(state.map(bar => ({ ...bar })))

  for (const op of operations) {
    const newFrames = expandOperation(state, op, colorMode)
    frames.push(...newFrames)
  }

  return frames
}

function expandOperation(
  state: Bar[],
  op: Operation,
  colorMode: boolean
): Bar[][] {
  const frames: Bar[][] = []

  switch (op.type) {
    case 'compare': {
      const [i, j] = op.indices

      if (colorMode) {
        // Frame 1: Mark as ACTIVE
        state[i] = { ...state[i], status: BarStatus.ACTIVE }
        state[j] = { ...state[j], status: BarStatus.ACTIVE }
        frames.push(state.map(bar => ({ ...bar })))

        // Frame 2: Mark as LESSER/GREATER based on comparison
        if (state[i].value <= state[j].value) {
          state[i] = { ...state[i], status: BarStatus.LESSER }
          state[j] = { ...state[j], status: BarStatus.GREATER }
        } else {
          state[i] = { ...state[i], status: BarStatus.GREATER }
          state[j] = { ...state[j], status: BarStatus.LESSER }
        }
        frames.push(state.map(bar => ({ ...bar })))

        // Frame 3: Reset to UNSORTED (unless already marked as SORTED/PIVOT)
        if (
          state[i].status !== BarStatus.SORTED &&
          state[i].status !== BarStatus.PIVOT
        ) {
          state[i] = { ...state[i], status: BarStatus.UNSORTED }
        }
        if (
          state[j].status !== BarStatus.SORTED &&
          state[j].status !== BarStatus.PIVOT
        ) {
          state[j] = { ...state[j], status: BarStatus.UNSORTED }
        }
        frames.push(state.map(bar => ({ ...bar })))
      }
      break
    }

    case 'swap': {
      const [i, j] = op.indices

      if (colorMode) {
        // Frame 1: Mark as SWAPPING
        state[i] = { ...state[i], status: BarStatus.SWAPPING }
        state[j] = { ...state[j], status: BarStatus.SWAPPING }
        frames.push(state.map(bar => ({ ...bar })))
      }

      // Frame 2: Perform swap
      const temp = state[i]
      state[i] = { ...state[j] }
      state[j] = { ...temp }
      frames.push(state.map(bar => ({ ...bar })))

      if (colorMode) {
        // Frame 3: Reset to UNSORTED
        if (
          state[i].status !== BarStatus.SORTED &&
          state[i].status !== BarStatus.PIVOT
        ) {
          state[i] = { ...state[i], status: BarStatus.UNSORTED }
        }
        if (
          state[j].status !== BarStatus.SORTED &&
          state[j].status !== BarStatus.PIVOT
        ) {
          state[j] = { ...state[j], status: BarStatus.UNSORTED }
        }
        frames.push(state.map(bar => ({ ...bar })))
      }
      break
    }

    case 'set': {
      const { index, value } = op

      if (colorMode) {
        // Frame 1: Mark as SWAPPING
        state[index] = { ...state[index], status: BarStatus.SWAPPING }
        frames.push(state.map(bar => ({ ...bar })))
      }

      // Frame 2: Set new value
      state[index] = { value, status: BarStatus.UNSORTED }
      frames.push(state.map(bar => ({ ...bar })))
      break
    }

    case 'move': {
      const { from, to } = op
      if (from === to) break

      if (colorMode) {
        // Frame 1: Highlight the bar being moved and its destination
        state[from] = { ...state[from], status: BarStatus.SWAPPING }
        state[to] = { ...state[to], status: BarStatus.SWAPPING }
        frames.push(state.map(bar => ({ ...bar })))
      }

      // Frame 2: Move the bar, shifting the ones in between by one
      const [moved] = state.splice(from, 1)
      state.splice(to, 0, moved)
      frames.push(state.map(bar => ({ ...bar })))

      if (colorMode) {
        // Frame 3: Reset highlighted bars (the destination bar shifted by one)
        const shifted = from > to ? to + 1 : to - 1
        for (const index of [to, shifted]) {
          if (state[index].status === BarStatus.SWAPPING) {
            state[index] = { ...state[index], status: BarStatus.UNSORTED }
          }
        }
        frames.push(state.map(bar => ({ ...bar })))
      }
      break
    }

    case 'mark': {
      const { indices, status } = op

      // Set status for all indices
      for (const index of indices) {
        state[index] = { ...state[index], status }
      }
      frames.push(state.map(bar => ({ ...bar })))
      break
    }
  }

  return frames
}
