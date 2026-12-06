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
      <OptionContainer />
      <BarContainer step={steps[currentStep]} />
      <Controls {...{ isPlaying, sort, pause, reset, previousStep, nextStep }} />
      <LegendContainer />
    </div>
  )
}

export default MainPanel
