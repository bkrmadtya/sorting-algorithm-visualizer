import { FC } from 'react'

interface IProps {
  isPlaying: boolean
  sort: () => void
  pause: () => void
  reset: () => void
  previousStep: () => void
  nextStep: () => void
}

const Controls: FC<IProps> = ({
  isPlaying,
  sort,
  pause,
  reset,
  previousStep,
  nextStep
}: IProps) => {
  return (
    <div className='controls'>
      <button onClick={previousStep} title='Previous Step'>
        ⏮
      </button>
      <button
        onClick={isPlaying ? pause : sort}
        title={isPlaying ? 'Pause' : 'Play'}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? '⏸' : '▶'}
      </button>
      <button onClick={nextStep} title='Next Step'>
        ⏭
      </button>
      <button onClick={reset} title='Reset'>
        ↻
      </button>
    </div>
  )
}

export default Controls
