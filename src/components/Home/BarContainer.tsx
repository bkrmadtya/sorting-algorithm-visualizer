import { FC, useEffect, useState } from 'react'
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

  // Calculate container width based on number of bars
  const barWidth = isMobileScreen ? 5 : 8
  const containerWidth = step.length * barWidth

  return (
    <div className='barContainer'>
      <div
        className='barContainer__inner'
        style={{ width: containerWidth, position: 'relative', height: '100%' }}
      >
        {step.map((bar, index) => (
          <BarComponent
            key={`${bar.value}-${index}`}
            value={bar.value}
            status={bar.status}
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
