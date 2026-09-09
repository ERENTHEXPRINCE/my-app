import './Header.css'

function Header() {
  return (
    <header className="header">
      <h1 className="header-title">Rice Keeper</h1>
      <p className="header-subtitle">Your Arch Linux ricing command vault</p>
      <span className="save-badge">Saved locally</span>
    </header>
  )
}

export default Header