import { FC } from 'react'

interface IProps {
  sort: () => void
  pause: () => void
  reset: () => void
  previousStep: () => void
  nextStep: () => void
}

const Controls: FC<IProps> = ({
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
      <button onClick={sort} title='Play'>
        ▶
      </button>
      <button onClick={pause} title='Pause'>
        ⏸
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
