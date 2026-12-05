import { FC, memo } from 'react'

import { BarStatus } from '@/utils'

interface IProps {
  value: number
  status: BarStatus
  isMobileScreen: boolean
  index: number
  animationSpeed: number
  barWidth: number
}

const Bar: FC<IProps> = ({
  value,
  status,
  isMobileScreen,
  index,
  animationSpeed,
  barWidth
}: IProps) => {
  // Bar thickness (the actual visible width of the bar)
  const barThickness = isMobileScreen ? 4 : 6

  // Lift bars up when they're being swapped
  const isLifted = status === BarStatus.SWAPPING
  const liftHeight = isMobileScreen ? 6 : 20

  // Transition takes 70% of the step interval, leaving 30% pause between steps
  const transitionDuration = Math.max(animationSpeed * 0.7, 50)

  // Pixel segment size (segment + gap)
  const segmentSize = isMobileScreen ? 9 : 12
  const gapSize = isMobileScreen ? 0.5 : 0.5

  const barStyle: React.CSSProperties = {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: barThickness,
    height: value * (isMobileScreen ? 1.5 : 2),
    // backgroundColor: `var(--${status})`,
    background: `repeating-linear-gradient(
      to top,
      var(--${status}) 0px,
      var(--${status}) ${segmentSize - gapSize}px,
      transparent ${segmentSize - gapSize}px,
      transparent ${segmentSize}px
    )`,
    transform: `translateX(${index * barWidth}px) translateY(${
      isLifted ? -liftHeight : 0
    }px)`,
    transition: `transform ${transitionDuration}ms ease-in-out, background ${
      transitionDuration * 0.5
    }ms ease`
  }

  return <div className='bar' style={barStyle} />
}

export default memo(Bar)
