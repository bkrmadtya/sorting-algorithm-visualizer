import { createSlice } from '@reduxjs/toolkit'

import { RootState } from '@/store'
import {
  Bar,
  BarStatus,
  ISortingAlgorithm,
  randomArrayGenerator,
  expandOperationsToFrames
} from '@/utils'
import {
  BubbleSort,
  CocktailSort,
  HeapSort,
  InsertionSort,
  MergeSort,
  QuickSort,
  SelectionSort,
  ShellSort
} from '@/algorithms'

const Algorithm: Record<string, ISortingAlgorithm> = {
  'Bubble Sort': BubbleSort,
  'Merge Sort': MergeSort,
  'Quick Sort': QuickSort,
  'Insertion Sort': InsertionSort,
  'Selection Sort': SelectionSort,
  'Heap Sort': HeapSort,
  'Shell Sort': ShellSort,
  'Cocktail Shaker Sort': CocktailSort
}

interface AlgorithmState {
  selectedAlgorithm: string
  allAlgorithms: string[]
  animationSpeed: number
  arraySize: number
  currentStep: number
  initialArray: Bar[]
  steps: Bar[][]
  colorMode: boolean
}

const defaultArraySize = 20
const defaultAnimationSpeed = 200
const defaultAlgorithm = 'Bubble Sort'
const defaultColorMode = true

const initialRandomArray = [...randomArrayGenerator(defaultArraySize)]
const initialOperations = new Algorithm[defaultAlgorithm]().sort(initialRandomArray)
const initialSteps = expandOperationsToFrames(initialRandomArray, initialOperations, defaultColorMode)

const initialState: AlgorithmState = {
  animationSpeed: defaultAnimationSpeed,
  arraySize: defaultArraySize,
  currentStep: 0,
  initialArray: initialRandomArray,
  selectedAlgorithm: defaultAlgorithm,
  steps: initialSteps,
  allAlgorithms: [...Object.keys(Algorithm)],
  colorMode: defaultColorMode
}

export const sorting = createSlice({
  name: 'sorting',
  initialState,
  reducers: {
    changeArraySize: (state, { payload }) => {
      const randomArray = [...randomArrayGenerator(payload)]
      state.arraySize = payload
      state.currentStep = 0
      state.initialArray = randomArray
      state.steps = generateSteps(
        Algorithm[state.selectedAlgorithm],
        randomArray,
        state.colorMode
      )
    },
    changeAnimationSpeed: (state, { payload }) => {
      state.animationSpeed = parseInt(payload)
    },
    changeAlgorithm: (state, { payload }) => {
      state.currentStep = 0
      state.selectedAlgorithm = payload
      // Reset all bars to UNSORTED before running new algorithm
      const resetArray = state.initialArray.map(bar => ({
        ...bar,
        status: BarStatus.UNSORTED
      }))
      state.steps = generateSteps(
        Algorithm[payload],
        resetArray,
        state.colorMode
      )
    },
    changeColorMode: (state, { payload }) => {
      state.colorMode = payload.toLowerCase() === 'true'
      const randomArray = [...randomArrayGenerator(state.arraySize)]
      state.initialArray = randomArray
      state.currentStep = 0
      state.steps = generateSteps(
        Algorithm[state.selectedAlgorithm],
        randomArray,
        state.colorMode
      )
    },
    goToNextStep: state => {
      if (state.currentStep < state.steps.length - 1) {
        state.currentStep += 1
      }
    },
    goToPreviousStep: state => {
      if (state.currentStep > 0) {
        state.currentStep -= 1
      }
    },
    resetSorting: state => {
      const randomArray = [...randomArrayGenerator(state.arraySize)]
      state.initialArray = randomArray
      state.currentStep = 0
      state.steps = generateSteps(
        Algorithm[state.selectedAlgorithm],
        randomArray,
        state.colorMode
      )
    }
  }
})

// Action creators are generated for each case reducer function
export const {
  changeArraySize,
  changeAlgorithm,
  changeAnimationSpeed,
  changeColorMode,
  goToNextStep,
  goToPreviousStep,
  resetSorting
} = sorting.actions

export default sorting.reducer

const generateSteps = (
  algorithm: ISortingAlgorithm,
  randomArray: Bar[],
  colorMode: boolean
): Bar[][] => {
  const operations = new algorithm().sort(randomArray)
  return expandOperationsToFrames(randomArray, operations, colorMode)
}

export const getActiveElements = ({ sorting }: RootState): string =>
  sorting.steps[sorting.currentStep]
    .filter(ele => ele.status === BarStatus.ACTIVE)
    .map(ele => ele.value)
    .join(', ')
export const getArraySize = ({ sorting }: RootState): number =>
  sorting.arraySize
export const getColorMode = ({ sorting }: RootState): boolean =>
  sorting.colorMode
export const getCurrentArray = ({ sorting }: RootState): string =>
  sorting.steps[sorting.currentStep].map(i => i.value).join(', ')
export const getInitialArray = ({ sorting }: RootState): string =>
  sorting.initialArray.map(i => i.value).join(', ')

type SortingStatus = BarStatus | 'SORTING'
export const getSortingStatus = ({ sorting }: RootState): SortingStatus => {
  if (sorting.currentStep === 0) {
    return BarStatus.UNSORTED
  } else if (
    sorting.steps[sorting.currentStep].every(
      ele => ele.status === BarStatus.SORTED
    )
  ) {
    return BarStatus.SORTED
  } else {
    return 'SORTING'
  }
}

type BottomPanelInfo = {
  activeElement: string
  arraySize: number
  initialArray: string
  currentArray: string
  status: string
  colorMode: boolean
}

export const getInfoForBottomPanel = (state: RootState): BottomPanelInfo => {
  return {
    arraySize: getArraySize(state),
    activeElement: getActiveElements(state),
    initialArray: getInitialArray(state),
    currentArray: getCurrentArray(state),
    status: getSortingStatus(state),
    colorMode: getColorMode(state)
  }
}
