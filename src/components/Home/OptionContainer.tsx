import { FC, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import {
  changeAlgorithm,
  changeAnimationSpeed,
  changeArraySize,
  changeColorMode
} from '@/store/slice/sorting'
import { RootState } from '@/store'

import { Dropdown, RangeSlider, Toggle } from '@/components/shared'

// Continuous speed: 1x to 10x
// 1x = 200ms delay, 10x = 20ms delay
const BASE_DELAY = 200

const speedMultiplierToMs = (multiplier: number): number => {
  return Math.round(BASE_DELAY / multiplier)
}

const msToSpeedMultiplier = (ms: number): number => {
  return Math.round(BASE_DELAY / ms)
}

const getSpeedLabel = (ms: number): string => {
  const multiplier = BASE_DELAY / ms
  return `${Math.round(multiplier)}x`
}

const OptionContainer: FC = () => {
  const {
    allAlgorithms,
    selectedAlgorithm,
    arraySize,
    animationSpeed,
    colorMode
  } = useSelector((state: RootState) => state.sorting)
  const dispatch = useDispatch()

  const handleAlgorithmChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      dispatch(changeAlgorithm(event.target.value))
    },
    [dispatch]
  )

  const handleSizeChange = useCallback(
    (value: number) => {
      dispatch(changeArraySize(value))
    },
    [dispatch]
  )

  const handleSpeedChange = useCallback(
    (multiplier: number) => {
      dispatch(changeAnimationSpeed(speedMultiplierToMs(multiplier)))
    },
    [dispatch]
  )

  const handleColorModeChange = useCallback(
    (checked: boolean) => {
      dispatch(changeColorMode(checked.toString()))
    },
    [dispatch]
  )

  return (
    <div className='optionContainer'>
      <Dropdown
        name='Algorithm'
        options={allAlgorithms.map(algo => ({ key: algo, value: algo }))}
        onChange={handleAlgorithmChange}
        value={selectedAlgorithm}
      />
      <RangeSlider
        label='Size'
        value={arraySize}
        min={5}
        max={50}
        step={5}
        onChange={handleSizeChange}
      />
      <RangeSlider
        label='Speed'
        value={msToSpeedMultiplier(animationSpeed)}
        min={1}
        max={50}
        step={1}
        onChange={handleSpeedChange}
        displayValue={getSpeedLabel(animationSpeed)}
      />
      <Toggle
        label='Colors'
        checked={colorMode}
        onChange={handleColorModeChange}
      />
    </div>
  )
}

export default OptionContainer
