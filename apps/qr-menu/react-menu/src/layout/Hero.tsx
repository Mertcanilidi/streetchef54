function Hero() {
    const scrollToMenu = () => {
        const menuSection = document.getElementById('menu-section');
        if (menuSection) {
            menuSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero">
            <p>QR Menü ile lezzetleri keşfet!</p>
            <button type="button" onClick={scrollToMenu}>Menüyü İncele</button>
        </section>
    )
}

export default Hero
