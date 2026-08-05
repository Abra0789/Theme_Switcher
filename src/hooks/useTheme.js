
import { use } from 'react'
import { ThemeContext } from '../context/index.js'

const useTheme = () => {
  const ctx = use(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return ctx
}

export default useTheme