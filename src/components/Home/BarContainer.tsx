import { FC, useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'

import { Bar, BarStatus } from '@/utils'
import { RootState } from '@/store'

import BarComponent from './Bar'

// Largest array size offered by the Size slider, and the widest a bar can get
const MAX_BARS = 50
const MAX_BAR_WIDTH = 64
const MAX_BAR_HEIGHT = 560

interface IProps {
  step: Bar[]
}

const BarContainer: FC<IProps> = ({ step }: IProps) => {
  const [isMobileScreen, setIsMobileScreen] = useState<boolean>(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const [stageWidth, setStageWidth] = useState<number>(0)
  const [stageHeight, setStageHeight] = useState<number>(0)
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

    // Track the stage size so bar widths and heights can fill it
    const stage = containerRef.current
    const observer = new ResizeObserver(() => {
      setStageWidth(stage?.clientWidth ?? 0)
      setStageHeight(stage?.clientHeight ?? 0)
    })
    if (stage) observer.observe(stage)

    return () => {
      window.removeEventListener('resize', resizeCallback)
      observer.disconnect()
    }
  }, [])

  // Calculate container width based on number of bars
  // Bars are widest when there are few of them and shrink to the base width
  // at MAX_BARS, so the stage stays visually filled at any array size
  const baseBarWidth = isMobileScreen ? 5 : 8
  const scaledBarWidth = Math.floor(
    (baseBarWidth * MAX_BARS) / Math.max(step.length, 1)
  )
  const fitBarWidth = stageWidth
    ? Math.floor(stageWidth / Math.max(step.length, 1))
    : scaledBarWidth
  const barWidth = Math.max(
    baseBarWidth,
    Math.min(scaledBarWidth, fitBarWidth, MAX_BAR_WIDTH)
  )
  const containerWidth = step.length * barWidth

  // Tallest bar fills the stage (minus room for the swap lift); 0 = unmeasured
  const maxValue = Math.max(...step.map(bar => bar.value))
  const liftHeight = isMobileScreen ? 6 : 20
  const maxBarHeight = stageHeight
    ? Math.min(stageHeight - liftHeight * 2, MAX_BAR_HEIGHT)
    : 0

  // The greater of the two swapping bars moves up, the lesser one moves down
  const swapping = step.filter(bar => bar.status === BarStatus.SWAPPING)
  const greaterSwapValue = Math.max(...swapping.map(bar => bar.value))

  return (
    <div className='barContainer' ref={containerRef}>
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
              maxValue={maxValue}
              maxBarHeight={maxBarHeight}
            />
          ))}
      </div>
    </div>
  )
}

export default BarContainer
