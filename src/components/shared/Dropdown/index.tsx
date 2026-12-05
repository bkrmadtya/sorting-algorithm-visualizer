import { FC } from 'react'

type IProps = {
  name?: string
  options: {
    key: string
    value: string
  }[]
  onChange?: React.ChangeEventHandler<HTMLSelectElement>
  value?: string
}

const Dropdown: FC<IProps> = ({ name, options, onChange, value }) => {
  return (
    <div className='dropdown'>
      <label className='dropdown__label'>{name}</label>
      <select
        className='dropdown__select'
        value={value}
        name={name}
        onChange={onChange}
      >
        {options.map(({ key, value }) => (
          <option key={key} value={value}>
            {key}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Dropdown
