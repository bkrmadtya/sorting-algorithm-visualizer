import { FC, memo } from 'react'

import { BarStatus } from '@/utils'

interface IProps {
  value: number
  status: BarStatus
  isMobileScreen: boolean
  index: number
  animationSpeed: number
}

const Bar: FC<IProps> = ({
  value,
  status,
  isMobileScreen,
  index,
  animationSpeed
}: IProps) => {
  // Bar width (10px) + margin (1px * 2) + border (1px * 2) = 14px per bar
  const barWidth = 14

  // Lift bars up when they're being swapped
  const isLifted = status === BarStatus.SWAPPING
  const liftHeight = isMobileScreen ? 15 : 25

  // Transition takes 70% of the step interval, leaving 30% pause between steps
  const transitionDuration = Math.max(animationSpeed * 0.7, 200)

  const barStyle: React.CSSProperties = {
    height: value * (isMobileScreen ? 1.5 : 2),
    backgroundColor: `var(--${status})`,
    position: 'absolute',
    left: 0,
    transform: `translateX(${index * barWidth}px) translateY(${isLifted ? -liftHeight : 0}px)`,
    transition: `transform ${transitionDuration}ms ease-in-out, background-color ${transitionDuration * 0.5}ms ease`
  }

  return <div className='bar' style={barStyle} />
}

export default memo(Bar)
