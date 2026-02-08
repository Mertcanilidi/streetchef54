function Header() {
    const scrollToMenu = () => {
        const menuSection = document.getElementById('menu-section');
        if (menuSection) {
            menuSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero-section">
            <header className="hero-header">
                <div className="header-inner">
                    <div className="site-header-content">
                        <h1>
                            <span role="img" aria-label="burger">🍔</span>
                            Street Chef
                        </h1>
                        <p className="tagline">Sokak Lezzetlerinin Gerçek Şefi</p>
                    </div>
                </div>
            </header>

            <div className="hero-content">
                <p>QR Menü ile lezzetleri keşfet!</p>
                <button type="button" onClick={scrollToMenu}>Menüyü İncele</button>
            </div>
        </section>
    )
}

export default Header
