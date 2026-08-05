import useTheme from "../hooks/useTheme"

const options = ["light", "dark", "purple", "orange", "system"]
const ThemeSwitcher = () => {
    const { theme, setTheme } = useTheme()
    return (
        <div className="flex flex-wrap gap-2">
            {
                options.map((t) => (
                    <button
                        key={t}
                        onClick={() => setTheme(t)}
                        className={`px-3 py-1 rounded border border-theme ${theme === t ? "bg-primary text-white" : "bg-card text-theme"
                            }`}
                    >
                        {t}
                    </button>
                ))
            }
        </div>
    )
}

export default ThemeSwitcher