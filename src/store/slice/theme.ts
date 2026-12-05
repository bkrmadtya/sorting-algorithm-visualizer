import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type ThemeMode = 'dark' | 'light'

interface ThemeState {
  mode: ThemeMode
}

const getInitialTheme = (): ThemeMode => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark' || saved === 'light') {
      return saved
    }
  }
  return 'dark'
}

const initialState: ThemeState = {
  mode: getInitialTheme()
}

export const theme = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: state => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark'
      localStorage.setItem('theme', state.mode)
    },
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload
      localStorage.setItem('theme', state.mode)
    }
  }
})

export const { toggleTheme, setTheme } = theme.actions

export default theme.reducer
