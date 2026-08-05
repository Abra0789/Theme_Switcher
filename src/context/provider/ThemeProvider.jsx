import { useEffect, useState } from 'react'
import { ThemeContext } from '..'
const ThemeList = ["light", "dark", "purple", "orange"]
const getSystemTheme = () => {
    return window.matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"
}
const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(localStorage.getItem("currentTheme") ?? "system")
    const [resolvedTheme, setResolvedTheme] = useState("light")
    // load saved theme
    useEffect(() => {
        const saved = localStorage.getItem("currentTheme")
        if (saved) setTheme(saved)
    }, [])

    // resolve system theme
    useEffect(() => {
        const applyTheme = () => {
            const finalTheme = theme === "system" ? getSystemTheme() : theme
            setResolvedTheme(finalTheme)
        }
        applyTheme()

        const media = window.matchMedia("(prefers-color-scheme:dark)")
        media.addEventListener("change", applyTheme)

        return () => media.removeEventListener("change", applyTheme)

    }, [theme])

    // Apply class to html
    useEffect(() => {
        const root = document.documentElement;
        ThemeList.forEach((t) => root.classList.remove(`theme-${t}`))
        root.classList.add(`theme-${resolvedTheme}`)

        localStorage.setItem("currentTheme", theme)
    }, [theme, resolvedTheme])

    return (
        <ThemeContext value={{ theme, setTheme }}>
            {children}
        </ThemeContext>
    )
}

export default ThemeProvider