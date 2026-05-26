export default function Header(props) {
  const { handleToggleMenu, handleToggleTheme, theme } = props
  const themeIcon = theme === 'dark' ? 'fa-sun' : 'fa-moon'
  const themeLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <header>
      <button onClick={handleToggleMenu} className="open-nav-button">
        <i className="fa-solid fa-bars"></i>
      </button>
      <h1 className="text-gradient">{'Pok\u00e9dex'}</h1>
      <button
        type="button"
        className="theme-toggle"
        aria-label={themeLabel}
        title={themeLabel}
        onClick={handleToggleTheme}
      >
        <i className={`fa-solid ${themeIcon}`}></i>
      </button>
    </header>
  )
}
