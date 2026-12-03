import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  // 기본은 항상 라이트. 방문자가 고른 테마는 그 탭이 열려 있는 동안(새로고침 포함)만 기억하고,
  // 새로 방문하면 다시 라이트로 시작한다. (예전에 localStorage에 남은 값은 쓰지 않는다)
  const [isDark, setIsDark] = useState(() => {
    try {
      return sessionStorage.getItem('theme') === 'dark'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      sessionStorage.setItem('theme', isDark ? 'dark' : 'light')
      localStorage.removeItem('theme')
    } catch {
      /* 저장소를 못 쓰는 환경이면 기억만 안 한다 */
    }
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <ThemeContext.Provider value={{ isDark, toggle: () => setIsDark(p => !p) }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
