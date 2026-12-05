import { FC, useEffect, useState, useMemo } from 'react'
import { useSelector } from 'react-redux'

import { Bar } from '@/utils'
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

  // Create a map of value -> current index for position tracking
  const positionMap = useMemo(() => {
    const map = new Map<number, number>()
    step.forEach((bar, index) => {
      map.set(bar.value, index)
    })
    return map
  }, [step])

  // Sort bars by value for consistent React keys, but render at their current position
  const sortedBars = useMemo(() => {
    return [...step].sort((a, b) => a.value - b.value)
  }, [step])

  // Calculate container width based on number of bars
  const barWidth = isMobileScreen ? 5 : 8
  const containerWidth = step.length * barWidth

  return (
    <div className='barContainer'>
      <div
        className='barContainer__inner'
        style={{ width: containerWidth, position: 'relative', height: '100%' }}
      >
        {sortedBars.map(bar => (
          <BarComponent
            key={bar.value}
            value={bar.value}
            status={bar.status}
            isMobileScreen={isMobileScreen}
            index={positionMap.get(bar.value) ?? 0}
            animationSpeed={animationSpeed}
            barWidth={barWidth}
          />
        ))}
      </div>
    </div>
  )
}

export default BarContainer
