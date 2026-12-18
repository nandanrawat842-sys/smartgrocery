function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <svg className="logo" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path d="M5 12h22l-2.4 13.2a2 2 0 0 1-2 1.6H9.4a2 2 0 0 1-2-1.6L5 12z" fill="#e07b2d" />
          <path d="M11 12l4-7M21 12l-4-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M11 16v6M16 16v6M21 16v6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span className="brand">Smart Grocery List</span>
      </div>
    </header>
  );
}

export default Navbar;
