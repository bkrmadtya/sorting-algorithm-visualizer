import { FC, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import { Header } from '@/components/shared'
import { RootState } from '@/store'
import { toggleTheme } from '@/store/slice/theme'

interface IProps {
  children?: React.ReactNode
}

const SunIcon = () => (
  <svg
    width='18'
    height='18'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
  >
    <circle cx='12' cy='12' r='5' />
    <line x1='12' y1='1' x2='12' y2='3' />
    <line x1='12' y1='21' x2='12' y2='23' />
    <line x1='4.22' y1='4.22' x2='5.64' y2='5.64' />
    <line x1='18.36' y1='18.36' x2='19.78' y2='19.78' />
    <line x1='1' y1='12' x2='3' y2='12' />
    <line x1='21' y1='12' x2='23' y2='12' />
    <line x1='4.22' y1='19.78' x2='5.64' y2='18.36' />
    <line x1='18.36' y1='5.64' x2='19.78' y2='4.22' />
  </svg>
)

const MoonIcon = () => (
  <svg
    width='18'
    height='18'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
  >
    <path d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' />
  </svg>
)

const NavBar: FC<IProps> = ({ children }) => {
  const themeMode = useSelector((state: RootState) => state.theme.mode)
  const dispatch = useDispatch()

  const handleThemeToggle = useCallback(() => {
    dispatch(toggleTheme())
  }, [dispatch])

  return (
    <div className='navbar'>
      <div className='navbar__inner'>
        <Header className='navbar__header'>
          <Link to='/'>SORTING_VISUALIZER</Link>
        </Header>
        <div className='navbar__content'>
          {children}
          <button
            className='navbar__theme-toggle'
            onClick={handleThemeToggle}
            aria-label={`Switch to ${
              themeMode === 'dark' ? 'light' : 'dark'
            } mode`}
          >
            {themeMode === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </div>
  )
}

export default NavBar
