import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { Bar } from '@/utils/Bar'
import { RootState } from '@/store'
import {
  goToNextStep,
  goToPreviousStep,
  resetSorting
} from '@/store/slice/sorting'

type IState = ReturnType<typeof setTimeout>[]

const useSort = (): {
  currentStep: number
  steps: Bar[][]
  isPlaying: boolean
  sort: () => void
  reset: () => void
  pause: () => void
  previousStep: () => void
  nextStep: () => void
} => {
  const [timeouts, setTimeouts] = useState<IState>([])
  const { animationSpeed, currentStep, steps, arraySize } = useSelector(
    (state: RootState) => state.sorting
  )
  // Playing while timers are scheduled and the last frame hasn't been reached
  const isPlaying = timeouts.length > 0 && currentStep < steps.length - 1
  const dispatch = useDispatch()

  const pause = (): void => {
    timeouts.forEach(t => clearTimeout(t))
    setTimeouts([])
  }

  useEffect(() => {
    pause()
    return () => {
      pause
    }
  }, [steps, arraySize])

  useEffect(() => {
    // Re-schedule with the new speed only if currently playing
    if (isPlaying) {
      sort()
    }
    return () => {
      sort
    }
  }, [animationSpeed])

  const sort = (): void => {
    let i = 0
    const timeouts = []
    pause()

    if (currentStep >= steps.length - 1) {
      return
    }
    while (i < steps.length - 1 - currentStep) {
      const timeout = setTimeout(() => {
        dispatch(goToNextStep())
      }, animationSpeed * i)

      timeouts.push(timeout)
      i++
    }
    setTimeouts([...timeouts])
  }

  const reset = (): void => {
    pause()
    dispatch(resetSorting())
  }

  const previousStep = (): void => {
    pause()
    dispatch(goToPreviousStep())
  }

  const nextStep = (): void => {
    pause()
    dispatch(goToNextStep())
  }

  return {
    currentStep,
    steps,
    isPlaying,
    sort, pause,
    reset,
    previousStep,
    nextStep
  }
}

export default useSort
