import { FC, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

import '@/styles/app.scss'

import { RootState } from '@/store'
import { NavBar, Modal } from '@/components/shared'
import { Home, Algorithms, About } from '@/pages'

const App: FC = () => {
  const themeMode = useSelector((state: RootState) => state.theme.mode)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode)
  }, [themeMode])

  return (
    <div className='app'>
      <Router>
        <NavBar>
          <Link to='/algorithms'>ALGORITHMS</Link>
          <Link to='/about'>ABOUT</Link>
        </NavBar>
        <Modal />
        <Routes>
          <Route path='/algorithms' element={<Algorithms />} />
          <Route path='/about' element={<About />} />
          <Route path='/' element={<Home />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
