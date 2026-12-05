import { FC } from 'react'

interface IProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

const Toggle: FC<IProps> = ({ label, checked, onChange }) => {
  return (
    <div className='toggle'>
      <label className='toggle__label'>{label}</label>
      <button
        type='button'
        role='switch'
        aria-checked={checked}
        className={`toggle__switch ${checked ? 'toggle__switch--active' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className='toggle__knob' />
      </button>
    </div>
  )
}

export default Toggle
