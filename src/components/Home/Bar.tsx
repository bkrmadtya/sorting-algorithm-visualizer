import { FC } from 'react'

import { BarStatus } from '@/utils'

interface IProps {
  value: number
  status: BarStatus
  isLesserSwap: boolean
  isMobileScreen: boolean
  index: number
  animationSpeed: number
  barWidth: number
}

const Bar: FC<IProps> = ({
  value,
  status,
  isLesserSwap,
  isMobileScreen,
  index,
  animationSpeed,
  barWidth
}: IProps) => {
  // Bar thickness (the actual visible width of the bar)
  const barThickness = isMobileScreen ? 4 : 6

  // While swapping, the greater bar moves up and the lesser bar moves down
  const liftHeight = isMobileScreen ? 6 : 20
  const offsetY =
    status !== BarStatus.SWAPPING ? 0 : isLesserSwap ? liftHeight : -liftHeight

  // Transition takes 70% of the step interval, leaving 30% pause between steps
  const transitionDuration = Math.max(animationSpeed * 0.7, 50)

  // Pixel segment size (segment + gap)
  const segmentSize = isMobileScreen ? 9 : 12
  const gapSize = isMobileScreen ? 0.5 : 0.5

  const barStyle: React.CSSProperties = {
    position: 'absolute',
    left: 0,
    // Baseline sits liftHeight above the container so a lesser bar moving
    // down is not clipped by the container's overflow: hidden
    bottom: liftHeight,
    width: barThickness,
    height: value * (isMobileScreen ? 1.5 : 2),
    background: `repeating-linear-gradient(
      to top,
      var(--${status}) 0px,
      var(--${status}) ${segmentSize - gapSize}px,
      transparent ${segmentSize - gapSize}px,
      transparent ${segmentSize}px
    )`,
    transform: `translateX(${index * barWidth}px) translateY(${offsetY}px)`,
    transition: `transform ${transitionDuration}ms ease-in-out, background ${
      transitionDuration * 0.5
    }ms ease`
  }

  return <div className='bar' style={barStyle} />
}

export default Bar
