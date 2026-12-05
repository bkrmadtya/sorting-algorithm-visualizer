import { FC } from 'react'

interface IProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  displayValue?: string
}

const RangeSlider: FC<IProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  displayValue
}) => {
  return (
    <div className='rangeSlider'>
      <label className='rangeSlider__label'>{label}</label>
      <input
        type='range'
        className='rangeSlider__input'
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={e => onChange(Number(e.target.value))}
      />
      <span className='rangeSlider__value mono'>{displayValue ?? value}</span>
    </div>
  )
}

export default RangeSlider
