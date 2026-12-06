import { FC, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

import { Bar, BarStatus } from '@/utils'
import { RootState } from '@/store'

import BarComponent from './Bar'

interface IProps {
  step: Bar[]
}

const BarContainer: FC<IProps> = ({ step }: IProps) => {
  const [isMobileScreen, setIsMobileScreen] = useState<boolean>(true)
  const animationSpeed = useSelector(
    (state: RootState) => state.sorting.animationSpeed
  )

  useEffect(() => {
    const resizeCallback = () => {
      const isMobile = window.innerWidth < 768
      setIsMobileScreen(isMobile)
    }

    resizeCallback()
    window.addEventListener('resize', resizeCallback)
    return () => {
      window.removeEventListener('resize', resizeCallback)
    }
  }, [])

  // Calculate container width based on number of bars
  const barWidth = isMobileScreen ? 5 : 8
  const containerWidth = step.length * barWidth

  // The greater of the two swapping bars moves up, the lesser one moves down
  const swapping = step.filter(bar => bar.status === BarStatus.SWAPPING)
  const greaterSwapValue = Math.max(...swapping.map(bar => bar.value))

  return (
    <div className='barContainer'>
      <div
        className='barContainer__inner'
        style={{ width: containerWidth, position: 'relative', height: '100%' }}
      >
        {/*
          Bar values are unique, so the value is a stable identity. Rendering in
          a fixed DOM order (by value) means React never re-orders nodes; bars
          only change their translateX, so the CSS transition animates the move.
        */}
        {step
          .map((bar, index) => ({ bar, index }))
          .sort((a, b) => a.bar.value - b.bar.value)
          .map(({ bar, index }) => (
            <BarComponent
              key={bar.value}
              value={bar.value}
              status={bar.status}
              isLesserSwap={
                bar.status === BarStatus.SWAPPING &&
                bar.value < greaterSwapValue
              }
              isMobileScreen={isMobileScreen}
              index={index}
              animationSpeed={animationSpeed}
              barWidth={barWidth}
            />
          ))}
      </div>
    </div>
  )
}

export default BarContainer
