import { FC } from 'react'

import useSort from '@/hooks/useSort'

import BarContainer from './BarContainer'
import Controls from './Controls'
import LegendContainer from './LegendContainer'
import OptionContainer from './OptionContainer'

const MainPanel: FC = () => {
  const {
    currentStep,
    steps,
    isPlaying,
    sort,
    reset,
    pause,
    previousStep,
    nextStep
  } = useSort()
  return (
    <div className='mainPanel'>
      <BarContainer step={steps[currentStep]} />
      <LegendContainer />
      <Controls
        {...{ isPlaying, sort, pause, reset, previousStep, nextStep }}
      />
      <OptionContainer />
    </div>
  )
}

export default MainPanel
